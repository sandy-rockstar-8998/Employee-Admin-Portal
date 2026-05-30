import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createEmployee, updateEmployee } from '../api.js';

export default function RegisterEmployeePage({ user }) {
  const location = useLocation();
  const navigate = useNavigate();
  const editEmployee = location.state?.employee;

  const [name, setName] = useState(editEmployee?.name || '');
  const [email, setEmail] = useState(editEmployee?.email || '');
  const [imageData, setImageData] = useState(editEmployee?.image_data || '');
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editEmployee) {
      setName(editEmployee.name);
      setEmail(editEmployee.email);
      setImageData(editEmployee.image_data || '');
    }
  }, [editEmployee]);

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setImageData(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const doSave = async () => {
    if (!name || !email) {
      setError('Name and email are required.');
      return;
    }

    const payload = { name, email, image_data: imageData };
    setSaving(true);
    setError('');
    try {
      if (editEmployee) {
        await updateEmployee(editEmployee.id, payload, user.id);
      } else {
        await createEmployee(payload, user.id);
      }
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-shell" style={{ maxWidth: 640 }}>
      <div className="topbar">
        <div>
          <p style={{ margin: 0, color: '#6b7280' }}>Employee registration</p>
          <h1 style={{ margin: '6px 0 0' }}>{editEmployee ? 'Edit employee' : 'Add new employee'}</h1>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="secondary" onClick={() => navigate('/admin')}>
            Back to dashboard
          </button>
        </div>
      </div>

      <div className="card">
        {error && <div className="message">{error}</div>}

        <div className="field-group">
          <label className="label">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Employee name" />
        </div>

        <div className="field-group">
          <label className="label">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Employee email" />
        </div>

        <div className="field-group">
          <label className="label">Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {fileName && <small>{fileName}</small>}
          {imageData && (
            <img
              src={imageData}
              alt="Selected"
              className="employee-avatar"
              style={{ marginTop: 12, width: 120, height: 120 }}
            />
          )}
        </div>

        <button className="primary" onClick={doSave} disabled={saving}>
          {saving ? 'Saving…' : editEmployee ? 'Save changes' : 'Create employee'}
        </button>
      </div>
    </div>
  );
}
