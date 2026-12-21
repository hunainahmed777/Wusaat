# Wusaat

Wusaat is an early full-stack marketplace prototype for listing digital products in Pakistan, with prices in PKR. The current version demonstrates browsing a catalog and submitting a listing with an uploaded digital file.

## Current functionality

- Next.js marketplace page displaying product listings, categories, prices and seller information.
- Seller form for creating a listing with a title, category, price, description and file.
- FastAPI REST endpoints backed by SQLAlchemy and SQLite.
- Local storage for uploaded files and an optional seed script for example listings.

The seed listings and ratings are demonstration data, not actual customer transactions. Checkout, payment handling, user authentication and protected delivery are not implemented.

## Technology

| Layer | Stack |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | Python, FastAPI, Pydantic |
| Database | SQLite, SQLAlchemy |
| File uploads | Multipart forms and local filesystem |

## Run locally

Clone the repository:

```bash
git clone https://github.com/hunainahmed777/Wusaat.git
cd Wusaat
```

### Backend

```bash
cd wusaat-backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python seed.py
uvicorn main:app --reload
```

The API listens on `http://127.0.0.1:8000`. The optional seed command adds sample listings to the local database when it is empty.

### Frontend

In another terminal, from the repository root:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. The frontend currently expects the API at `http://127.0.0.1:8000`.

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/listings` | List products; optional category parameter |
| GET | `/listings/{listing_id}` | Retrieve a listing |
| POST | `/listings` | Create a listing and upload its file |
| GET | `/categories` | List available categories |

Interactive API documentation is available at `http://127.0.0.1:8000/docs`.

## Project structure

```text
app/                 # Marketplace UI and seller form
wusaat-backend/
  main.py            # API, database model and upload handler
  seed.py            # Example catalog
  requirements.txt
package.json
```

## Development status

This is a local prototype, not a production-ready marketplace. Seller identity is preset, and uploaded files are served without purchase authorization. Before deployment, implement authentication, payment and entitlement checks, upload validation, access control, and appropriate storage and security policies.
