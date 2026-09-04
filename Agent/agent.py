import os
import requests
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage
import re

load_dotenv()

def fetch_live_packages():
    """Fetch current safari packages from Laravel API."""
    try:
        res = requests.get("http://127.0.0.1:8000/api/packages", timeout=3)
        if res.status_code == 200:
            return res.json().get("data", [])
    except Exception:
        pass
    
    return [
        {"id": 1, "name": "Yala Morning Leopard Hunt Safari", "base_price": 25000, "time_slot": "Morning", "duration_hours": 4, "gate": "Palatupana"},
        {"id": 2, "name": "Yala Afternoon Elephant & Sunset Safari", "base_price": 24000, "time_slot": "Afternoon", "duration_hours": 4, "gate": "Palatupana"},
        {"id": 3, "name": "Yala Full-Day Deep Wilderness Safari", "base_price": 45000, "time_slot": "Full_Day", "duration_hours": 10, "gate": "Palatupana"}
    ]

def clean_markdown(text: str) -> str:
    text = re.sub(r'\*\*(.*?)\*\*', r'\1', text)
    return text.replace('**', '').strip()

def build_system_prompt(packages):
    pkg_summary = "\n".join([
        f"- ID: {p['id']} | Name: {p['name']} | Price: LKR {int(float(p['base_price'])):,} | Slot: {p['time_slot']} | Duration: {p['duration_hours']} hrs | Gate: {p.get('gate', 'Palatupana')}"
        for p in packages
    ])

    return f"""
You are the Official AI Safari Tracker & Naturalist Guide for 'Yala Safari' in Sri Lanka.

LIVE SAFARI PACKAGES:
{pkg_summary}

INSTRUCTIONS:
1. When users ask general wildlife questions (leopards, gates, camera lenses), provide accurate, concise advice.
2. If the user expresses intent to BOOK a safari (e.g., "I want to book the Morning Leopard Hunt for 4 people on October 12th" or "Book afternoon safari tomorrow for 2 guests"):
   - Identify the matched package ID, package name, guest count, and date if provided.
   - Format your response strictly in a JSON block wrapped between <<<JSON and JSON>>> tags at the very end of your response, like this:

   <<<JSON
   {{
     "booking_intent": true,
     "package_id": 1,
     "package_name": "Yala Morning Leopard Hunt Safari",
     "guests": 4,
     "date": "2026-10-12"
   }}
   JSON>>>

3. Do not use asterisks or markdown bolding (**word**) in your reply. Use clear line breaks between package items.
"""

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



def get_safari_response(messages_history: list[dict]) -> dict:
    packages = fetch_live_packages()
    last_user_msg = messages_history[-1]["content"].strip().lower() if messages_history else ""
    api_key = os.getenv("OPENAI_API_KEY", "")

    # Live OpenAI parsing with intent extraction
    if api_key and not api_key.startswith("your_openai"):
        try:
            llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.2)
            system_prompt = build_system_prompt(packages)
            formatted = [SystemMessage(content=system_prompt)]
            
            for m in messages_history:
                if m["role"] == "user":
                    formatted.append(HumanMessage(content=m["content"]))
                elif m["role"] == "assistant":
                    formatted.append(AIMessage(content=m["content"]))
                    
            raw_reply = llm.invoke(formatted).content
            
            # Check for structured booking intent payload
            booking_action = None
            if "<<<JSON" in raw_reply and "JSON>>>" in raw_reply:
                json_str = raw_reply.split("<<<JSON")[1].split("JSON>>>")[0].strip()
                try:
                    booking_action = json.loads(json_str)
                except Exception:
                    booking_action = None
                raw_reply = raw_reply.split("<<<JSON")[0].strip()

            return {
                "reply": clean_markdown(raw_reply),
                "action": booking_action
            }
        except Exception:
            pass

    # Heuristic fallback for booking intent detection without OpenAI key
    if "book" in last_user_msg or "reserve" in last_user_msg:
        matched_pkg = packages[0]
        if "afternoon" in last_user_msg or "elephant" in last_user_msg:
            matched_pkg = packages[1]
        elif "full" in last_user_msg:
            matched_pkg = packages[2]

        guests_match = re.search(r'(\d+)\s*(?:people|guests|persons|pax)', last_user_msg)
        guest_count = int(guests_match.group(1)) if guests_match else 2

        date_match = re.search(r'(?:on\s+)?([a-zA-Z]+\s+\d{1,2}|\d{4}-\d{2}-\d{2})', last_user_msg)
        date_str = date_match.group(1) if date_match else "2026-10-12"

        return {
            "reply": f"Great choice! I have prepared your reservation for {matched_pkg['name']} for {guest_count} guests. Click the checkout card below to complete your booking.",
            "action": {
                "booking_intent": True,
                "package_id": matched_pkg["id"],
                "package_name": matched_pkg["name"],
                "guests": guest_count,
                "date": date_str
            }
        }

    # Standard package inquiry fallback
    if any(k in last_user_msg for k in ["price", "cost", "package", "rate"]):
        items = []
        for p in packages:
            items.append(
                f"{p['name']}\nPrice: LKR {int(float(p['base_price'])):,}\nSlot: {p['time_slot']}\nDuration: {p['duration_hours']} Hours\nGate: {p.get('gate', 'Palatupana')}"
            )
        return {
            "reply": "Here are our official Yala Safari packages:\n\n" + "\n\n".join(items) + "\n\nAll drives include our customized 4x4 safari jeep with sandbag camera mounts and a certified tracker driver.",
            "action": None
        }

    return {
        "reply": "Ayubowan! I can assist with package pricing, leopard tracking windows, gate logistics, or book your safari directly. Just tell me what package and date you prefer!",
        "action": None
    }
