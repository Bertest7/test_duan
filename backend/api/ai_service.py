import os
import traceback
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_community.utilities import SQLDatabase
from langchain_community.agent_toolkits import create_sql_agent, SQLDatabaseToolkit
from .embeddings import query_vector_store
from pathlib import Path
import environ


# Load environment variables
BASE_DIR = Path(__file__).resolve().parent.parent
env = environ.Env()
environ.Env.read_env(os.path.join(BASE_DIR, '.env'))

print("API KEY:", env('GOOGLE_API_KEY'))

def get_ai_response(user_message):
    try:
        # 1. Setup Gemini LLM
        google_api_key = env('GOOGLE_API_KEY')
        llm = ChatGoogleGenerativeAI(
            model="gemini-1.5",
            temperature=0,
            google_api_key=google_api_key
        )
        
        # 2. RAG Step: Phân tích xem có cần tìm kiếm tư vấn không
        # Nếu hỏi về tính năng, tư vấn chung -> Dùng Vector RAG
        # Nếu hỏi về giá chính xác hoặc tồn kho cụ thể -> Dùng SQL Agent
        
        # Lấy thông tin ngữ cảnh từ Vector Store
        context = query_vector_store(user_message)
        
        # 3. Setup SQL Database for structured queries
        db_user = env('DB_USER', default='root')
        db_password = env('DB_PASSWORD', default='')
        db_host = env('DB_HOST', default='127.0.0.1')
        db_port = env('DB_PORT', default='3306')
        db_name = env('DB_NAME', default='ecommerce_db1')
        db_uri = f"mysql+pymysql://{db_user}:{db_password}@{db_host}:{db_port}/{db_name}"
        db = SQLDatabase.from_uri(db_uri)
        
        toolkit = SQLDatabaseToolkit(db=db, llm=llm)
        agent_executor = create_sql_agent(
            llm=llm,
            toolkit=toolkit,
            verbose=False,
            agent_type="zero-shot-react-description",
            handle_parsing_errors=True
        )
        
        # 4. Prompt với context từ RAG
        prompt = (
            f"Bạn là trợ lý ảo E-Shop. Dưới đây là thông tin sản phẩm liên quan từ hệ thống:\n{context}\n\n"
            "Hãy trả lời khách hàng bằng tiếng Việt thân thiện. "
            "Nếu cần thông tin giá sác hoặc tồn kho chính xác hơn, bạn có quyền tra cứu database SQL. "
            "Định dạng tiền tệ: 30.000.000₫. "
            "Câu hỏi: " + user_message
        )
        
        result = agent_executor.invoke({"input": prompt})
        return result["output"]

    except Exception as e:
        traceback.print_exc()
        return str(e)
