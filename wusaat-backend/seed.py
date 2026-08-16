"""
Run this once to fill the database with example listings, so the site
has real data to show instead of an empty page.

Run it with:
    python seed.py
"""

from main import SessionLocal, Listing, Base, engine

Base.metadata.create_all(bind=engine)
db = SessionLocal()

# Skip if we've already seeded, so re-running this doesn't duplicate rows.
if db.query(Listing).count() == 0:
    example_listings = [
        Listing(
            title="Unfiltered CV",
            seller="Hunain Ahmed",
            category="AI tools",
            price_pkr=500,
            rating=4.8,
            description="Brutally honest resume and LinkedIn roasts, powered by AI.",
        ),
        Listing(
            title="Notion student planner",
            seller="Areeba K.",
            category="Templates",
            price_pkr=250,
            rating=4.6,
            description="A semester planner built for deadline-heavy CS coursework.",
        ),
        Listing(
            title="FYP report LaTeX kit",
            seller="Zain R.",
            category="SaaS",
            price_pkr=300,
            rating=4.9,
            description="A clean, pre-formatted LaTeX template for final year reports.",
        ),
        Listing(
            title="Stop wasting your days",
            seller="Hunain Ahmed",
            category="Ebooks",
            price_pkr=350,
            rating=4.7,
            description="A short, practical guide to beating procrastination.",
        ),
    ]
    db.add_all(example_listings)
    db.commit()
    print(f"Added {len(example_listings)} example listings to wusaat.db")
else:
    print("Database already has listings — skipped seeding.")

db.close()
