
from pydantic import BaseModel, ConfigDict, EmailStr, field_validator
from decimal import Decimal
import re


# Phone Number Validation
def validate_phone_number(value):
    if value is None:
        return value

    if not re.fullmatch(r"[0-9]{10}", value):
        raise ValueError("Phone number must contain exactly 10 digits")

    return value


# Create Employee + Login Account
class EmployeeCreate(BaseModel):
    ename: str
    edept: str
    esalary: Decimal
    ephone: str

    username: str
    email: EmailStr
    password: str

    @field_validator('ephone')
    @classmethod
    def check_phone(cls, value):
        return validate_phone_number(value)


# Admin - Update Employee
class EmployeeUpdate(BaseModel):
    ename: str | None = None
    edept: str | None = None
    esalary: Decimal | None = None
    ephone: str | None = None

    @field_validator('ephone')
    @classmethod
    def check_phone(cls, value):
        return validate_phone_number(value)


# Employee - Update Own Profile
class EmployeeSelfUpdate(BaseModel):
    ename: str | None = None
    ephone: str | None = None

    @field_validator('ephone')
    @classmethod
    def check_phone(cls, value):
        return validate_phone_number(value)


# Employee Response
class EmployeeResponse(BaseModel):
    eid: int
    ename: str
    edept: str
    esalary: Decimal
    ephone: str
    created_by: int
    user_id: int | None = None

    model_config = ConfigDict(from_attributes=True)
