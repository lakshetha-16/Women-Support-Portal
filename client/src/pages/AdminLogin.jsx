import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    try {
      const { token } = await api('/auth/login', 'POST', form);
      localStorage.setItem('token', token);
      navigate('/admin');
    } catch (err) { setError(err.message); }
  }
  return (
    <form onSubmit={submit}>
      <h1>Admin login</h1>
      <label>Email<input name="email" type="email" required value={form.email} onChange={change} /></label>
      <label>Password<input name="password" type="password" required value={form.password} onChange={change} /></label>
      {error && <p className="error">{error}</p>}
      <button>Log in</button>
    </form>
  );
}
