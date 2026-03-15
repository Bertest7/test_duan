import google.generativeai as genai
import os
import environ
from pathlib import Path

# Setup environment
env = environ.Env()
environ.Env.read_env('.env')
api_key = env('GOOGLE_API_KEY')
genai.configure(api_key=api_key)

print(f"Testing with API Key: {api_key[:10]}...")

models_to_test = [
    'gemini-2.0-flash',
    'gemini-1.5-flash',
    'gemini-1.5-flash-latest',
    'gemini-1.5-pro',
    'gemini-1.0-pro'
]

for m_name in models_to_test:
    print(f"Checking model: {m_name}")
    try:
        model = genai.GenerativeModel(m_name)
        response = model.generate_content("Hi")
        print(f"  Result: OK - Response: {response.text.strip()}")
    except Exception as e:
        print(f"  Result: FAILED - {e}")
