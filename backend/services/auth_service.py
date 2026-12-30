from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException

from backend.models.user import User
from backend.schemas.user_schema import UserCreate, UserLogin

from backend.utils.security import (
    get_password_hash,
    verify_password,
    create_access_token,
    decode_access_token
)


# Employee Registration
def register_employee(user_data: UserCreate, db: Session):
    new_user = User(
        username=user_data.username,
        email=user_data.email,
        password=get_password_hash(user_data.password),
        role="employee"
    )

    db.add(new_user)

    try:
        db.commit()
        db.refresh(new_user)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Username or email already exists"
        )

    return new_user

# Create Another Admin
def register_admin(user_data: UserCreate, db: Session):

    new_admin = User(
        username=user_data.username,
        email=user_data.email,
        password=get_password_hash(user_data.password),
        role="admin"
    )

    db.add(new_admin)

    try:
        db.commit()
        db.refresh(new_admin)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Username or email already exists"
        )

    return new_admin


# Role-Based Login
def login_user(user_data: UserLogin, db: Session):

    user = db.query(User).filter(
        User.username == user_data.username
    ).first()

    if not user or not verify_password(user_data.password, user.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    if user.role != user_data.role:
        raise HTTPException(
            status_code=403,
            detail="Selected role does not match your account"
        )

    access_token = create_access_token(
        data={
            "sub": user.username,
            "role": user.role
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


# Get Any Authenticated User
def get_authenticated_user(token: str, db: Session):

    payload = decode_access_token(token)

    if payload is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    username = payload.get("sub")

    if username is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    user = db.query(User).filter(
        User.username == username
    ).first()

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return user


# Get Current Admin
def get_current_user(token: str, db: Session):

    user = get_authenticated_user(token, db)

    if user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )

    return user


# Get Current Employee
def get_current_employee(token: str, db: Session):

    user = get_authenticated_user(token, db)

    if user.role != "employee":
        raise HTTPException(
            status_code=403,
            detail="Employee access required"
        )

    if user.employee_profile is None:
        raise HTTPException(
            status_code=404,
            detail="Employee profile not linked to this account"
        )

    return user.employee_profile

# Change Password - Admin and Employee
def change_password(
    current_user: User,
    current_password: str,
    new_password: str,
    db: Session
):
    # Verify current password
    if not verify_password(current_password, current_user.password):
        raise HTTPException(
            status_code=400,
            detail="Current password is incorrect"
        )

    # Prevent same password
    if verify_password(new_password, current_user.password):
        raise HTTPException(
            status_code=400,
            detail="New password must be different from current password"
        )

    # Hash and update new password
    current_user.password = get_password_hash(new_password)

    db.commit()
    db.refresh(current_user)

    return {
        "message": "Password changed successfully. Please login again."
    }