from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from backend.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    password = Column(String(255), nullable=False)
    role = Column(String(20), default="employee", nullable=False)

    # Employees created by this Admin
    employees = relationship(
        "Employee",
        back_populates="creator",
        foreign_keys="Employee.created_by"
    )

    # Employee's own profile
    employee_profile = relationship(
        "Employee",
        back_populates="user",
        foreign_keys="Employee.user_id",
        uselist=False
    )