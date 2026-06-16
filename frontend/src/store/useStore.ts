"use client";

import { create } from "zustand";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  citations?: string[];
}

interface AppState {
  // Chat state
  chatOpen: boolean;
  chatMessages: ChatMessage[];
  chatLoading: boolean;
  toggleChat: () => void;
  setChatOpen: (open: boolean) => void;
  addMessage: (message: ChatMessage) => void;
  setChatLoading: (loading: boolean) => void;

  // Navigation
  activeSection: string;
  setActiveSection: (section: string) => void;

  // Project filters
  projectFilter: string;
  setProjectFilter: (filter: string) => void;

  // Skills
  activeSkillCategory: number;
  setActiveSkillCategory: (index: number) => void;
}

export const useStore = create<AppState>((set) => ({
  // Chat
  chatOpen: false,
  chatMessages: [],
  chatLoading: false,
  toggleChat: () => set((s) => ({ chatOpen: !s.chatOpen })),
  setChatOpen: (open) => set({ chatOpen: open }),
  addMessage: (message) =>
    set((s) => ({ chatMessages: [...s.chatMessages, message] })),
  setChatLoading: (loading) => set({ chatLoading: loading }),

  // Navigation
  activeSection: "hero",
  setActiveSection: (section) => set({ activeSection: section }),

  // Projects
  projectFilter: "All",
  setProjectFilter: (filter) => set({ projectFilter: filter }),

  // Skills
  activeSkillCategory: 0,
  setActiveSkillCategory: (index) => set({ activeSkillCategory: index }),
}));
