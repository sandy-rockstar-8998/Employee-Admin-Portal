import { useEffect, useState } from 'react';
import { getEmployee } from '../api.js';

export default function EmployeeDashboard({ user, onLogout }) {
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmployee();
  }, []);

  const loadEmployee = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getEmployee(user.id);
      setEmployee(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <div>
          <p style={{ color: '#6b7280', margin: 0 }}>Employee workspace</p>
          <h1 style={{ margin: 4 }}>Hello, {user.name}</h1>
        </div>
        <button className="secondary" onClick={onLogout}>
          Logout
        </button>
      </header>

      <div className="card">
        <h2>My profile</h2>
        {loading ? (
          <p>Loading your details…</p>
        ) : error ? (
          <div className="message">{error}</div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
              <img
                src={employee?.image_data || 'https://via.placeholder.com/120'}
                alt={employee?.name}
                className="employee-avatar"
                style={{ width: 140, height: 140 }}
              />
              <div>
                <p style={{ margin: 0, color: '#6b7280' }}>Name</p>
                <h3 style={{ margin: '6px 0 16px' }}>{employee?.name}</h3>
                <p style={{ margin: 0, color: '#6b7280' }}>Email</p>
                <p style={{ marginTop: 6 }}>{employee?.email}</p>
              </div>
            </div>
            <div style={{ marginTop: 32 }}>
              <h3>Admin edit history</h3>
              {employee?.edit_history?.length ? (
                <div className="grid-list">
                  {employee.edit_history.map((history) => (
                    <div key={history.id} className="card" style={{ padding: 16 }}>
                      <div className="detail-row">
                        <span>Admin</span>
                        <strong>{history.admin_name}</strong>
                      </div>
                      <div className="detail-row">
                        <span>Email</span>
                        <strong>{history.admin_email}</strong>
                      </div>
                      <div className="detail-row">
                        <span>Edited at</span>
                        <strong>{new Date(history.edited_at).toLocaleString()}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: '#6b7280' }}>No admin edits have been recorded yet.</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
