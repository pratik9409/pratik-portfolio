import logging
import sys
import structlog
from prometheus_client import start_http_server

def setup_logging():
    # Configure standard logging first
    logging.basicConfig(
        format="%(message)s",
        stream=sys.stdout,
        level=logging.INFO,
    )

    structlog.configure(
        processors=[
            structlog.stdlib.add_log_level,
            structlog.stdlib.add_logger_name,
            structlog.processors.TimeStamper(fmt="iso"),
            structlog.processors.StackInfoRenderer(),
            structlog.processors.format_exc_info,
            # Render JSON output in production/docker, clean console in dev
            structlog.dev.ConsoleRenderer() if sys.stdout.isatty() else structlog.processors.JSONRenderer()
        ],
        context_class=dict,
        logger_factory=structlog.stdlib.LoggerFactory(),
        wrapper_class=structlog.stdlib.BoundLogger,
        cache_logger_on_first_use=True,
    )

    # Start Prometheus Metrics endpoint (port 9090 or similar, run asynchronously)
    try:
        start_http_server(8080)
        logging.info("Prometheus metrics server started on port 8080.")
    except Exception as e:
        logging.warning(f"Could not start Prometheus server (likely port in use/dev mode): {e}")
