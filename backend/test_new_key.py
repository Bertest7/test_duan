import os
import sys
import environ

# Setup environment
env = environ.Env()
environ.Env.read_env('.env')
api_key = env('GOOGLE_API_KEY')

print(f"Testing Key: {api_key[:10]}...")

from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings

def test_gemini():
    print("\n1. Testing Gemini Flash...")
    try:
        llm = ChatGoogleGenerativeAI(model="gemini-1.5-flash", google_api_key=api_key)
        response = llm.invoke("Hello, say 'Key Working' if you can read this.")
        print(f"Response: {response.content}")
        return True
    except Exception as e:
        print(f"Gemini Error: {e}")
        return False

def test_embeddings():
    print("\n2. Testing Embeddings (text-embedding-004)...")
    try:
        embeddings = GoogleGenerativeAIEmbeddings(model="models/text-embedding-004", google_api_key=api_key)
        vector = embeddings.embed_query("test query")
        print(f"Success! Vector length: {len(vector)}")
        return True
    except Exception as e:
        print(f"Embedding Error: {e}")
        return False

if __name__ == "__main__":
    gemini_ok = test_gemini()
    embed_ok = test_embeddings()
    
    if gemini_ok and embed_ok:
        print("\n✅ New API Key is fully working for both LLM and RAG!")
    else:
        print("\n❌ API Key has some issues. See logs above.")
