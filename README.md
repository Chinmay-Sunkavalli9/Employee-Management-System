# Employee Management System

A full-stack Employee Management System developed using React, Python FastAPI, and MySQL. The application provides separate functionalities for administrators and employees, including secure authentication and employee profile management.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Python
- FastAPI
- SQLAlchemy
- PyMySQL
- JWT Authentication

### Database
- MySQL

## Features

### Admin
- Secure admin login.
- Admin dashboard.
- Add and manage employees.
- View employee details.
- Edit employee information.
- Register additional administrators.

### Employee
- Secure employee login.
- Employee dashboard.
- View personal profile.
- Update profile information.

### Authentication & Security
- JWT-based authentication.
- Role-based access control.
- Password hashing.
- Forgot password functionality using email OTP.
- OTP-based password reset.

## Project Structure

```text
EmployeeManagementSystem/
│
├── backend/
│   ├── models/
│   ├── routers/
│   ├── schemas/
│   ├── services/
│   ├── utils/
│   ├── config.py
│   ├── database.py
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Chinmay-Sunkavalli9/Employee-Management-System.git
cd Employee-Management-System
```

### 2. Backend Setup

Create and activate a virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

Create a `.env` file inside the `backend` folder and configure your database, JWT, and email settings.

Never upload your actual `.env` file or credentials to GitHub.

### 3. Database Setup

- Install and start MySQL.
- Create a database named `employee_management`.
- Configure database credentials in `backend/.env`.

### 4. Run Backend

From the project root directory:

```bash
python -m uvicorn main:app --app-dir backend --reload
```

Backend URL: `http://127.0.0.1:8000`

API Documentation: `http://127.0.0.1:8000/docs`

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Author

**S. Chinmay**

- GitHub: https://github.com/Chinmay-Sunkavalli9
- LinkedIn: https://www.linkedin.com/in/chinmaysunkavalli