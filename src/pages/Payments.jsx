// import React, { useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { addPayment, updatePayment } from '../store';

// const STATUS_STYLE = { qabul_qilindi: ['#dcfce7', '#16a34a'], kutilmoqda: ['#fef3c7', '#d97706'], bekor: ['#fef2f2', '#ef4444'] };
// const STATUS_LABEL = { qabul_qilindi: "Qabul qilindi", kutilmoqda: "Kutilmoqda", bekor: "Bekor" };

// function Modal({ payment, contracts, clients, onClose, onSave }) {
//   const [form, setForm] = useState(payment || { contractId: contracts[0]?.id, clientId: clients[0]?.id, amount: 10000, date: new Date().toISOString().split('T')[0], type: 'Oylik', method: "Bank o'tkazma", status: 'qabul_qilindi', note: '' });
//   return (
//     <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
//       <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 500, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
//           <h3 style={{ margin: 0 }}>{payment ? "To'lovni tahrirlash" : "Yangi to'lov"}</h3>
//           <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>✕</button>
//         </div>
//         <div style={{ marginBottom: 16 }}>
//           <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Shartnoma</label>
//           <select value={form.contractId} onChange={e => setForm(f => ({ ...f, contractId: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
//             {contracts.map(c => <option key={c.id} value={c.id}>{c.number}</option>)}
//           </select>
//         </div>
//         <div style={{ marginBottom: 16 }}>
//           <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Mijoz</label>
//           <select value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
//             {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//           </select>
//         </div>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
//           <div>
//             <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Summa ($)</label>
//             <input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
//           </div>
//           <div>
//             <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Sanasi</label>
//             <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
//           </div>
//         </div>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
//           <div>
//             <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Turi</label>
//             <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
//               {['Boshlangich', 'Oylik', 'Qolgan', 'Jarima'].map(t => <option key={t}>{t}</option>)}
//             </select>
//           </div>
//           <div>
//             <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Usul</label>
//             <select value={form.method} onChange={e => setForm(f => ({ ...f, method: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
//               {["Bank o'tkazma", 'Naqd', 'Karta', 'Crypto'].map(m => <option key={m}>{m}</option>)}
//             </select>
//           </div>
//         </div>
//         <div style={{ marginBottom: 16 }}>
//           <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Holati</label>
//           <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
//             <option value="qabul_qilindi">Qabul qilindi</option><option value="kutilmoqda">Kutilmoqda</option><option value="bekor">Bekor</option>
//           </select>
//         </div>
//         <div style={{ marginBottom: 24 }}>
//           <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Izoh</label>
//           <input value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
//         </div>
//         <div style={{ display: 'flex', gap: 12 }}>
//           <button onClick={onClose} style={{ flex: 1, padding: 12, border: '1px solid #e2e8f0', borderRadius: 12, background: '#fff', cursor: 'pointer' }}>Bekor qilish</button>
//           <button onClick={() => onSave(form)} style={{ flex: 1, padding: 12, border: 'none', borderRadius: 12, background: '#3b82f6', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>Saqlash</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Payments() {
//   const dispatch = useDispatch();
//   const payments = useSelector(s => s.payment.items);
//   const contracts = useSelector(s => s.contract.items);
//   const clients = useSelector(s => s.client.items);
//   const [modal, setModal] = useState(false);
//   const [editing, setEditing] = useState(null);
//   const [filter, setFilter] = useState('all');

//   const filtered = filter === 'all' ? payments : payments.filter(p => p.status === filter);
//   const totalIn = payments.filter(p => p.status === 'qabul_qilindi').reduce((a, p) => a + p.amount, 0);
//   const pending = payments.filter(p => p.status === 'kutilmoqda').reduce((a, p) => a + p.amount, 0);

//   const getContract = id => contracts.find(c => c.id === id);
//   const getClient = id => clients.find(c => c.id === id);

//   const handleSave = (form) => {
//     if (editing) dispatch(updatePayment({ ...form, id: editing.id }));
//     else dispatch(addPayment(form));
//     setModal(false); setEditing(null);
//   };

//   return (
//     <div>
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
//         {[["💰 Jami tushum", `$${totalIn.toLocaleString()}`, '#22c55e'], ["⏳ Kutilayotgan", `$${pending.toLocaleString()}`, '#f59e0b'], ["📋 Jami to'lovlar", payments.length, '#3b82f6']].map(([lbl, val, color]) => (
//           <div key={lbl} style={{ background: '#fff', borderRadius: 14, padding: '18px 22px', border: '1px solid #f1f5f9' }}>
//             <p style={{ margin: '0 0 6px', fontSize: 13, color: '#64748b' }}>{lbl}</p>
//             <p style={{ margin: 0, fontSize: 26, fontWeight: 700, color }}>{val}</p>
//           </div>
//         ))}
//       </div>

