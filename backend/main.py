import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routers import auth_router
from backend.database import engine, Base, SessionLocal
from backend.models.user import User
from backend.models.employee import Employee

from backend.utils.security import get_password_hash

from backend.routers import employee_router
from backend.models.password_reset import PasswordResetOTP


Base.metadata.create_all(bind=engine)


def create_default_admin():
    db = SessionLocal()

    try:
        # Check whether an Admin already exists
        existing_admin = db.query(User).filter(
            User.role == "admin"
        ).first()

        if existing_admin:
            print("Admin already exists. Skipping default Admin creation.")
            return

        username = os.getenv("ADMIN_USERNAME")
        email = os.getenv("ADMIN_EMAIL")
        password = os.getenv("ADMIN_PASSWORD")

        if not username or not email or not password:
            print("Default Admin credentials are missing in .env")
            return

        new_admin = User(
            username=username,
            email=email,
            password=get_password_hash(password),
            role="admin"
        )

        db.add(new_admin)
        db.commit()

        print("Default Admin created successfully!")

    except Exception as e:
        db.rollback()
        print("Default Admin creation failed:", e)

    finally:
        db.close()


app = FastAPI(
    title="Employee Management System",
    description="Admin Authentication and Employee Management APIs",
    version="1.0"
)


@app.on_event("startup")
def startup_event():
    create_default_admin()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(employee_router.router)


@app.get("/")
def home():
    return {
        "message": "Employee Management System API is running"
    }