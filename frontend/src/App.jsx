import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import LoginPage from './pages/LoginPage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import EmployeeDashboard from './pages/EmployeeDashboard.jsx';
import RegisterEmployeePage from './pages/RegisterEmployeePage.jsx';

const SESSION_KEY = 'employee-admin-session';

function readSession() {
  const json = localStorage.getItem(SESSION_KEY);
  return json ? JSON.parse(json) : null;
}

function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export default function App() {
  const [user, setUser] = useState(readSession());

  useEffect(() => {
    setUser(readSession());
  }, []);

  const handleLogin = (session) => {
    saveSession(session);
    setUser(session);
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
  };

  return (
    <Routes>
      <Route path="/" element={
          user ? (
            user.role === 'admin' ? (
              <Navigate to="/admin" replace />
            ) : (
              <Navigate to="/employee" replace />
            )
          ) : (
            <LoginPage onLogin={handleLogin} />
          )
        }
      />
      <Route path="/admin" element={
          user?.role === 'admin' ? (
            <AdminDashboard user={user} onLogout={handleLogout} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route path="/employee" element={
          user?.role === 'employee' ? (
            <EmployeeDashboard user={user} onLogout={handleLogout} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route path="/register" element={
          user?.role === 'admin' ? (
            <RegisterEmployeePage user={user} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
