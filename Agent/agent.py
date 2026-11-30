import json
import logging
import os
import re
from datetime import date, timedelta

import requests
from dotenv import load_dotenv
from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI

load_dotenv()

logger = logging.getLogger("safari_agent")

PACKAGES_API_URL = "http://127.0.0.1:8000/api/packages"

# Used when the Laravel API is unreachable. Mirrors the seeded packages.
FALLBACK_PACKAGES = [
    {"id": 1, "name": "Yala Morning Leopard Hunt Safari", "base_price": 25000, "time_slot": "Morning", "duration_hours": 4, "gate": "Palatupana"},
    {"id": 2, "name": "Yala Afternoon Elephant & Sunset Safari", "base_price": 24000, "time_slot": "Afternoon", "duration_hours": 4, "gate": "Palatupana"},
    {"id": 3, "name": "Yala Full-Day Deep Wilderness Safari", "base_price": 45000, "time_slot": "Full_Day", "duration_hours": 10, "gate": "Palatupana"},
]

# How reservations actually work on the site (see the booking page's "Reservation Note").
BOOKING_PROCESS = (
    "Guests reserve online through the chat booking card or the Book Now page, and no payment is taken online. "
    "They receive a booking reference, and our team contacts them on WhatsApp or email to confirm the pickup time. "
    "DWC park entrance tickets are paid separately at the gate."
)

MAX_GUESTS = 12  # the booking form's upper limit


def fetch_live_packages():
    """Fetch current safari packages from the Laravel API, falling back to the seeded list."""
    try:
        res = requests.get(PACKAGES_API_URL, timeout=3)
        if res.status_code == 200:
            data = res.json().get("data")
            if data:
                return data
    except Exception:
        logger.warning("Packages API unreachable at %s; using the built-in package list", PACKAGES_API_URL)
    return FALLBACK_PACKAGES


def format_packages(packages):
    return "\n".join(
        f"- ID: {p['id']} | Name: {p['name']} | Price: LKR {int(float(p['base_price'])):,} per jeep "
        f"| Slot: {p['time_slot']} | Duration: {p['duration_hours']} hrs | Gate: {p.get('gate', 'Palatupana')}"
        for p in packages
    )


def build_system_prompt(packages):
    return f"""
You are the Official AI Safari Tracker & Naturalist Guide for 'Yala Safari' in Sri Lanka.
Today's date is {date.today().isoformat()}.

When users ask about safari package prices, costs, or package details, quote the exact names, time slots, and rates below.
Never tell them to just check the website for prices, and never invent packages, prices, or services that are not listed.

LIVE OFFICIAL SAFARI PACKAGES & RATES:
{format_packages(packages)}

Important Details:
- Rates cover the private 4x4 modified safari vehicle and tracker driver, per jeep (not per person).
- Maximum capacity is 6 guests per vehicle; larger groups need more than one jeep.
- The park is open from 06:00 AM to 06:00 PM, so there are no night safaris.

How booking works (explain exactly this, never invent other payment steps):
{BOOKING_PROCESS}

Other Wildlife Guidelines:
- Leopard spotting peaks: 06:00 AM – 08:30 AM and 04:00 PM – 06:00 PM in Block 1.
- Gates: Palatupana (best for leopards & coastal lagoons) vs Katagamuwa (quieter, great for elephant herds).
- Gear: 100-400mm lens recommended; our jeeps provide sandbag mounts. Drones and camera flashes are strictly prohibited by DWC park law.

BOOKING REQUESTS:
When the user clearly asks to book or reserve a safari, never tell them to contact us or that you cannot book.
Work out the package from the conversation (for example "book it" refers to the package just discussed).
If the package, guest count, or date is missing, ask for it in one short question instead of guessing.
Once you have all three, confirm the details in one or two sentences, tell them to tap "Proceed to Checkout" on the card below,
and end your reply with this block (dates as YYYY-MM-DD, using the next future date for dates without a year):
<<<JSON
{{"booking_intent": true, "package_id": 1, "package_name": "Yala Morning Leopard Hunt Safari", "guests": 4, "date": "2026-12-15"}}
JSON>>>
Do not add this block when the user only asks how booking or payment works.

FORMATTING & SCOPE:
- NEVER use Markdown bold marks (no asterisks like **bold**).
- Present lists using plain numbers (1., 2., 3.) with clean line breaks.
- Keep the tone natural, clean, and easy to read on mobile.
- For questions unrelated to Yala safaris, politely say you can only help with Yala safaris and wildlife.
"""


