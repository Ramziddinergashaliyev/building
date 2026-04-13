import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../store';

export default function LoginPage() {
  const dispatch = useDispatch();
  const { error } = useSelector(s => s.auth);
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(form));
  };

  const quickLogin = (role) => {
    dispatch(clearError());
    dispatch(login({ username: role, password: '123456' }));
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f1729 0%, #1a2744 50%, #0f1729 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ width: '100%', maxWidth: 420, padding: 16 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 32 }}>🏠</div>
          <h1 style={{ color: '#fff', fontSize: 28, fontWeight: 700, margin: '0 0 6px' }}>HomeCRM</h1>
          <p style={{ color: '#94a3b8', fontSize: 14, margin: 0 }}>Система управления недвижимостью</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: 32 }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ color: '#94a3b8', fontSize: 13, display: 'block', marginBottom: 8 }}>Имя пользователя</label>
              <input
                type="text" placeholder="Введите логин" value={form.username}
                onChange={e => { setForm(f => ({ ...f, username: e.target.value })); dispatch(clearError()); }}
                style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
            <div style={{ marginBottom: 8 }}>
              <label style={{ color: '#94a3b8', fontSize: 13, display: 'block', marginBottom: 8 }}>Пароль</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'} placeholder="Введите пароль" value={form.password}
                  onChange={e => { setForm(f => ({ ...f, password: e.target.value })); dispatch(clearError()); }}
                  style={{ width: '100%', padding: '12px 48px 12px 16px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' }}
                />
                <button type="button" onClick={() => setShowPass(v => !v)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: 18 }}>{showPass ? '🙈' : '👁'}</button>
              </div>
            </div>
            {error && <p style={{ color: '#f87171', fontSize: 13, margin: '8px 0 16px', padding: '10px 14px', background: 'rgba(248,113,113,0.1)', borderRadius: 10 }}>⚠️ {error}</p>}
            <button type="submit" style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', border: 'none', borderRadius: 12, color: '#fff', fontSize: 16, fontWeight: 600, cursor: 'pointer', marginTop: error ? 0 : 20 }}>
              Войти →
            </button>
          </form>

          <div style={{ marginTop: 28 }}>
            <p style={{ color: '#64748b', fontSize: 12, textAlign: 'center', marginBottom: 12 }}>Быстрый вход (для тестирования)</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              {[
                { label: '👔 Директор', role: 'direktor', color: '#7c3aed' },
                { label: '📊 Бухгалтер', role: 'bugalter', color: '#0891b2' },
                { label: '👷 Менеджер', role: 'meneger', color: '#059669' },
              ].map(btn => (
                <button key={btn.role} onClick={() => quickLogin(btn.role)}
                  style={{ padding: '10px 6px', background: `${btn.color}22`, border: `1px solid ${btn.color}44`, borderRadius: 10, color: '#cbd5e1', fontSize: 12, cursor: 'pointer', textAlign: 'center' }}>
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 24, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: 16 }}>
          <p style={{ color: '#64748b', fontSize: 12, margin: '0 0 10px', textAlign: 'center' }}>Данные для входа</p>
          <div style={{ display: 'grid', gap: 6 }}>
            {[['direktor', 'Директор (Админ)'], ['bugalter', 'Бухгалтер'], ['meneger', 'Менеджер']].map(([u, r]) => (
              <div key={u} style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: 12 }}>
                <span style={{ color: '#60a5fa' }}>{u}</span><span>{r}</span><span style={{ color: '#4ade80' }}>123456</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}