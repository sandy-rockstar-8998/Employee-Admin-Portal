# Employee Admin Portal

This workspace contains a React + Vite frontend and a Django backend.

## Frontend

Location: `frontend`

Run from `frontend`:

1. npm install
2. npm run dev

Open http://localhost:5173

## Backend

Location: `backend`

Run from `backend`:

1. Install Django: `pip install django`
2. python manage.py migrate
3. python manage.py runserver

Open http://localhost:8000

## Login credentials

- Admins:
  - alice@company.com / alice123
  - ben@company.com / ben123
  - clara@company.com / clara123
- Employee:
  - daniel@company.com / daniel@company.com

## Notes

- Admins can add, edit, delete, and view employees.
- Employee can view their own profile and admin edit history.
- The frontend sends requests to the backend at `http://localhost:8000/api/...`.
