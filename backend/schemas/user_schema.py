from pydantic import BaseModel, EmailStr, ConfigDict, Field, model_validator
from typing import Literal


# Employee Registration
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


# Admin Registration
class AdminCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


# Login
class UserLogin(BaseModel):
    username: str
    password: str
    role: Literal["admin", "employee"]


# User Response
class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr
    role: str

    model_config = ConfigDict(from_attributes=True)


# Change Password
class ChangePassword(BaseModel):
    current_password: str
    new_password: str = Field(min_length=8)
    confirm_password: str

    @model_validator(mode="after")
    def validate_passwords(self):
        if self.new_password != self.confirm_password:
            raise ValueError("New password and confirm password do not match")

        return self