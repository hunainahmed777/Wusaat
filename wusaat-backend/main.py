"""
Wusaat backend — stores products in a database and handles file uploads
for digital products (PDFs, zips, etc.) sellers list for sale.

Run it with:
    uvicorn main:app --reload
"""

import os
import shutil
import uuid
from enum import Enum

from fastapi import FastAPI, HTTPException, Depends, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy import create_engine, Column, Integer, String, Float
from sqlalchemy.orm import declarative_base, sessionmaker, Session
from pydantic import BaseModel

DATABASE_URL = "sqlite:///./wusaat.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


class Category(str, Enum):
    ai_tools = "AI tools"
    templates = "Templates"
    ebooks = "Ebooks"
    courses = "Courses"
    saas = "SaaS"


class Listing(Base):
    __tablename__ = "listings"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    seller = Column(String, nullable=False)
    category = Column(String, nullable=False)
    price_pkr = Column(Integer, nullable=False)
    rating = Column(Float, default=0.0)
    description = Column(String, default="")
    file_path = Column(String, nullable=True)
    file_name = Column(String, nullable=True)


Base.metadata.create_all(bind=engine)


class ListingOut(BaseModel):
    id: int
    title: str
    seller: str
    category: str
    price_pkr: int
    rating: float
    description: str
    file_name: str | None = None

    class Config:
        from_attributes = True


app = FastAPI(title="Wusaat API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def root():
    return {"status": "Wusaat API is running"}


@app.get("/listings", response_model=list[ListingOut])
def get_listings(category: str | None = None, db: Session = Depends(get_db)):
    query = db.query(Listing)
    if category and category.lower() != "all":
        query = query.filter(Listing.category == category)
    return query.all()


@app.get("/listings/{listing_id}", response_model=ListingOut)
def get_listing(listing_id: int, db: Session = Depends(get_db)):
    listing = db.query(Listing).filter(Listing.id == listing_id).first()
    if not listing:
        raise HTTPException(status_code=404, detail="Listing not found")
    return listing


@app.post("/listings", response_model=ListingOut)
def create_listing(
    title: str = Form(...),
    seller: str = Form(...),
    category: Category = Form(...),
    price_pkr: int = Form(...),
    description: str = Form(""),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    file_extension = os.path.splitext(file.filename)[1]
    safe_filename = f"{uuid.uuid4().hex}{file_extension}"
    saved_path = os.path.join(UPLOAD_DIR, safe_filename)

    with open(saved_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    new_listing = Listing(
        title=title,
        seller=seller,
        category=category.value,
        price_pkr=price_pkr,
        description=description,
        rating=0.0,
        file_path=saved_path,
        file_name=file.filename,
    )
    db.add(new_listing)
    db.commit()
    db.refresh(new_listing)
    return new_listing


@app.get("/categories")
def get_categories():
    return ["All"] + [c.value for c in Category]