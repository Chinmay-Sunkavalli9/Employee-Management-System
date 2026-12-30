from fastapi_mail import FastMail, MessageSchema, ConnectionConfig
from backend.config import (
    MAIL_USERNAME,
    MAIL_PASSWORD,
    MAIL_FROM,
    MAIL_PORT,
    MAIL_SERVER,
    MAIL_STARTTLS,
    MAIL_SSL_TLS
)


# Email Configuration
conf = ConnectionConfig(
    MAIL_USERNAME=MAIL_USERNAME,
    MAIL_PASSWORD=MAIL_PASSWORD,
    MAIL_FROM=MAIL_FROM,
    MAIL_PORT=MAIL_PORT,
    MAIL_SERVER=MAIL_SERVER,
    MAIL_STARTTLS=MAIL_STARTTLS,
    MAIL_SSL_TLS=MAIL_SSL_TLS,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True
)


# Send Password Reset OTP
async def send_reset_otp_email(email: str, otp: str):

    message = MessageSchema(
        subject="Employee Management System - Password Reset OTP",
        recipients=[email],
        body=f"""
Hello,

We received a request to reset your password.

Your OTP is: {otp}

This OTP is valid for 5 minutes.

Please do not share this OTP with anyone.

If you did not request this password reset, please ignore this email.

Regards,
Employee Management System
        """,
        subtype="plain"
    )

    fm = FastMail(conf)

    await fm.send_message(message)