//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
//         <div style={{ display: 'flex', gap: 8 }}>
//           {[['all', 'Barchasi'], ['qabul_qilindi', 'Qabul qilingan'], ['kutilmoqda', 'Kutilmoqda']].map(([val, lbl]) => (
//             <button key={val} onClick={() => setFilter(val)}
//               style={{ padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: filter === val ? 600 : 400, background: filter === val ? '#3b82f6' : '#fff', color: filter === val ? '#fff' : '#64748b' }}>{lbl}</button>
//           ))}
//         </div>
//         <button onClick={() => { setEditing(null); setModal(true); }} style={{ padding: '8px 18px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600 }}>+ Yangi to'lov</button>
//       </div>

//       <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #f1f5f9', overflow: 'hidden' }}>
//         <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
//           <thead><tr style={{ background: '#f8fafc' }}>
//             {['#', 'Shartnoma', 'Mijoz', 'Summa', 'Sana', 'Turi', 'Usul', 'Holati', 'Amal'].map(h => (
//               <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: 12, whiteSpace: 'nowrap' }}>{h}</th>
//             ))}
//           </tr></thead>
//           <tbody>{filtered.map((p, i) => {
//             const contract = getContract(p.contractId);
//             const client = getClient(p.clientId);
//             return (
//               <tr key={p.id} style={{ borderTop: '1px solid #f1f5f9' }}>
//                 <td style={{ padding: '12px 16px', color: '#94a3b8', fontSize: 12 }}>{i + 1}</td>
//                 <td style={{ padding: '12px 16px', fontWeight: 600, color: '#3b82f6' }}>{contract?.number}</td>
//                 <td style={{ padding: '12px 16px' }}>{client?.name}</td>
//                 <td style={{ padding: '12px 16px', fontWeight: 700, color: p.status === 'qabul_qilindi' ? '#22c55e' : '#f59e0b' }}>${p.amount.toLocaleString()}</td>
//                 <td style={{ padding: '12px 16px', color: '#64748b' }}>{p.date}</td>
//                 <td style={{ padding: '12px 16px', color: '#64748b' }}>{p.type}</td>
//                 <td style={{ padding: '12px 16px', color: '#64748b' }}>{p.method}</td>
//                 <td style={{ padding: '12px 16px' }}>
//                   <span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, background: STATUS_STYLE[p.status]?.[0] || '#f1f5f9', color: STATUS_STYLE[p.status]?.[1] || '#64748b' }}>{STATUS_LABEL[p.status] || p.status}</span>
//                 </td>
//                 <td style={{ padding: '12px 16px' }}>
//                   <button onClick={() => { setEditing(p); setModal(true); }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>✏️</button>
//                 </td>
//               </tr>
//             );
//           })}</tbody>
//         </table>
//       </div>

//       {modal && <Modal payment={editing} contracts={contracts} clients={clients} onClose={() => { setModal(false); setEditing(null); }} onSave={handleSave} />}
//     </div>
//   );
// }



import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addPayment, updatePayment } from '../store';

const STATUS_STYLE = { qabul_qilindi: ['#dcfce7', '#16a34a'], kutilmoqda: ['#fef3c7', '#d97706'], bekor: ['#fef2f2', '#ef4444'] };
const STATUS_LABEL = { qabul_qilindi: "Принято", kutilmoqda: "Ожидается", bekor: "Отменено" };

