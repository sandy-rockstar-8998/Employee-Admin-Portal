const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

async function fetchJson(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.detail || 'Server error');
  }
  return result;
}

export async function loginUser(email, password) {
  return fetchJson('/api/login/', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function listEmployees() {
  return fetchJson('/api/employees/');
}

export async function getEmployee(id) {
  return fetchJson(`/api/employees/${id}/`);
}

export async function createEmployee(employee, adminId) {
  return fetchJson('/api/employees/', {
    method: 'POST',
    body: JSON.stringify({ ...employee, admin_id: adminId }),
  });
}

export async function updateEmployee(id, employee, adminId) {
  return fetchJson(`/api/employees/${id}/`, {
    method: 'PUT',
    body: JSON.stringify({ ...employee, admin_id: adminId }),
  });
}

export async function deleteEmployee(id) {
  return fetchJson(`/api/employees/${id}/`, {
    method: 'DELETE',
  });
}
