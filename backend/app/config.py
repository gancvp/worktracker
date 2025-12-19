from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Work Tracker API"
    environment: str = "development"
    debug: bool = False
    database_url: str = "postgresql+psycopg://postgres:postgres@localhost:5432/worktracker"
    log_level: str = "INFO"
    api_prefix: str = "/api"

    model_config = SettingsConfigDict(env_file=".env", env_prefix="WORKTRACKER_", extra="ignore")


@lru_cache()
def get_settings() -> Settings:
    return Settings()