function Modal({ payment, contracts, clients, onClose, onSave }) {
  const [form, setForm] = useState(payment || { contractId: contracts[0]?.id, clientId: clients[0]?.id, amount: 10000, date: new Date().toISOString().split('T')[0], type: 'Ежемесячный', method: "Банковский перевод", status: 'qabul_qilindi', note: '' });
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 500, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <h3 style={{ margin: 0 }}>{payment ? "Редактировать платёж" : "Новый платёж"}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>✕</button>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Договор</label>
          <select value={form.contractId} onChange={e => setForm(f => ({ ...f, contractId: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
            {contracts.map(c => <option key={c.id} value={c.id}>{c.number}</option>)}
          </select>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Клиент</label>
          <select value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Сумма ($)</label>
            <input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Дата</label>
            <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Тип</label>
            <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
              {['Первоначальный', 'Ежемесячный', 'Остаток', 'Штраф'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Способ</label>
            <select value={form.method} onChange={e => setForm(f => ({ ...f, method: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
              {["Банковский перевод", 'Наличные', 'Карта', 'Крипто'].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Статус</label>
          <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
            <option value="qabul_qilindi">Принято</option>
            <option value="kutilmoqda">Ожидается</option>
            <option value="bekor">Отменено</option>
          </select>
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Примечание</label>
          <input value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 12, border: '1px solid #e2e8f0', borderRadius: 12, background: '#fff', cursor: 'pointer' }}>Отмена</button>
          <button onClick={() => onSave(form)} style={{ flex: 1, padding: 12, border: 'none', borderRadius: 12, background: '#3b82f6', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>Сохранить</button>
        </div>
      </div>
    </div>
  );
}

export default function Payments() {
  const dispatch = useDispatch();
  const payments = useSelector(s => s.payment.items);
  const contracts = useSelector(s => s.contract.items);
  const clients = useSelector(s => s.client.items);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? payments : payments.filter(p => p.status === filter);
  const totalIn = payments.filter(p => p.status === 'qabul_qilindi').reduce((a, p) => a + p.amount, 0);
  const pending = payments.filter(p => p.status === 'kutilmoqda').reduce((a, p) => a + p.amount, 0);

  const getContract = id => contracts.find(c => c.id === id);
  const getClient = id => clients.find(c => c.id === id);

  const handleSave = (form) => {
    if (editing) dispatch(updatePayment({ ...form, id: editing.id }));
    else dispatch(addPayment(form));
    setModal(false); setEditing(null);
  };

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        {[["💰 Общий доход", `$${totalIn.toLocaleString()}`, '#22c55e'], ["⏳ Ожидается", `$${pending.toLocaleString()}`, '#f59e0b'], ["📋 Всего платежей", payments.length, '#3b82f6']].map(([lbl, val, color]) => (
          <div key={lbl} style={{ background: '#fff', borderRadius: 14, padding: '18px 22px', border: '1px solid #f1f5f9' }}>
            <p style={{ margin: '0 0 6px', fontSize: 13, color: '#64748b' }}>{lbl}</p>
            <p style={{ margin: 0, fontSize: 26, fontWeight: 700, color }}>{val}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {[['all', 'Все'], ['qabul_qilindi', 'Принятые'], ['kutilmoqda', 'Ожидаемые']].map(([val, lbl]) => (
            <button key={val} onClick={() => setFilter(val)}
              style={{ padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: filter === val ? 600 : 400, background: filter === val ? '#3b82f6' : '#fff', color: filter === val ? '#fff' : '#64748b' }}>{lbl}</button>
          ))}
        </div>
        <button onClick={() => { setEditing(null); setModal(true); }} style={{ padding: '8px 18px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600 }}>+ Новый платёж</button>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #f1f5f9', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead><tr style={{ background: '#f8fafc' }}>
            {['#', 'Договор', 'Клиент', 'Сумма', 'Дата', 'Тип', 'Способ', 'Статус', 'Действие'].map(h => (
              <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: 12, whiteSpace: 'nowrap' }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>{filtered.map((p, i) => {
            const contract = getContract(p.contractId);
            const client = getClient(p.clientId);
            return (
              <tr key={p.id} style={{ borderTop: '1px solid #f1f5f9' }}>
                <td style={{ padding: '12px 16px', color: '#94a3b8', fontSize: 12 }}>{i + 1}</td>
                <td style={{ padding: '12px 16px', fontWeight: 600, color: '#3b82f6' }}>{contract?.number}</td>
                <td style={{ padding: '12px 16px' }}>{client?.name}</td>
                <td style={{ padding: '12px 16px', fontWeight: 700, color: p.status === 'qabul_qilindi' ? '#22c55e' : '#f59e0b' }}>${p.amount.toLocaleString()}</td>
                <td style={{ padding: '12px 16px', color: '#64748b' }}>{p.date}</td>
                <td style={{ padding: '12px 16px', color: '#64748b' }}>{p.type}</td>
                <td style={{ padding: '12px 16px', color: '#64748b' }}>{p.method}</td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, background: STATUS_STYLE[p.status]?.[0] || '#f1f5f9', color: STATUS_STYLE[p.status]?.[1] || '#64748b' }}>{STATUS_LABEL[p.status] || p.status}</span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <button onClick={() => { setEditing(p); setModal(true); }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>✏️</button>
                </td>
              </tr>
            );
          })}</tbody>
        </table>
      </div>

      {modal && <Modal payment={editing} contracts={contracts} clients={clients} onClose={() => { setModal(false); setEditing(null); }} onSave={handleSave} />}
    </div>
  );
}