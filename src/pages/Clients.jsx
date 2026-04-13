// import React, { useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { setClientSearch, addClient, updateClient, deleteClient } from '../store';

// function Modal({ client, onClose, onSave }) {
//   const [form, setForm] = useState(client || { name: '', phone: '', email: '', passport: '', address: '', budget: 50000, type: 'xaridor', status: 'faol' });
//   const f = (key, val) => setForm(prev => ({ ...prev, [key]: val }));
//   return (
//     <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
//       <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 500, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
//           <h3 style={{ margin: 0 }}>{client ? 'Mijozni tahrirlash' : "Yangi mijoz qo'shish"}</h3>
//           <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>✕</button>
//         </div>
//         {[['F.I.O.', 'name', 'text'], ['Telefon', 'phone', 'text'], ['Email', 'email', 'email'], ['Pasport', 'passport', 'text'], ['Manzil', 'address', 'text'], ['Byudjet ($)', 'budget', 'number']].map(([lbl, key, type]) => (
//           <div key={key} style={{ marginBottom: 16 }}>
//             <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
//             <input type={type} value={form[key]} onChange={e => f(key, type === 'number' ? Number(e.target.value) : e.target.value)}
//               style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
//           </div>
//         ))}
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
//           {[['Turi', 'type', [['xaridor', 'Xaridor'], ['investor', 'Investor']]], ['Holati', 'status', [['faol', 'Faol'], ['nofaol', 'Nofaol']]]].map(([lbl, key, opts]) => (
//             <div key={key}>
//               <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
//               <select value={form[key]} onChange={e => f(key, e.target.value)} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
//                 {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
//               </select>
//             </div>
//           ))}
//         </div>
//         <div style={{ display: 'flex', gap: 12 }}>
//           <button onClick={onClose} style={{ flex: 1, padding: 12, border: '1px solid #e2e8f0', borderRadius: 12, background: '#fff', cursor: 'pointer' }}>Bekor qilish</button>
//           <button onClick={() => onSave(form)} style={{ flex: 1, padding: 12, border: 'none', borderRadius: 12, background: '#3b82f6', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>Saqlash</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#22c55e', '#ef4444', '#06b6d4'];

// export default function Clients() {
//   const dispatch = useDispatch();
//   const { items, search } = useSelector(s => s.client);
//   const [modal, setModal] = useState(false);
//   const [editing, setEditing] = useState(null);

//   const filtered = items.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search));

//   const handleSave = (form) => {
//     if (editing) dispatch(updateClient({ ...form, id: editing.id }));
//     else dispatch(addClient(form));
//     setModal(false); setEditing(null);
//   };

//   return (
//     <div>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
//         <div style={{ display: 'flex', gap: 16 }}>
//           <div style={{ background: '#fff', borderRadius: 12, padding: '12px 20px', border: '1px solid #f1f5f9', textAlign: 'center' }}>
//             <p style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{items.length}</p>
//             <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>Jami mijozlar</p>
//           </div>
//           <div style={{ background: '#fff', borderRadius: 12, padding: '12px 20px', border: '1px solid #f1f5f9', textAlign: 'center' }}>
//             <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#22c55e' }}>{items.filter(c => c.status === 'faol').length}</p>
//             <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>Faol</p>
//           </div>
//           <div style={{ background: '#fff', borderRadius: 12, padding: '12px 20px', border: '1px solid #f1f5f9', textAlign: 'center' }}>
//             <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#8b5cf6' }}>{items.filter(c => c.type === 'investor').length}</p>
//             <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>Investorlar</p>
//           </div>
//         </div>
//         <div style={{ display: 'flex', gap: 10 }}>
//           <input placeholder="🔍 Ism yoki telefon..." value={search} onChange={e => dispatch(setClientSearch(e.target.value))}
//             style={{ padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', width: 220 }} />
//           <button onClick={() => { setEditing(null); setModal(true); }} style={{ padding: '8px 18px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600 }}>+ Yangi mijoz</button>
//         </div>
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
//         {filtered.map((c, i) => (
//           <div key={c.id} style={{ background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #f1f5f9' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
//               <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
//                 <div style={{ width: 44, height: 44, borderRadius: 50, background: `${COLORS[i % COLORS.length]}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, color: COLORS[i % COLORS.length] }}>
//                   {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
//                 </div>
//                 <div>
//                   <p style={{ margin: 0, fontWeight: 700, fontSize: 15 }}>{c.name}</p>
//                   <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: c.type === 'investor' ? '#ede9fe' : '#dbeafe', color: c.type === 'investor' ? '#7c3aed' : '#1d4ed8' }}>{c.type}</span>
//                 </div>
//               </div>
//               <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, background: c.status === 'faol' ? '#dcfce7' : '#f1f5f9', color: c.status === 'faol' ? '#16a34a' : '#64748b' }}>{c.status}</span>
//             </div>
//             <div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
//               {[['📱', c.phone], ['📧', c.email], ['📍', c.address], ['💰', `Byudjet: $${c.budget.toLocaleString()}`]].map(([ic, val]) => (
//                 <p key={val} style={{ margin: 0, fontSize: 13, color: '#64748b', display: 'flex', gap: 8 }}><span>{ic}</span><span>{val}</span></p>
//               ))}
//             </div>
//             <div style={{ display: 'flex', gap: 8, paddingTop: 14, borderTop: '1px solid #f8fafc' }}>
//               <button onClick={() => { setEditing(c); setModal(true); }} style={{ flex: 1, padding: '8px', background: '#eff6ff', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#3b82f6', fontSize: 13 }}>✏️ Tahrirlash</button>
//               <button onClick={() => { if (window.confirm("O'chirmoqchimisiz?")) dispatch(deleteClient(c.id)); }} style={{ padding: '8px 12px', background: '#fef2f2', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#ef4444' }}>🗑️</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {modal && <Modal client={editing} onClose={() => { setModal(false); setEditing(null); }} onSave={handleSave} />}
//     </div>
//   );
// }


