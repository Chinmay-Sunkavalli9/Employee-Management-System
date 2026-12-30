from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException

from backend.models.employee import Employee
from backend.models.user import User
from backend.schemas.employee_schema import (
    EmployeeCreate,
    EmployeeUpdate,
    EmployeeSelfUpdate
)
from backend.utils.security import get_password_hash


# Create Employee + Login Account
def create_employee(employee_data: EmployeeCreate, db: Session, current_admin):

    new_user = User(
        username=employee_data.username,
        email=employee_data.email,
        password=get_password_hash(employee_data.password),
        role="employee"
    )

    try:
        db.add(new_user)
        db.flush()

        new_employee = Employee(
            ename=employee_data.ename,
            edept=employee_data.edept,
            esalary=employee_data.esalary,
            ephone=employee_data.ephone,
            created_by=current_admin.id,
            user_id=new_user.id
        )

        db.add(new_employee)
        db.commit()
        db.refresh(new_employee)

        return new_employee

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Username or email already exists"
        )


# Get All Employees
def get_all_employees(db: Session):
    return db.query(Employee).all()


# Get Employee By ID
def get_employee_by_id(eid: int, db: Session):
    employee = db.query(Employee).filter(
        Employee.eid == eid
    ).first()

    if employee is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return employee


# Admin - Update Employee
def update_employee(eid: int, employee_data: EmployeeUpdate, db: Session):
    employee = get_employee_by_id(eid, db)

    update_data = employee_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(employee, key, value)

    db.commit()
    db.refresh(employee)

    return employee


# Employee - Update Own Profile
def update_own_profile(
    current_employee: Employee,
    employee_data: EmployeeSelfUpdate,
    db: Session
):
    update_data = employee_data.model_dump(exclude_unset=True)

    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="No changes provided"
        )

    for key, value in update_data.items():
        if value is None:
            raise HTTPException(
                status_code=422,
                detail=f"{key} cannot be empty"
            )

        setattr(current_employee, key, value)

    db.commit()
    db.refresh(current_employee)

    return current_employee


# Delete Employee
def delete_employee(eid: int, db: Session):
    employee = get_employee_by_id(eid, db)

    db.delete(employee)
    db.commit()

    return {"message": "Employee deleted successfully"}