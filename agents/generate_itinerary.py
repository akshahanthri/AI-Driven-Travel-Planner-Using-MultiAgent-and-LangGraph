from langchain_core.messages import HumanMessage
from langchain_community.chat_models import ChatOllama
import json

# LOW-MEMORY MODEL
llm = ChatOllama(
    model="gemma:2b",
    base_url="http://localhost:11434",
    temperature=0.3
)

def generate_itinerary(state: dict) -> dict:
    preferences = state.get("preferences", {})

    if not preferences:
        return {"itinerary": "⚠️ No preferences provided."}

    prompt = f"""
    Create a simple, clear day-wise travel itinerary.

    Preferences:
    {json.dumps(preferences, indent=2)}

    Include:
    - Day-wise plan
    - Places
    - Food suggestions
    """

    try:
        response = llm.invoke([HumanMessage(content=prompt)])
        text = response.content.strip() if response and response.content else ""

        if not text:
            return {"itinerary": "⚠️ AI returned empty response."}

        return {"itinerary": text}

    except Exception as e:
        return {
            "itinerary": f"❌ Error generating itinerary: {str(e)}"
        }
