import os
from langchain_google_genai import GoogleGenerativeAIEmbeddings, ChatGoogleGenerativeAI
from langchain_community.vectorstores import FAISS
from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnablePassthrough
from .models import Product
from pathlib import Path
import environ

# Load environment
BASE_DIR = Path(__file__).resolve().parent.parent
env = environ.Env()
environ.Env.read_env(os.path.join(BASE_DIR, '.env'))

VECTOR_DB_PATH = os.path.join(BASE_DIR, "faiss_index")

def get_embeddings():
    return GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001", google_api_key=env('GOOGLE_API_KEY'))

def build_vector_store():
    """Reads products from MySQL and build a FAISS vector index."""
    products = Product.objects.all()
    if not products:
        print(Product.objects.count())
        return None
        
    
    texts = []
    metadatas = []
    
    for p in products:
        content = f"Sản phẩm: {p.name}. Danh mục: {p.category.name}. Mô tả: {p.description}. Giá: {int(p.price):,} VNĐ."
        texts.append(content)
        metadatas.append({"id": p.id, "name": p.name, "price": float(p.price)})
        
    embeddings = get_embeddings()
    vector_store = FAISS.from_texts(texts, embeddings, metadatas=metadatas)
    vector_store.save_local(VECTOR_DB_PATH)
    print("✓ Vector Store built successfully!")
    return vector_store

def query_vector_store(query):
    """Retrieves relevant products based on semantic similarity."""
    embeddings = get_embeddings()
    if not os.path.exists(VECTOR_DB_PATH):
        vector_store = build_vector_store()
    else:
        vector_store = FAISS.load_local(VECTOR_DB_PATH, embeddings, allow_dangerous_deserialization=True)
    
    if not vector_store:
        return "Hiện tại tôi chưa có dữ liệu sản phẩm để tư vấn."
    
    results = vector_store.similarity_search(query, k=3)
    return "\n\n".join([res.page_content for res in results])
