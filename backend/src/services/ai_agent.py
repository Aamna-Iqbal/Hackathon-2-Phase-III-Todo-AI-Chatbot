import cohere
from typing import Dict, Any, List
from ..core.config import settings


class AIAgent:
    def __init__(self):
        self.co = cohere.Client(settings.COHERE_API_KEY)

    def route_intent(self, message: str) -> str:
        """
        Determine the intent of the user's message and route to appropriate agent
        """
        # Simple keyword-based routing - in practice, this would use more sophisticated NLP
        message_lower = message.lower()

        if any(word in message_lower for word in ["add", "create", "new", "task", "todo"]):
            return "task_agent"
        elif any(word in message_lower for word in ["profile", "user", "info", "account"]):
            return "user_agent"
        else:
            return "task_agent"  # Default to task agent for general queries

    def process_with_cohere(self, message: str, conversation_history: List[Dict[str, str]], user_preferences: Dict[str, Any] = None) -> Dict[str, Any]:
        """
        Process the user's message using Cohere and return response and potential tool calls
        """
        # Prepare the prompt with conversation history
        history_text = ""
        for msg in conversation_history[-5:]:  # Use last 5 messages as context
            history_text += f"{msg['role']}: {msg['content']}\n"

        # Include user preferences if available for personalization
        preferences_text = ""
        if user_preferences:
            preferences_text = f"\nUser preferences: {user_preferences}\n"

        prompt = f"""
        Conversation history:
        {history_text}
        {preferences_text}

        User message: {message}

        Please provide a helpful response to the user's request. If the user wants to perform an action like adding, completing, or listing tasks, identify the specific action and parameters needed.
        Take into account the user's preferences when formulating your response.

        Respond in the following format:
        RESPONSE: [Your personalized response to the user]
        TOOLS: [{"name": "tool_name", "arguments": {"arg1": "value1"}} or [] if no tools needed]
        """

        response = self.co.generate(
            model='command-r',
            prompt=prompt,
            max_tokens=300,
            temperature=0.7
        )

        generated_text = response.generations[0].text.strip()

        # Parse the response to extract response text and tool calls
        response_part = ""
        tools_part = "[]"

        if "RESPONSE:" in generated_text and "TOOLS:" in generated_text:
            parts = generated_text.split("TOOLS:")
            response_part = parts[0].replace("RESPONSE:", "").strip()
            tools_part = parts[1].strip()
        else:
            response_part = generated_text

        try:
            import json
            tools_list = json.loads(tools_part)
        except:
            tools_list = []

        return {
            "response": response_part,
            "tool_calls": tools_list
        }


# Global instance
ai_agent = AIAgent()


def get_ai_agent():
    return ai_agent