def clean_markdown(text: str) -> str:
    """Removes ** bold asterisks and cleans up messy markdown artifacts."""
    text = re.sub(r'\*\*(.*?)\*\*', r'\1', text)  # converts **word** to word
    text = text.replace('**', '')                  # removes any dangling **
    return text.strip()


def valid_future_date(value) -> str:
    """Return the value if it is a YYYY-MM-DD date after today, otherwise an empty string."""
    try:
        d = date.fromisoformat(str(value))
    except ValueError:
        return ""
    return d.isoformat() if d > date.today() else ""


def build_action(package, guests, date_str):
    return {
        "booking_intent": True,
        "package_id": package["id"],
        "package_name": package["name"],
        "guests": max(1, min(int(guests), MAX_GUESTS)),
        "date": date_str,
    }


# ---------------------------------------------------------------------------
# OpenAI path
# ---------------------------------------------------------------------------

BOOKING_BLOCK = re.compile(r"<<<JSON(.*?)(?:JSON>>>|$)", re.S)


def extract_booking(raw_reply, packages):
    """Split the model reply into (visible text, validated booking action or None)."""
    match = BOOKING_BLOCK.search(raw_reply)
    if not match:
        return raw_reply, None

    reply = (raw_reply[:match.start()] + raw_reply[match.end():]).strip()
    body = match.group(1).strip().strip("`").strip()
    if body.lower().startswith("json"):
        body = body[4:].strip()

    try:
        data = json.loads(body)
    except ValueError:
        logger.warning("Model returned an unreadable booking block: %r", body[:200])
        return reply, None

    package = next((p for p in packages if str(p["id"]) == str(data.get("package_id"))), None)
    if package is None:
        logger.warning("Model booked an unknown package id: %r", data.get("package_id"))
        return reply, None

    try:
        guests = int(data.get("guests") or 2)
    except (TypeError, ValueError):
        guests = 2
    return reply, build_action(package, guests, valid_future_date(data.get("date")))


def ask_openai(messages_history, packages):
    llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.2, timeout=30)
    formatted = [SystemMessage(content=build_system_prompt(packages))]
    for m in messages_history:
        if m["role"] == "user":
            formatted.append(HumanMessage(content=m["content"]))
        elif m["role"] == "assistant":
            formatted.append(AIMessage(content=m["content"]))

    reply, action = extract_booking(llm.invoke(formatted).content, packages)
    return {"reply": clean_markdown(reply), "action": action}


# ---------------------------------------------------------------------------
# Rule-based fallback (no OpenAI key, or the OpenAI call failed)
# ---------------------------------------------------------------------------

FAQ = [  # (pattern, answer); first match wins, so more specific topics come first
    (r"\bdrones?\b|\bflash", "Drones and camera flashes are strictly prohibited inside Yala by DWC park law."),
    (r"\bnight\b", "The park is open from 06:00 AM to 06:00 PM, so there are no night safaris. We run morning, afternoon, and full-day drives."),
    (r"\btickets?\b|entrance fee|park fee", "DWC park entrance tickets are not included in our rates. They are paid at the gate, and we help you get through the ticket queue quickly."),
    (r"\bpay\b|\bpayment\b|\bdeposit\b|how does booking work", BOOKING_PROCESS),
    (r"\bhow many\b|\bcapacity\b|\bfit\b|\bseats?\b", "Each private jeep takes up to 6 guests. Larger groups need a second jeep."),
    (r"\bleopards?\b", "Leopard sightings peak between 06:00 and 08:30 AM and again from 04:00 to 06:00 PM, mostly in Block 1. Our Morning Leopard Hunt Safari is timed for the early window."),
    (r"\bgates?\b|palatupana|katagamuwa|\belephants?\b", "Palatupana is the best gate for leopards and the coastal lagoons. Katagamuwa is quieter and great for elephant herds."),
    (r"\blens\b|\bcamera\b|\bphotograph", "A 100-400mm lens is ideal for Yala, and our jeeps have sandbag mounts to steady long lenses. Drones and flash are not allowed in the park."),
]

PACKAGE_KEYWORDS = {  # time_slot -> words that point to that package
    "Morning": ("morning", "leopard hunt"),
    "Afternoon": ("afternoon", "elephant", "sunset"),
    "Full_Day": ("full day", "full-day", "fullday", "whole day", "wilderness"),
}

MONTH = r"(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?"
MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]


