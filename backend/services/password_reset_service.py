import secrets
import hashlib
from datetime import datetime, timedelta

from sqlalchemy.orm import Session
from fastapi import HTTPException

from backend.models.user import User
from backend.models.password_reset import PasswordResetOTP
from backend.utils.security import get_password_hash, verify_password
from backend.services.email_service import send_reset_otp_email


# Hash OTP
def hash_otp(otp: str):
    return hashlib.sha256(otp.encode()).hexdigest()


# Forgot Password - Generate and Send OTP
async def request_password_reset(email: str, db: Session):

    response = {
        "message": "If this email is registered, an OTP will be sent."
    }

    # Find registered user
    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user:
        print("Email not found in database:", email)
        return response

    # Generate 6-digit OTP
    otp = f"{secrets.randbelow(1000000):06d}"

    # Debugging - Check email addresses
    print("Entered Email:", email)
    print("Database Email:", user.email)
    print("Sending OTP To:", email)

    # Invalidate previous OTP requests
    db.query(PasswordResetOTP).filter(
        PasswordResetOTP.user_id == user.id,
        PasswordResetOTP.is_used == False
    ).update({"is_used": True})

    # Save hashed OTP
    otp_record = PasswordResetOTP(
        user_id=user.id,
        otp_hash=hash_otp(otp),
        expires_at=datetime.utcnow() + timedelta(minutes=5),
        attempts=0,
        is_verified=False,
        is_used=False
    )

    db.add(otp_record)
    db.commit()

    try:
        # Send OTP to registered email
        await send_reset_otp_email(user.email, otp)

        print("OTP email sending completed.")

    except Exception as e:

        db.delete(otp_record)
        db.commit()

        print("Email sending failed:", str(e))

        raise HTTPException(
            status_code=500,
            detail="Unable to send OTP. Please try again later."
        )

    return response


# Verify OTP
def verify_reset_otp(email: str, otp: str, db: Session):

    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user:
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired OTP"
        )

    otp_record = db.query(PasswordResetOTP).filter(
        PasswordResetOTP.user_id == user.id,
        PasswordResetOTP.is_used == False
    ).order_by(
        PasswordResetOTP.created_at.desc()
    ).first()

    if not otp_record:
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired OTP"
        )

    if otp_record.expires_at < datetime.utcnow():
        raise HTTPException(
            status_code=400,
            detail="OTP has expired"
        )

    if otp_record.attempts >= 5:
        raise HTTPException(
            status_code=400,
            detail="Maximum OTP attempts exceeded"
        )

    if otp_record.otp_hash != hash_otp(otp):
        otp_record.attempts += 1
        db.commit()

        raise HTTPException(
            status_code=400,
            detail="Incorrect OTP"
        )

    otp_record.is_verified = True
    db.commit()

    return {
        "message": "OTP verified successfully"
    }


# Reset Password
def reset_password(
    email: str,
    otp: str,
    new_password: str,
    db: Session
):

    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user:
        raise HTTPException(
            status_code=400,
            detail="Invalid password reset request"
        )

    otp_record = db.query(PasswordResetOTP).filter(
        PasswordResetOTP.user_id == user.id,
        PasswordResetOTP.is_verified == True,
        PasswordResetOTP.is_used == False
    ).order_by(
        PasswordResetOTP.created_at.desc()
    ).first()

    if not otp_record:
        raise HTTPException(
            status_code=400,
            detail="Please verify your OTP first"
        )

    if otp_record.expires_at < datetime.utcnow():
        raise HTTPException(
            status_code=400,
            detail="OTP has expired"
        )

    if otp_record.otp_hash != hash_otp(otp):
        raise HTTPException(
            status_code=400,
            detail="Invalid OTP"
        )

    if verify_password(new_password, user.password):
        raise HTTPException(
            status_code=400,
            detail="New password must be different from current password"
        )

    user.password = get_password_hash(new_password)
    otp_record.is_used = True

    db.commit()

    return {
        "message": "Password reset successfully. Please login again."
    }