import os
import logging
from groq import Groq

logger = logging.getLogger(__name__)
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-20b")


class AIServiceError(Exception):
    """Raised when the Groq service cannot generate a response."""


def generate_finance_insight(prompt):
    """Generate financial insights using Groq AI"""
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise AIServiceError("Groq API key is not configured on the backend.")

    try:
        response = Groq(api_key=api_key).chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {"role": "system", "content": "You are a helpful financial advisor. Provide clear, actionable financial suggestions."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3
        )
    except Exception:
        logger.exception("Groq request failed using model %s", GROQ_MODEL)
        raise AIServiceError("Groq could not generate an AI response. Check the API key and model configuration.")

    return response.choices[0].message.content
