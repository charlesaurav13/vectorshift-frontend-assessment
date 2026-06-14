import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    APP_TITLE: str = os.getenv("APP_TITLE", "VectorShift Pipeline API")
    CORS_ORIGINS: list[str] = os.getenv("CORS_ORIGINS", "http://127.0.0.1:3000,http://localhost:3000").split(",")


settings = Settings()
