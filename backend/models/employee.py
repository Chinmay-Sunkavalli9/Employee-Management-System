from sqlalchemy import Column, Integer, String, ForeignKey, Numeric
from sqlalchemy.orm import relationship
from backend.database import Base


class Employee(Base):
    __tablename__ = "employees"

    eid = Column(Integer, primary_key=True, index=True)
    ename = Column(String(50), nullable=False)
    edept = Column(String(50), nullable=False)
    esalary = Column(Numeric(10, 2), nullable=False)
    ephone = Column(String(15), nullable=False)

    # Admin who created the employee
    created_by = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    # Employee login account
    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        unique=True,
        nullable=True
    )

    # Admin relationship
    creator = relationship(
        "User",
        back_populates="employees",
        foreign_keys=[created_by]
    )

    # Employee account relationship
    user = relationship(
        "User",
        back_populates="employee_profile",
        foreign_keys=[user_id]
    )