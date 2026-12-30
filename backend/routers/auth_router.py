from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from backend.database import get_db

from backend.schemas.user_schema import (
    UserCreate,
    UserLogin,
    UserResponse,
    ChangePassword
)

from backend.schemas.token_schema import Token

from backend.schemas.password_reset_schema import (
    ForgotPasswordRequest,
    VerifyOTPRequest,
    ResetPasswordRequest
)

from services.auth_service import (
    register_admin,
    login_user,
    get_current_user,
    get_authenticated_user,
    change_password
)

from backend.services.password_reset_service import (
    request_password_reset,
    verify_reset_otp,
    reset_password
)

from backend.utils.security import oauth2_scheme


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# Admin Registration - Existing Admin Only
@router.post("/register-admin", response_model=UserResponse)
def admin_register(
    user_data: UserCreate,
    credentials=Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    get_current_user(credentials.credentials, db)

    return register_admin(user_data, db)


# Role-Based Login
@router.post("/login", response_model=Token)
def user_login(
    user_data: UserLogin,
    db: Session = Depends(get_db)
):
    return login_user(user_data, db)


# Admin Profile
@router.get("/me", response_model=UserResponse)
def admin_profile(
    credentials=Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    return get_current_user(credentials.credentials, db)


# Change Password - Admin and Employee
@router.post("/change-password")
def update_password(
    password_data: ChangePassword,
    credentials=Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    current_user = get_authenticated_user(
        credentials.credentials,
        db
    )

    return change_password(
        current_user=current_user,
        current_password=password_data.current_password,
        new_password=password_data.new_password,
        db=db
    )


# Forgot Password - Send OTP
@router.post("/forgot-password")
async def forgot_password(
    request: ForgotPasswordRequest,
    db: Session = Depends(get_db)
):
    return await request_password_reset(
        request.email,
        db
    )


# Verify Reset OTP
@router.post("/verify-reset-otp")
def verify_otp(
    request: VerifyOTPRequest,
    db: Session = Depends(get_db)
):
    return verify_reset_otp(
        request.email,
        request.otp,
        db
    )


# Reset Password
@router.post("/reset-password")
def reset_user_password(
    request: ResetPasswordRequest,
    db: Session = Depends(get_db)
):
    return reset_password(
        email=request.email,
        otp=request.otp,
        new_password=request.new_password,
        db=db
    )