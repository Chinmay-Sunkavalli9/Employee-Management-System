from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from backend.database import get_db
from backend.utils.security import oauth2_scheme

from backend.schemas.employee_schema import (
    EmployeeCreate,
    EmployeeUpdate,
    EmployeeSelfUpdate,
    EmployeeResponse
)

from services.employee_service import (
    create_employee,
    get_all_employees,
    get_employee_by_id,
    update_employee,
    update_own_profile,
    delete_employee
)

from services.auth_service import (
    get_current_user,
    get_current_employee
)


router = APIRouter(
    prefix="/employees",
    tags=["Employee Management"]
)


# Admin Authentication
def get_admin(
    credentials=Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    return get_current_user(credentials.credentials, db)


# Employee Authentication
def get_employee(
    credentials=Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    return get_current_employee(credentials.credentials, db)


# Employee - View Own Profile
@router.get("/me", response_model=EmployeeResponse)
def my_employee_profile(
    current_employee=Depends(get_employee)
):
    return current_employee


# Employee - Edit Own Profile
@router.put("/me", response_model=EmployeeResponse)
def edit_my_profile(
    employee_data: EmployeeSelfUpdate,
    db: Session = Depends(get_db),
    current_employee=Depends(get_employee)
):
    return update_own_profile(
        current_employee,
        employee_data,
        db
    )


# Admin - Add Employee
@router.post("/", response_model=EmployeeResponse)
def add_employee(
    employee_data: EmployeeCreate,
    db: Session = Depends(get_db),
    current_admin=Depends(get_admin)
):
    return create_employee(employee_data, db, current_admin)


# Admin - View All Employees
@router.get("/", response_model=list[EmployeeResponse])
def list_employees(
    db: Session = Depends(get_db),
    current_admin=Depends(get_admin)
):
    return get_all_employees(db)


# Admin - View Employee By ID
@router.get("/{eid}", response_model=EmployeeResponse)
def employee_details(
    eid: int,
    db: Session = Depends(get_db),
    current_admin=Depends(get_admin)
):
    return get_employee_by_id(eid, db)


# Admin - Update Employee
@router.put("/{eid}", response_model=EmployeeResponse)
def edit_employee(
    eid: int,
    employee_data: EmployeeUpdate,
    db: Session = Depends(get_db),
    current_admin=Depends(get_admin)
):
    return update_employee(eid, employee_data, db)


# Admin - Delete Employee
@router.delete("/{eid}")
def remove_employee(
    eid: int,
    db: Session = Depends(get_db),
    current_admin=Depends(get_admin)
):
    return delete_employee(eid, db)