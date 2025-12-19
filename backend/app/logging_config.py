import logging
import sys
from pythonjsonlogger import jsonlogger
from .config import get_settings


def configure_logging() -> None:
    settings = get_settings()
    log_level = getattr(logging, settings.log_level.upper(), logging.INFO)

    logger = logging.getLogger()
    logger.setLevel(log_level)

    handler = logging.StreamHandler(sys.stdout)
    formatter = jsonlogger.JsonFormatter("%(levelname)s %(asctime)s %(name)s %(message)s")
    handler.setFormatter(formatter)

    logger.handlers = [handler]

