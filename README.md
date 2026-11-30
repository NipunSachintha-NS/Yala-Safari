# 🐆 Yala Safari Booking & Operations Platform

## 📌 Overview
**Yala Safari** is a full-stack web platform for a jeep-safari operator at Yala National Park, Sri Lanka. Guests can browse safari packages, book a jeep online, and chat with an AI naturalist guide. The owner gets a private **ERP dashboard** to manage bookings, the jeep fleet, customer inquiries, and package pricing.

The repository is a monorepo with three independently deployable services:

| Folder | Service | Default URL |
|--------|---------|-------------|
| [frontend/](frontend) | React web app (guest portal + ERP suite) | http://localhost:5173 |
| [backend/](backend) | Laravel REST API | http://127.0.0.1:8000 |
| [Agent/](Agent) | FastAPI + LangChain AI assistant | http://127.0.0.1:8001 |

## 🛠️ Features
- 🏞️ **Safari Packages** - Morning Leopard Hunt, Afternoon Elephant & Sunset, and Full-Day Deep Wilderness safaris with live pricing.
- 📅 **Online Booking** - Guests reserve a jeep and receive a unique reference (e.g. `LYS-2026-AB12C`).
- 🔎 **Booking Lookup** - Retrieve a reservation by its reference number.
- 🤖 **AI Safari Assistant** - Answers wildlife, gate, and pricing questions, and detects booking intent to pre-fill a checkout card. Falls back to rule-based replies when no OpenAI key is set.
- 📨 **Contact Inquiries** - Guests send inquiries; staff mark them resolved.
- 🧭 **Owner ERP Dashboard** - Confirm/update booking status, assign jeeps, manage the fleet (add/edit/delete), edit package prices.
- 🔒 **Secure Staff Authentication** - Laravel Sanctum bearer tokens.
- 💬 **WhatsApp Shortcut** - Floating WhatsApp contact button.
- ⚙️ **CI Pipeline** - GitHub Actions with path-based selective jobs.

## 🏗️ Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS 4, React Router 7, Axios, Lucide React, React Markdown
- **Backend:** Laravel 13 (PHP 8.3+), Laravel Sanctum
- **AI Agent:** Python 3.11, FastAPI, LangChain / LangGraph, OpenAI (`gpt-4o-mini`)
- **Database:** SQLite (default), MySQL supported via `.env`
- **Authentication:** Sanctum token auth
- **CI:** GitHub Actions

## 🗂️ Project Structure
```
Yala-Safari/
├── .github/workflows/ci.yml      # Path-filtered CI (frontend, backend, agent)
├── Agent/
│   ├── main.py                   # FastAPI app (/health, /api/chat)
│   ├── agent.py                  # Prompting, live package fetch, intent extraction
│   └── requirements.txt
├── backend/
│   ├── app/Http/Controllers/Api  # Booking, Package, Inquiry, OwnerAuth, OwnerOperations
│   ├── app/Models                # User, SafariPackage, Jeep, Booking, Inquiry
│   ├── database/                 # Migrations & seeders
│   └── routes/api.php
└── frontend/
    └── src/
        ├── pages/                # Home, About, Packages, Contact, CustomerPortal
        ├── pages/erp/            # ErpLogin, ErpDashboard
        ├── components/           # Navbar, Footer, SafariAIAssistant, WhatsAppButton, ...
        └── services/api.js       # Axios client
```

## 🔌 API Reference

**Public**

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/packages` | List safari packages |
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings/lookup/{ref}` | Look up a booking by reference |
| POST | `/api/inquiries` | Submit a guest inquiry |
| POST | `/api/owner/login` | Staff login, returns bearer token |

**Owner (Sanctum token required)**

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/owner/logout` | Revoke current token |
| GET | `/api/owner/bookings` | List all bookings |
| PATCH | `/api/owner/bookings/{id}/status` | Update booking status |
| PATCH | `/api/owner/bookings/{id}/assign` | Assign a jeep |
| GET/POST | `/api/owner/fleet` | List / add jeeps |
| PATCH/DELETE | `/api/owner/fleet/{id}` | Update / remove a jeep |
| GET | `/api/owner/inquiries` | List inquiries |
| PATCH | `/api/owner/inquiries/{id}/toggle-resolve` | Toggle resolved state |
| PATCH | `/api/owner/packages/{id}` | Update package pricing |

**AI Agent**

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Service health check |
| POST | `/api/chat` | Send `{ "messages": [{ "role", "content" }] }`, returns `reply` and optional booking `action` |

## 🚀 Installation
Prerequisites: **PHP 8.3+**, **Composer**, **Node.js 20+**, **Python 3.11+**.

```sh
# Clone the repository
git clone <your-repo-url>
cd Yala-Safari
```

### 1. Backend (Laravel)
```sh
cd backend
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite        # SQLite database file
php artisan migrate --seed            # Creates tables, admin user, packages, sample jeep
php artisan serve                     # http://127.0.0.1:8000
```

### 2. Frontend (React)
```sh
cd frontend
npm install
npm run dev                           # http://localhost:5173
```
Optional: set `VITE_API_BASE_URL` (defaults to `http://127.0.0.1:8000/api`) and `VITE_AGENT_URL` (defaults to `http://127.0.0.1:8001`) in `frontend/.env`.

### 3. AI Agent (FastAPI)
```sh
cd Agent
python -m venv venv
source venv/bin/activate              # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py                        # http://127.0.0.1:8001
```
Create `Agent/.env`:
```env
OPENAI_API_KEY=your_openai_api_key    # optional; rule-based fallback is used without it
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
PORT=8001
```

## 🔑 Default ERP Login
After seeding, open `/erp/login` and sign in with:

- **Email:** `admin@yala.com`
- **Password:** `admin123`

> ⚠️ These are development seed credentials. Change them before deploying anywhere public.

## 🧪 Testing & CI
```sh
cd backend && php artisan test      # Laravel tests
cd frontend && npm run lint && npm run build
cd Agent && python -m compileall .
```
GitHub Actions ([ci.yml](.github/workflows/ci.yml)) detects which folder changed and runs only the matching job (frontend build, Laravel tests on in-memory SQLite, Python compile check).

## 🧭 Roadmap Ideas
- Payment gateway integration
- Email / SMS booking confirmations
- Multi-gate support (Katagamuwa) and availability calendar
- Real automated tests for the API and agent

## Thank you for visiting the repository! Feel free to explore and share feedback 🌟
