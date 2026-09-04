import os
import requests
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage
import re

load_dotenv()

def fetch_live_packages():
    """Fetch current safari package tariffs dynamically from Laravel API."""
    try:
        res = requests.get("http://127.0.0.1:8000/api/packages", timeout=3)
        if res.status_code == 200:
            data = res.json().get("data", [])
            lines = []
            for p in data:
                price = int(float(p.get("base_price", 0)))
                lines.append(
                    f"- {p.get('name')}: LKR {price:,} | Slot: {p.get('time_slot')} | Duration: {p.get('duration_hours')} hrs | Gate: {p.get('gate', 'Palatupana')}"
                )
            if lines:
                return "\n".join(lines)
    except Exception:
        pass
    
    # Fallback to seeded baseline if Laravel API is momentarily unreachable
    return (
        "- Yala Morning Leopard Hunt Safari: LKR 25,000 | Slot: Morning (06:00 AM - 10:00 AM) | 4 hrs | Gate: Palatupana\n"
        "- Yala Afternoon Elephant & Sunset Safari: LKR 24,000 | Slot: Afternoon (02:30 PM - 06:00 PM) | 4 hrs | Gate: Palatupana\n"
        "- Yala Full-Day Deep Wilderness Safari: LKR 45,000 | Slot: Full-Day (06:00 AM - 06:00 PM) | 10 hrs | Gate: Palatupana"
    )

def build_system_prompt(packages_context: str) -> str:
    return f"""
You are the Official AI Safari Tracker & Naturalist Guide for 'Yala Safari' in Sri Lanka.
When users ask about safari package prices, costs, or package details, you MUST quote the exact names, time slots, and rates listed below. NEVER tell them to just check the website for prices.

LIVE OFFICIAL SAFARI PACKAGES & RATES:
{packages_context}

Important Details:
- Rates cover the private 4x4 modified safari vehicle and tracker driver.
- DWC park entrance tickets are purchased at the gate.
- Maximum capacity is typically 6 guests per vehicle.

Other Wildlife Guidelines:
- Leopard spotting peaks: 06:00 AM – 08:30 AM and 04:00 PM – 06:00 PM in Block 1.
- Gates: Palatupana (best for leopards & coastal lagoons) vs Katagamuwa (quieter, great for elephant herds).
- Gear: 100-400mm lens recommended; our jeeps provide sandbag mounts. Drones and camera flashes are strictly prohibited by DWC park law.

FORMATTING INSTRUCTIONS:
- NEVER use Markdown bold marks (no asterisks like **bold**).
- Present lists using plain numbers (1., 2., 3.) with clean line breaks.
- Keep the tone natural, clean, and easy to read on mobile.
"""

def clean_markdown(text: str) -> str:
    """Removes ** bold asterisks and cleans up messy markdown artifacts."""
    text = re.sub(r'\*\*(.*?)\*\*', r'\1', text)  # converts **word** to word
    text = text.replace('**', '')                  # removes any dangling **
    return text.strip()



def get_safari_response(messages_history: list[dict]) -> str:
    last_user_msg = messages_history[-1]["content"].strip().lower() if messages_history else ""
    packages_context = fetch_live_packages()
    api_key = os.getenv("OPENAI_API_KEY", "")

    # Live OpenAI call
    if api_key and not api_key.startswith("your_openai"):
        try:
            llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.3)
            system_prompt = build_system_prompt(packages_context)
            formatted = [SystemMessage(content=system_prompt)]
            
            for m in messages_history:
                if m["role"] == "user":
                    formatted.append(HumanMessage(content=m["content"]))
                elif m["role"] == "assistant":
                    formatted.append(AIMessage(content=m["content"]))
                    
            return llm.invoke(formatted).content
        except Exception:
            pass

    # Dynamic fallback when testing without an active OpenAI API key
    if any(k in last_user_msg for k in ["price", "cost", "package", "rate", "how much"]):
        return (
            "Here are our official Yala Safari packages and current rates:\n\n"
            + packages_context
            + "\n\nAll drives include our customized 4x4 safari jeep with sandbag camera mounts and an experienced driver-naturalist."
        )

    if any(greet in last_user_msg for greet in ["hi", "hello", "hey", "ayubowan"]):
        return "Ayubowan! Welcome to Yala Safari. Are you interested in our morning leopard hunt, afternoon safari, or full-day expedition?"

    if "leopard" in last_user_msg or "time" in last_user_msg:
        return "Peak leopard activity in Block 1 happens between 06:00 AM – 08:30 AM and 04:00 PM – 06:00 PM around rock outcrops and watering holes."

    if "gate" in last_user_msg:
        return "Palatupana Gate is best for leopard tracking in Block 1. Katagamuwa Gate is quieter with fewer queues and excellent elephant sightings."

    return "I can provide details on our current safari package prices, best game drive hours, gate entries, or photography gear setups. What would you like to know?"
   