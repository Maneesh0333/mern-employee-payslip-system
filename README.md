# 💼 Employee Payslip System

A full-stack MERN application for managing employee records and generating monthly payslips with automatic salary calculations, leave deductions, secure authentication, and downloadable PDF payslips.


# ✨ Features

## 👤 Authentication
- Secure user registration
- JWT-based login
- Protected routes
- Persistent authentication

## 👨‍💼 Employee Management
- Add new employees
- View all employee records
- Manage employee information
- Store salary structure
- Maintain joining details

## 📄 Payslip Management
- Generate monthly payslips
- Automatic salary calculation
- Leave-based salary deduction
- PF & ESI deduction calculation
- Gross and Net Salary computation
- Download payslip as PDF


# 🚀 Tech Stack

## 🎨 Frontend

- React 19
- Vite
- Tailwind CSS 4
- TanStack Query (React Query)
- React Router DOM
- Axios
- React Hot Toast
- html-to-image
- jsPDF

## ⚙️ Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- CORS
- dotenv

## 🛠️ Development Tools

- ESLint
- Nodemon

# 🔐 Environment Variables

Create a `.env` file inside the backend folder.

```bash
cd backend
touch .env
```

Add the following variables:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/employee-payslip-system

JWT_SECRET=your_jwt_secret_key

NODE_ENV=development
```


# 📂 Project Structure

```text
employee-payslip-system/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```


# 🧩 Main Modules

## 🔐 Authentication
- User Registration
- User Login
- JWT Authentication
- Protected API Routes

## 👨‍💼 Employee Management
- Create Employee
- View Employee List
- Store Salary Components
- Employee Information Management

## 📄 Payslip Generation
- Monthly Payslip Creation
- Automatic Gross Salary Calculation
- Leave Deduction Calculation
- PF & ESI Deductions
- Net Salary Generation

## 📥 PDF Export
- Download payslip as PDF
- Printable salary statement
- Employee salary summary


# 🧮 Salary Calculation

The system automatically calculates:

- Gross Salary
- Leave Deduction
- Provident Fund (PF)
- Employee State Insurance (ESI)
- Net Salary

**Formula**

```text
Gross Salary =
Basic Salary +
HRA +
DA +
Other Allowances

Leave Deduction =
(Gross Salary / 30) × Leave Days

PF =
Basic Salary × PF%

ESI =
Gross Salary × ESI%

Net Salary =
Gross Salary − Leave Deduction − PF − ESI
```


# 📸 Screenshots

## 📊Dashboard
<img width="1365" height="628" alt="Screenshot 2026-07-06 214901" src="https://github.com/user-attachments/assets/43287662-0cea-40da-8346-279d7b72cdc8" />


## 👨‍💼 Employee Management
<img width="1365" height="629" alt="Screenshot 2026-07-06 220825" src="https://github.com/user-attachments/assets/143e8e71-8e55-4729-8dba-f351f305d07d" />

## 📄 Payslip Generator
<img width="1349" height="631" alt="Screenshot 2026-07-06 220902" src="https://github.com/user-attachments/assets/9edf37d8-04dd-431f-bded-5dcc4def6e8c" />


# 🎥 Demo
https://github.com/user-attachments/assets/fb7204c8-452c-4e60-83ac-c7bfefa1f5b2