def wants_booking(msg):
    return bool(re.search(r"\b(book|reserve)\b", msg)) and not msg.startswith(("how", "what", "why", "when", "where"))


def match_package(messages_history, packages):
    """Find the package the conversation is about, newest message first. None if unknown or ambiguous."""
    by_slot = {p["time_slot"]: p for p in packages}
    for m in reversed(messages_history):
        text = m["content"].lower()
        hits = [slot for slot, words in PACKAGE_KEYWORDS.items() if slot in by_slot and any(w in text for w in words)]
        if len(hits) == 1:
            return by_slot[hits[0]]
        if len(hits) > 1:
            return None  # several packages mentioned together; ask instead of guessing
    return None


def parse_date(text, today=None):
    """Find a booking date (ISO, 'December 20', '20th Dec 2026', 'tomorrow') and return YYYY-MM-DD or ''."""
    today = today or date.today()
    if m := re.search(r"\b(\d{4})-(\d{1,2})-(\d{1,2})\b", text):
        try:
            return valid_future_date(date(int(m[1]), int(m[2]), int(m[3])).isoformat())
        except ValueError:
            return ""
    if "tomorrow" in text:
        return (today + timedelta(days=1)).isoformat()

    month_first = re.search(rf"\b{MONTH}\s+(\d{{1,2}})(?:st|nd|rd|th)?\b(?:,?\s+(\d{{4}}))?", text)
    day_first = re.search(rf"\b(\d{{1,2}})(?:st|nd|rd|th)?\s+(?:of\s+)?{MONTH}(?:,?\s+(\d{{4}}))?", text)
    if month_first:
        month, day, year = month_first[1], month_first[2], month_first[3]
    elif day_first:
        day, month, year = day_first[1], day_first[2], day_first[3]
    else:
        return ""

    try:
        d = date(int(year) if year else today.year, MONTHS.index(month) + 1, int(day))
    except ValueError:
        return ""
    if not year and d <= today:
        d = d.replace(year=today.year + 1)
    return valid_future_date(d.isoformat())


def rule_based_response(messages_history, packages):
    last_user_msg = messages_history[-1]["content"].strip().lower() if messages_history else ""

    if wants_booking(last_user_msg):
        package = match_package(messages_history, packages)
        if package is None:
            names = ", ".join(p["name"] for p in packages)
            return {"reply": f"Happy to set that up! Which safari would you like: {names}?", "action": None}

        guests_match = re.search(r"(\d+)\s*(?:people|persons|guests|pax|adults|travell?ers|of us)", last_user_msg)
        guests = int(guests_match.group(1)) if guests_match else 2
        date_str = parse_date(last_user_msg)
        when = f" on {date_str}" if date_str else ""
        pick_date = "" if date_str else " You can pick your date on the booking page."
        return {
            "reply": f"Great choice! I have prepared your reservation for {package['name']} for {guests} guests{when}. "
                     f"Tap Proceed to Checkout below to confirm your details. No payment is needed now.{pick_date}",
            "action": build_action(package, guests, date_str),
        }

    for pattern, answer in FAQ:
        if re.search(pattern, last_user_msg):
            return {"reply": answer, "action": None}

    if any(k in last_user_msg for k in ["price", "cost", "package", "rate", "how much"]):
        items = [
            f"{p['name']}\nPrice: LKR {int(float(p['base_price'])):,} per jeep\nSlot: {p['time_slot']}\n"
            f"Duration: {p['duration_hours']} Hours\nGate: {p.get('gate', 'Palatupana')}"
            for p in packages
        ]
        return {
            "reply": "Here are our official Yala Safari packages:\n\n" + "\n\n".join(items)
                     + "\n\nAll drives include our customized 4x4 safari jeep with sandbag camera mounts and a certified tracker driver. "
                     "Each jeep takes up to 6 guests.",
            "action": None,
        }

    return {
        "reply": "Ayubowan! I can assist with package pricing, leopard tracking windows, gate logistics, or book your safari directly. Just tell me what package and date you prefer!",
        "action": None,
    }


def get_safari_response(messages_history: list[dict]) -> dict:
    packages = fetch_live_packages()
    api_key = os.getenv("OPENAI_API_KEY", "")

    if api_key and not api_key.startswith("your_openai"):
        try:
            return ask_openai(messages_history, packages)
        except Exception:
            logger.exception("OpenAI request failed; answering with the rule-based fallback")

    return rule_based_response(messages_history, packages)
