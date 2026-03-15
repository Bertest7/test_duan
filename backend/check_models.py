import google.generativeai as genai
import os
import environ

env = environ.Env()
environ.Env.read_env('.env')
api_key = env('GOOGLE_API_KEY')

print(f"Direct Testing Key: {api_key[:10]}...")
genai.configure(api_key=api_key)

try:
    print("\nListing available models for Generation...")
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"- {m.name}")
    
    print("\nListing available models for Embedding...")
    for m in genai.list_models():
        if 'embedContent' in m.supported_generation_methods:
            print(f"- {m.name}")
except Exception as e:
    print(f"Error listing models: {e}")

try:
    print("\nTesting Gemini 2.0 Flash directly...")
    # Using one that appeared in the list
    model = genai.GenerativeModel('gemini-2.0-flash')
    response = model.generate_content("Hi")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Gemini direct error: {e}")
