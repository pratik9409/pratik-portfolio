import os
import logging
from typing import List, Dict, Any, Tuple
from docx import Document
from qdrant_client import QdrantClient
from qdrant_client.http import models as qmodels
from openai import AsyncOpenAI
import httpx

from app.core.config import settings

logger = logging.getLogger("portfolio.rag")

class RAGService:
    def __init__(self):
        self.openai_key = settings.OPENAI_API_KEY
        self.qdrant_url = settings.QDRANT_URL
        self.qdrant_api_key = settings.QDRANT_API_KEY
        self.collection_name = "portfolio_corpus"
        self.vector_size = 1536 # OpenAI text-embedding-3-small dimensions
        self.openai_client = None
        self.qdrant_client = None
        self._is_active = False

        if self.openai_key:
            self.openai_client = AsyncOpenAI(api_key=self.openai_key)
            try:
                # Initialize Qdrant Client
                if self.qdrant_url:
                    self.qdrant_client = QdrantClient(
                        url=self.qdrant_url,
                        api_key=self.qdrant_api_key if self.qdrant_api_key else None,
                        timeout=5.0
                    )
                    self._is_active = True
                    logger.info("RAG Service initialized with OpenAI and Qdrant.")
            except Exception as e:
                logger.error(f"Failed to connect to Qdrant at {self.qdrant_url}: {e}")
                self.qdrant_client = None
                self._is_active = False
        else:
            logger.warning("OPENAI_API_KEY not set. RAG service will run in fallback rule-based mode.")

    async def initialize_vector_store(self):
        if not self._is_active or not self.qdrant_client:
            return
        
        try:
            # Check if collection exists
            collections = self.qdrant_client.get_collections()
            exist = any(c.name == self.collection_name for c in collections.collections)
            
            if not exist:
                logger.info(f"Creating Qdrant collection: {self.collection_name}")
                self.qdrant_client.create_collection(
                    collection_name=self.collection_name,
                    vectors_config=qmodels.VectorParams(
                        size=self.vector_size,
                        distance=qmodels.Distance.COSINE
                    )
                )
                # Seed the vector store immediately
                await self.seed_corpus()
        except Exception as e:
            logger.error(f"Error initializing Qdrant vector store: {e}")
            self._is_active = False

    def _parse_docx(self, file_path: str) -> List[str]:
        if not os.path.exists(file_path):
            logger.warning(f"Resume DOCX file not found at: {file_path}")
            return []
        
        try:
            doc = Document(file_path)
            chunks = []
            current_chunk = []
            current_len = 0
            
            for p in doc.paragraphs:
                text = p.text.strip()
                if not text:
                    continue
                current_chunk.append(text)
                current_len += len(text)
                
                # Split roughly every 600 characters or when paragraphs are substantial
                if current_len > 600:
                    chunks.append("\n".join(current_chunk))
                    current_chunk = []
                    current_len = 0
            
            if current_chunk:
                chunks.append("\n".join(current_chunk))
                
            return chunks
        except Exception as e:
            logger.error(f"Error parsing resume DOCX: {e}")
            return []

    async def get_embeddings(self, texts: List[str]) -> List[List[float]]:
        if not self.openai_client:
            return []
        try:
            res = await self.openai_client.embeddings.create(
                input=texts,
                model="text-embedding-3-small"
            )
            return [data.embedding for data in res.data]
        except Exception as e:
            logger.error(f"Error getting OpenAI embeddings: {e}")
            return []

    async def seed_corpus(self):
        if not self._is_active or not self.qdrant_client:
            return
        
        logger.info("Starting seed ingestion for RAG corpus...")
        
        # 1. Parse CV docx
        docx_chunks = self._parse_docx(settings.RESUME_PATH)
        
        # 2. Add projects details
        project_chunks = [
            "Project: QuantaCore Financial Intelligence Platform\nTemporal Knowledge Graph & Multi-Agent RAG for Investment Research.\nBuilt with LangGraph, Neo4j, CrewAI, Mistral-7B, DPO. Solves temporal relationship queries on SEC filings and earnings. Results: 5-agent system reduced M&A memo research by 70%, fine-tuned model on preference pairs.",
            "Project: AI-Powered Fraud Detection System\nReal-Time Transaction Monitoring with Explainable AI using XGBoost, GNN, Kafka, SHAP, and FastAPI. Achieved 98.7% accuracy, reduced false positives by 32%, processed 500+ transactions/min with SHAP explainability.",
            "Project: MedAI Clinical Platform\nMulti-Agent Clinical AI with Medical Imaging and RAG using Vision Transformers, ClinicalBERT, LangGraph, and FAISS. Integrates FHIR pipelines and reduces LLM costs by 68% with multi-agent routing."
        ]
        
        all_chunks = docx_chunks + project_chunks
        
        if not all_chunks:
            logger.warning("No corpus chunks found to ingest.")
            return

        try:
            # Clear old points to avoid duplicates
            self.qdrant_client.delete(
                collection_name=self.collection_name,
                points_selector=qmodels.FilterSelector(
                    filter=qmodels.Filter()
                )
            )

            # Get embeddings in batches
            embeddings = await self.get_embeddings(all_chunks)
            if not embeddings:
                logger.error("Failed to generate embeddings during seeding.")
                return

            points = []
            for i, (text, vector) in enumerate(zip(all_chunks, embeddings)):
                points.append(
                    qmodels.PointStruct(
                        id=i,
                        vector=vector,
                        payload={
                            "content": text,
                            "source": "resume" if i < len(docx_chunks) else "projects"
                        }
                    )
                )
            
            self.qdrant_client.upsert(
                collection_name=self.collection_name,
                points=points
            )
            logger.info(f"RAG Corpus seeded successfully with {len(points)} chunks.")
        except Exception as e:
            logger.error(f"Failed to seed RAG corpus in Qdrant: {e}")

    async def search(self, query: str, limit: int = 4) -> List[Dict[str, Any]]:
        if not self._is_active or not self.qdrant_client:
            return []
        try:
            query_vector = await self.get_embeddings([query])
            if not query_vector:
                return []
            
            results = self.qdrant_client.search(
                collection_name=self.collection_name,
                query_vector=query_vector[0],
                limit=limit
            )
            return [
                {
                    "content": hit.payload["content"],
                    "source": hit.payload["source"],
                    "score": hit.score
                } for hit in results
            ]
        except Exception as e:
            logger.error(f"Error querying Qdrant: {e}")
            return []

    async def chat(self, user_message: str, chat_history: List[Tuple[str, str]] = []) -> Tuple[str, List[str]]:
        """
        Processes chat message using RAG or falls back to rule-based answers.
        Returns: Tuple of (response_text, list_of_citations)
        """
        # --- Fallback Rule-Based Engine (when OpenAI or Qdrant are inactive) ---
        if not self._is_active or not self.openai_client:
            logger.info("Executing rule-based chatbot fallback...")
            return self._fallback_chat(user_message)

        try:
            # 1. Retrieve Context from Qdrant
            retrieved = await self.search(user_message, limit=4)
            context_blocks = []
            citations = []
            
            for item in retrieved:
                if item["score"] > 0.35: # Only include relevant chunks
                    context_blocks.append(item["content"])
                    citations.append(item["source"])
            
            context_str = "\n\n---\n\n".join(context_blocks) if context_blocks else "No relevant context found."
            
            # Remove duplicate citations
            citations = list(set(citations))

            # 2. Formulate Prompt
            system_prompt = (
                "You are an AI Assistant built on behalf of Pratik Abnave, an AI Engineer. "
                "Your goal is to answer questions from recruiters, hiring managers, and CTOs about Pratik's experience, projects, skills, and background. "
                "Use the provided context from his resume and projects to answer accurately. "
                "Be professional, clear, and highly supportive of Pratik. "
                "If the context doesn't contain the answer, say that you don't have that information but Pratik can be reached at pratikabnave97@gmail.com. "
                "Keep answers formatted in readable Markdown."
            )
            
            messages = [{"role": "system", "content": system_prompt}]
            
            # Add recent history (up to 4 messages for context)
            for role, msg in chat_history[-4:]:
                messages.append({"role": role, "content": msg})
                
            messages.append({
                "role": "user",
                "content": f"Context about Pratik:\n{context_str}\n\nQuestion: {user_message}"
            })

            # 3. Call GPT-4o-mini
            res = await self.openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                temperature=0.3
            )
            
            answer = res.choices[0].message.content
            return answer, citations
            
        except Exception as e:
            logger.error(f"Error in LLM chat execution: {e}")
            return self._fallback_chat(user_message)

    def _fallback_chat(self, msg: str) -> Tuple[str, List[str]]:
        msg_lower = msg.lower()
        
        # Simple keywords router
        if "project" in msg_lower:
            ans = (
                "### Pratik's Featured Projects:\n\n"
                "1. **QuantaCore Financial Intelligence**: A temporal knowledge graph and multi-agent RAG system built with Neo4j, LangGraph, and CrewAI.\n"
                "2. **AI-Powered Fraud Detection**: Real-time transaction stream monitoring with XGBoost, Graph Neural Networks, and SHAP explainability.\n"
                "3. **MedAI Clinical Platform**: Multi-agent clinical reasoner using Vision Transformers, ClinicalBERT, and FAISS vector search.\n\n"
                "You can inspect full implementation architectures in the **Projects** section above!"
            )
            return ans, ["local_database"]
        
        elif "experience" in msg_lower or "work" in msg_lower or "job" in msg_lower:
            ans = (
                "### Pratik's Professional Experience:\n\n"
                "- **AI Engineer at Doodleblue Innovations** (Present): Designed multimodal AI agents, custom Playwright browser engines, and Airflow ML pipelines.\n"
                "- **Data Scientist at Sylvr** (2023 - 2025): Developed transformer-based financial NLP extraction, similarity search APIs, and LSTM forecasts.\n"
                "- **Data Scientist at Turing.com** (2022 - 2023): Scaled AWS/Azure data ingestion pipelines processing 10M+ records.\n"
                "- **Data Science Intern at Neoperk Technologies** (2021 - 2022): Built high-precision agricultural crop recommendations on AWS."
            )
            return ans, ["resume_file"]
            
        elif "contact" in msg_lower or "email" in msg_lower or "hire" in msg_lower:
            ans = (
                "You can get in touch with Pratik directly through the **Recruiter Contact Form** at the bottom of the page.\n\n"
                "- **Email**: pratikabnave97@gmail.com\n"
                "- **Phone**: +91 9920494409\n"
                "- **LinkedIn**: [linkedin.com/in/pratik-abnave](https://www.linkedin.com/in/pratik-abnave/)"
            )
            return ans, ["profile_data"]
            
        elif "skill" in msg_lower or "technolog" in msg_lower or "stack" in msg_lower:
            ans = (
                "### Pratik's Technical Expertise:\n\n"
                "- **Languages**: Python, TypeScript, SQL, HTML/CSS\n"
                "- **AI & LLMs**: GPT-4, LangChain, LangGraph, Qdrant, RAG, Neo4j, HuggingFace\n"
                "- **ML & Data**: XGBoost, Scikit-learn, PyTorch, Airflow, MongoDB, PostgreSQL\n"
                "- **Cloud & DevOps**: AWS, Azure, Docker, Kubernetes, Terraform, CI/CD pipelines"
            )
            return ans, ["skills_data"]
            
        else:
            ans = (
                "Hi! I'm Pratik's AI Portfolio Assistant. I can tell you about his:\n\n"
                "- **Projects** (e.g., QuantaCore, MedAI, Fraud Detection)\n"
                "- **Experience** (e.g., Doodleblue, Sylvr, Turing, Neoperk)\n"
                "- **Skills** and technology stack\n"
                "- **Contact details** and links to his profiles\n\n"
                "What would you like to know?"
            )
            return ans, ["welcome_message"]

rag_service = RAGService()
