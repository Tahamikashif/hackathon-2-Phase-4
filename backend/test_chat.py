import requests
import json

# Test the chat endpoint
def test_chat_endpoint():
    # Correct endpoint path based on the router definition
    url = "http://127.0.0.1:8080/api/v1/conversations/test_user_id"
    
    payload = {
        "message": "Hello, how are you?",
        "model_provider": "xai"  # Use the XAI model we configured
    }
    
    headers = {
        'Content-Type': 'application/json'
    }
    
    try:
        response = requests.post(url, headers=headers, data=json.dumps(payload))
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Error: {e}")
        print("Make sure the server is running on port 8080")

if __name__ == "__main__":
    test_chat_endpoint()