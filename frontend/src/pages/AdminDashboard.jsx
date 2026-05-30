import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listEmployees, deleteEmployee, getEmployee } from '../api.js';

export default function AdminDashboard({ user, onLogout }) {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await listEmployees();
      setEmployees(data.employees || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await deleteEmployee(id);
      setActionMessage('Employee removed successfully.');
      loadEmployees();
      if (selected?.id === id) {
        setSelected(null);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleView = async (id) => {
    setError('');
    try {
      const data = await getEmployee(id);
      setSelected(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <div>
          <p style={{ color: '#6b7280', margin: 0 }}>Admin Dashboard</p>
          <h1 style={{ margin: 4 }}>Hello, {user.name}</h1>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="secondary" onClick={() => navigate('/register')}>
            Add Employee
          </button>
          <button className="secondary" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="card" style={{ marginBottom: 24 }}>
        <h2>Team members</h2>
        <p style={{ color: '#6b7280' }}>
          Manage employees from here. Click view to inspect the latest admin edit history.
        </p>
        {actionMessage && <div className="message">{actionMessage}</div>}
        {error && <div className="message">{error}</div>}

        {loading ? (
          <p>Loading employees…</p>
        ) : (
          <div className="grid-list">
            {employees.length === 0 ? (
              <p style={{ color: '#6b7280' }}>No employees available yet.</p>
            ) : (
              employees.map((employee) => (
                <div key={employee.id} className="employee-row">
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <img
                      className="employee-avatar"
                      src={employee.image_data || 'https://via.placeholder.com/64'}
                      alt={employee.name}
                    />
                    <div>
                      <strong>{employee.name}</strong>
                      <p style={{ margin: '6px 0 0', color: '#6b7280' }}>{employee.email}</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button className="secondary" onClick={() => navigate('/register', { state: { employee } })}>
                      Edit
                    </button>
                    <button className="secondary" onClick={() => handleView(employee.id)}>
                      View
                    </button>
                    <button className="danger" onClick={() => handleDelete(employee.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {selected && (
        <div className="card">
          <h3>Employee Details</h3>
          <div className="detail-row">
            <span>Name</span>
            <strong>{selected.name}</strong>
          </div>
          <div className="detail-row">
            <span>Email</span>
            <strong>{selected.email}</strong>
          </div>
          <div className="detail-row">
            <span>Image</span>
            <img
              src={selected.image_data || 'https://via.placeholder.com/160'}
              alt={selected.name}
              className="employee-avatar"
              style={{ width: 120, height: 120 }}
            />
          </div>
          <div style={{ marginTop: 18 }}>
            <h4>Latest admin edit</h4>
            {selected.edit_history?.length ? (
              <div>
                <div className="detail-row">
                  <span>Admin</span>
                  <strong>{selected.edit_history[0].admin_name}</strong>
                </div>
                <div className="detail-row">
                  <span>Email</span>
                  <strong>{selected.edit_history[0].admin_email}</strong>
                </div>
                <div className="detail-row">
                  <span>Updated at</span>
                  <strong>{new Date(selected.edit_history[0].edited_at).toLocaleString()}</strong>
                </div>
              </div>
            ) : (
              <p style={{ color: '#6b7280' }}>No admin edit history yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
