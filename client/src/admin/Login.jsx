import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiLock, FiMail } from 'react-icons/fi';
import { api, getToken, setToken } from '../api';

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (getToken()) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const r = await api('/auth/login', { method: 'POST', body: form });
      setToken(r.token);
      nav('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login">
      <motion.form className="login__card card" onSubmit={submit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <span className="login__icon"><FiLock size={22} /></span>
        <h1>Admin Dashboard</h1>
        <p className="muted">Sign in to manage your portfolio</p>
        <label className="field">
          <span>Email</span>
          <div className="input-icon">
            <FiMail />
            <input type="email" required autoComplete="username" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="admin@example.com" />
          </div>
        </label>
        <label className="field">
          <span>Password</span>
          <div className="input-icon">
            <FiLock />
            <input type="password" required autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
          </div>
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn--primary btn--block" disabled={busy}>{busy ? 'Signing in...' : 'Sign In'}</button>
        <Link to="/" className="back-link login__back"><FiArrowLeft /> Back to website</Link>
      </motion.form>
    </div>
  );
}