import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setClientSearch, addClient, updateClient, deleteClient } from '../store';

function Modal({ client, onClose, onSave }) {
  const [form, setForm] = useState(client || { name: '', phone: '', email: '', passport: '', address: '', budget: 50000, type: 'покупатель', status: 'активный' });
  const f = (key, val) => setForm(prev => ({ ...prev, [key]: val }));
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 500, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <h3 style={{ margin: 0 }}>{client ? 'Редактировать клиента' : 'Добавить нового клиента'}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>✕</button>
        </div>
        {[['Ф.И.О.', 'name', 'text'], ['Телефон', 'phone', 'text'], ['Email', 'email', 'email'], ['Паспорт', 'passport', 'text'], ['Адрес', 'address', 'text'], ['Бюджет ($)', 'budget', 'number']].map(([lbl, key, type]) => (
          <div key={key} style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
            <input type={type} value={form[key]} onChange={e => f(key, type === 'number' ? Number(e.target.value) : e.target.value)}
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
          </div>
        ))}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
          {[['Тип', 'type', [['покупатель', 'Покупатель'], ['инвестор', 'Инвестор']]], ['Статус', 'status', [['активный', 'Активный'], ['неактивный', 'Неактивный']]]].map(([lbl, key, opts]) => (
            <div key={key}>
              <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
              <select value={form[key]} onChange={e => f(key, e.target.value)} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
                {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 12, border: '1px solid #e2e8f0', borderRadius: 12, background: '#fff', cursor: 'pointer' }}>Отмена</button>
          <button onClick={() => onSave(form)} style={{ flex: 1, padding: 12, border: 'none', borderRadius: 12, background: '#3b82f6', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>Сохранить</button>
        </div>
      </div>
    </div>
  );
}

const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#22c55e', '#ef4444', '#06b6d4'];

export default function Clients() {
  const dispatch = useDispatch();
  const { items, search } = useSelector(s => s.client);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = items.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search));

  const handleSave = (form) => {
    if (editing) dispatch(updateClient({ ...form, id: editing.id }));
    else dispatch(addClient(form));
    setModal(false); setEditing(null);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: '12px 20px', border: '1px solid #f1f5f9', textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{items.length}</p>
            <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>Всего клиентов</p>
          </div>
          <div style={{ background: '#fff', borderRadius: 12, padding: '12px 20px', border: '1px solid #f1f5f9', textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#22c55e' }}>{items.filter(c => c.status === 'активный').length}</p>
            <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>Активные</p>
          </div>
          <div style={{ background: '#fff', borderRadius: 12, padding: '12px 20px', border: '1px solid #f1f5f9', textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#8b5cf6' }}>{items.filter(c => c.type === 'инвестор').length}</p>
            <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>Инвесторы</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <input placeholder="🔍 Имя или телефон..." value={search} onChange={e => dispatch(setClientSearch(e.target.value))}
            style={{ padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', width: 220 }} />
          <button onClick={() => { setEditing(null); setModal(true); }} style={{ padding: '8px 18px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600 }}>+ Новый клиент</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {filtered.map((c, i) => (
          <div key={c.id} style={{ background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 50, background: `${COLORS[i % COLORS.length]}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, color: COLORS[i % COLORS.length] }}>
                  {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 15 }}>{c.name}</p>
                  <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: c.type === 'инвестор' ? '#ede9fe' : '#dbeafe', color: c.type === 'инвестор' ? '#7c3aed' : '#1d4ed8' }}>{c.type}</span>
                </div>
              </div>
              <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, background: c.status === 'активный' ? '#dcfce7' : '#f1f5f9', color: c.status === 'активный' ? '#16a34a' : '#64748b' }}>{c.status}</span>
            </div>
            <div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
              {[['📱', c.phone], ['📧', c.email], ['📍', c.address], ['💰', `Бюджет: $${c.budget.toLocaleString()}`]].map(([ic, val]) => (
                <p key={val} style={{ margin: 0, fontSize: 13, color: '#64748b', display: 'flex', gap: 8 }}><span>{ic}</span><span>{val}</span></p>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, paddingTop: 14, borderTop: '1px solid #f8fafc' }}>
              <button onClick={() => { setEditing(c); setModal(true); }} style={{ flex: 1, padding: '8px', background: '#eff6ff', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#3b82f6', fontSize: 13 }}>✏️ Редактировать</button>
              <button onClick={() => { if (window.confirm('Вы уверены, что хотите удалить?')) dispatch(deleteClient(c.id)); }} style={{ padding: '8px 12px', background: '#fef2f2', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#ef4444' }}>🗑️</button>
            </div>
          </div>
        ))}
      </div>

      {modal && <Modal client={editing} onClose={() => { setModal(false); setEditing(null); }} onSave={handleSave} />}
    </div>
  );
}
