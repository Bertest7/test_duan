import os
import sys
import django

# Add current directory to path
sys.path.append(os.getcwd())

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ecommerce_backend.settings')
django.setup()

from api.ai_service import get_ai_response
from api.embeddings import build_vector_store

print("==> Initializing RAG Vector Store (English logs)...")
try:
    build_vector_store()
except Exception as e:
    print(f"Error building vector store: {e}")

print("\n==> Testing Gemini + RAG Response...")
question = "I need a high-end iPhone for photography, what do you suggest?"
print(f"Question: {question}")

try:
    response = get_ai_response(question)
    print("-" * 30)
    print("AI Response received.")
    # Use repr or encode/decode to avoid console print errors
    print(response.encode('utf-8', errors='replace').decode('utf-8'))
    print("-" * 30)
except Exception as e:
    print(f"Test failed with error: {e}")
