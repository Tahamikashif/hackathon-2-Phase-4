"""
Simple test to verify XAI model configuration
"""
import asyncio
import os
from dotenv import load_dotenv
from src.agents.todo_agent import TodoAgent

# Load environment variables
load_dotenv()

def test_xai_configuration():
    """Test that XAI model can be initialized"""
    print("Testing XAI model configuration...")
    
    try:
        # Initialize the agent with XAI provider
        agent = TodoAgent(model_provider="xai")
        print(f"[OK] XAI Agent initialized successfully")
        print(f"Model: {getattr(agent, 'xai_model', 'Not set')}")
        print(f"Client: {getattr(agent, 'xai_client', 'Not set') is not None}")
        print(f"Use mock: {agent.use_mock}")
        
        if agent.use_mock:
            print("[WARNING] Agent is using mock responses due to API key issues")
        else:
            print("[OK] Agent is configured to use real XAI API")
            
        return agent
        
    except Exception as e:
        print(f"[ERROR] Failed to initialize XAI agent: {e}")
        return None

def test_groking_functionality():
    """Test that the agent can process a simple message"""
    print("\nTesting agent functionality...")
    
    agent = test_xai_configuration()
    if not agent:
        return
    
    # Create a simple message to test
    messages = [
        {"role": "user", "content": "Hello, how are you?", "user_id": "test_user"}
    ]
    
    # Define some basic tools
    tools = [
        {
            "type": "function",
            "function": {
                "name": "add_task",
                "description": "Create a new task",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "user_id": {"type": "string", "description": "Identifier for the user creating the task"},
                        "title": {"type": "string", "description": "Title of the task"},
                        "description": {"type": "string", "description": "Detailed description of the task (optional)"}
                    },
                    "required": ["user_id", "title"]
                }
            }
        }
    ]
    
    try:
        response = agent.run(messages, tools)
        print(f"Response content: {response.content[:100]}...")  # First 100 chars
        print(f"Number of tool calls: {len(response.tool_calls)}")
        
    except Exception as e:
        print(f"[ERROR] Failed to run agent: {e}")

if __name__ == "__main__":
    test_groking_functionality()