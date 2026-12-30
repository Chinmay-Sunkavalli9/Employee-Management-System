from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey
from backend.database import Base
from datetime import datetime


class PasswordResetOTP(Base):
    __tablename__ = "password_reset_otps"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    otp_hash = Column(String(255), nullable=False)

    expires_at = Column(DateTime, nullable=False)

    attempts = Column(Integer, default=0, nullable=False)

    is_verified = Column(Boolean, default=False, nullable=False)

    is_used = Column(Boolean, default=False, nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow)