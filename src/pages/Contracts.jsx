// import React, { useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { setContractFilter, addContract, updateContract } from '../store';

// const STATUS_STYLE = { aktiv: ['#dbeafe', '#1d4ed8'], yakunlangan: ['#dcfce7', '#16a34a'], bekor: ['#fef2f2', '#ef4444'] };

// function Modal({ contract, clients, properties, onClose, onSave }) {
//   const [form, setForm] = useState(contract || { number: `SH-2024-00${Date.now() % 100}`, clientId: clients[0]?.id, propertyId: properties[0]?.id, type: 'Sotish', amount: 50000, paidAmount: 0, date: new Date().toISOString().split('T')[0], endDate: '', status: 'aktiv', managerId: 3 });
//   return (
//     <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
//       <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 540, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
//           <h3 style={{ margin: 0 }}>{contract ? 'Shartnomani tahrirlash' : "Yangi shartnoma"}</h3>
//           <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>✕</button>
//         </div>
//         <div style={{ marginBottom: 16 }}>
//           <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Raqami</label>
//           <input value={form.number} onChange={e => setForm(f => ({ ...f, number: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
//         </div>
//         <div style={{ marginBottom: 16 }}>
//           <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Mijoz</label>
//           <select value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
//             {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//           </select>
//         </div>
//         <div style={{ marginBottom: 16 }}>
//           <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Mulk</label>
//           <select value={form.propertyId} onChange={e => setForm(f => ({ ...f, propertyId: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
//             {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
//           </select>
//         </div>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
//           {[['Turi', 'type', 'select', [['Sotish', 'Sotish'], ['Ijara', 'Ijara']]], ['Holati', 'status', 'select', [['aktiv', 'Aktiv'], ['yakunlangan', 'Yakunlangan'], ['bekor', 'Bekor']]]].map(([lbl, key, type, opts]) => (
//             <div key={key}>
//               <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
//               <select value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
//                 {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
//               </select>
//             </div>
//           ))}
//         </div>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
//           {[["Jami summa ($)", 'amount'], ["To'langan ($)", 'paidAmount']].map(([lbl, key]) => (
//             <div key={key}>
//               <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
//               <input type="number" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
//             </div>
//           ))}
//         </div>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
//           {[['Boshlanish sanasi', 'date'], ['Tugash sanasi', 'endDate']].map(([lbl, key]) => (
//             <div key={key}>
//               <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
//               <input type="date" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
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

// export default function Contracts() {
//   const dispatch = useDispatch();
//   const { items, filter } = useSelector(s => s.contract);
//   const clients = useSelector(s => s.client.items);
//   const properties = useSelector(s => s.property.items);
//   const [modal, setModal] = useState(false);
//   const [editing, setEditing] = useState(null);

//   const filtered = filter === 'all' ? items : items.filter(c => c.status === filter);
//   const getClient = id => clients.find(c => c.id === id);
//   const getProp = id => properties.find(p => p.id === id);

//   const handleSave = (form) => {
//     if (editing) dispatch(updateContract({ ...form, id: editing.id }));
//     else dispatch(addContract(form));
//     setModal(false); setEditing(null);
//   };

//   return (
//     <div>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
//         <div style={{ display: 'flex', gap: 8 }}>
//           {[['all', 'Barchasi'], ['aktiv', 'Aktiv'], ['yakunlangan', 'Yakunlangan'], ['bekor', "Bekor qilingan"]].map(([val, lbl]) => (
//             <button key={val} onClick={() => dispatch(setContractFilter(val))}
//               style={{ padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: filter === val ? 600 : 400, background: filter === val ? '#3b82f6' : '#fff', color: filter === val ? '#fff' : '#64748b' }}>{lbl}</button>
//           ))}
//         </div>
//         <button onClick={() => { setEditing(null); setModal(true); }} style={{ padding: '8px 18px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600 }}>+ Yangi shartnoma</button>
//       </div>

//       <div style={{ display: 'grid', gap: 14 }}>
//         {filtered.map(c => {
//           const client = getClient(c.clientId);
//           const prop = getProp(c.propertyId);
//           const progress = Math.round((c.paidAmount / c.amount) * 100);
//           const remaining = c.amount - c.paidAmount;
//           return (
//             <div key={c.id} style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
//                 <div>
//                   <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
//                     <h4 style={{ margin: 0, fontSize: 16, color: '#0f172a' }}>{c.number}</h4>
//                     <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: STATUS_STYLE[c.status][0], color: STATUS_STYLE[c.status][1] }}>{c.status}</span>
//                     <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 11, background: '#f1f5f9', color: '#64748b' }}>{c.type}</span>
//                   </div>
//                   <div style={{ display: 'flex', gap: 20, fontSize: 13, color: '#64748b' }}>
//                     <span>👤 {client?.name}</span>
//                     <span>🏠 {prop?.name}</span>
//                     <span>📅 {c.date} → {c.endDate}</span>
//                   </div>
//                 </div>
//                 <button onClick={() => { setEditing(c); setModal(true); }} style={{ padding: '8px 16px', background: '#eff6ff', border: 'none', borderRadius: 10, cursor: 'pointer', color: '#3b82f6', fontSize: 13 }}>✏️ Tahrirlash</button>
//               </div>
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 16 }}>
//                 {[["Jami summa", `$${c.amount.toLocaleString()}`, '#0f172a'], ["To'langan", `$${c.paidAmount.toLocaleString()}`, '#22c55e'], ["Qolgan qarz", `$${remaining.toLocaleString()}`, remaining > 0 ? '#ef4444' : '#22c55e']].map(([lbl, val, color]) => (
//                   <div key={lbl} style={{ textAlign: 'center', background: '#f8fafc', borderRadius: 10, padding: '12px' }}>
//                     <p style={{ margin: '0 0 4px', fontSize: 12, color: '#64748b' }}>{lbl}</p>
//                     <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color }}>{val}</p>
//                   </div>
//                 ))}
//               </div>
//               <div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 12, color: '#64748b' }}>
//                   <span>To'lov holati</span><span style={{ fontWeight: 600 }}>{progress}%</span>
//                 </div>
//                 <div style={{ height: 8, background: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
//                   <div style={{ height: '100%', width: `${progress}%`, background: progress === 100 ? '#22c55e' : progress > 50 ? '#3b82f6' : '#f59e0b', borderRadius: 4, transition: 'width 0.5s' }} />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {modal && <Modal contract={editing} clients={clients} properties={properties} onClose={() => { setModal(false); setEditing(null); }} onSave={handleSave} />}
//     </div>
//   );
// }


import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setContractFilter, addContract, updateContract } from '../store';

const STATUS_STYLE = { aktiv: ['#dbeafe', '#1d4ed8'], zavершён: ['#dcfce7', '#16a34a'], отменён: ['#fef2f2', '#ef4444'] };

function Modal({ contract, clients, properties, onClose, onSave }) {
  const [form, setForm] = useState(contract || { number: `SH-2024-00${Date.now() % 100}`, clientId: clients[0]?.id, propertyId: properties[0]?.id, type: 'Продажа', amount: 50000, paidAmount: 0, date: new Date().toISOString().split('T')[0], endDate: '', status: 'aktiv', managerId: 3 });
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 540, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <h3 style={{ margin: 0 }}>{contract ? 'Редактировать договор' : 'Новый договор'}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>✕</button>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Номер</label>
          <input value={form.number} onChange={e => setForm(f => ({ ...f, number: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Клиент</label>
          <select value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Объект</label>
          <select value={form.propertyId} onChange={e => setForm(f => ({ ...f, propertyId: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
            {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          {[['Тип', 'type', 'select', [['Продажа', 'Продажа'], ['Аренда', 'Аренда']]], ['Статус', 'status', 'select', [['aktiv', 'Активный'], ['завершён', 'Завершён'], ['отменён', 'Отменён']]]].map(([lbl, key, type, opts]) => (
            <div key={key}>
              <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
              <select value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14 }}>
                {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          {[['Общая сумма ($)', 'amount'], ['Оплачено ($)', 'paidAmount']].map(([lbl, key]) => (
            <div key={key}>
              <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
              <input type="number" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: Number(e.target.value) }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
          {[['Дата начала', 'date'], ['Дата окончания', 'endDate']].map(([lbl, key]) => (
            <div key={key}>
              <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{lbl}</label>
              <input type="date" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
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

export default function Contracts() {
  const dispatch = useDispatch();
  const { items, filter } = useSelector(s => s.contract);
  const clients = useSelector(s => s.client.items);
  const properties = useSelector(s => s.property.items);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = filter === 'all' ? items : items.filter(c => c.status === filter);
  const getClient = id => clients.find(c => c.id === id);
  const getProp = id => properties.find(p => p.id === id);

  const handleSave = (form) => {
    if (editing) dispatch(updateContract({ ...form, id: editing.id }));
    else dispatch(addContract(form));
    setModal(false); setEditing(null);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {[['all', 'Все'], ['aktiv', 'Активные'], ['завершён', 'Завершённые'], ['отменён', 'Отменённые']].map(([val, lbl]) => (
            <button key={val} onClick={() => dispatch(setContractFilter(val))}
              style={{ padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: filter === val ? 600 : 400, background: filter === val ? '#3b82f6' : '#fff', color: filter === val ? '#fff' : '#64748b' }}>{lbl}</button>
          ))}
        </div>
        <button onClick={() => { setEditing(null); setModal(true); }} style={{ padding: '8px 18px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600 }}>+ Новый договор</button>
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        {filtered.map(c => {
          const client = getClient(c.clientId);
          const prop = getProp(c.propertyId);
          const progress = Math.round((c.paidAmount / c.amount) * 100);
          const remaining = c.amount - c.paidAmount;
          return (
            <div key={c.id} style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                    <h4 style={{ margin: 0, fontSize: 16, color: '#0f172a' }}>{c.number}</h4>
                    {/* <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: STATUS_STYLE[c.status][0], color: STATUS_STYLE[c.status][1] }}>{c.status}</span> */}
                    <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 11, background: '#f1f5f9', color: '#64748b' }}>{c.type}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 20, fontSize: 13, color: '#64748b' }}>
                    <span>👤 {client?.name}</span>
                    <span>🏠 {prop?.name}</span>
                    <span>📅 {c.date} → {c.endDate}</span>
                  </div>
                </div>
                <button onClick={() => { setEditing(c); setModal(true); }} style={{ padding: '8px 16px', background: '#eff6ff', border: 'none', borderRadius: 10, cursor: 'pointer', color: '#3b82f6', fontSize: 13 }}>✏️ Редактировать</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 16 }}>
                {[['Общая сумма', `$${c.amount.toLocaleString()}`, '#0f172a'], ['Оплачено', `$${c.paidAmount.toLocaleString()}`, '#22c55e'], ['Остаток долга', `$${remaining.toLocaleString()}`, remaining > 0 ? '#ef4444' : '#22c55e']].map(([lbl, val, color]) => (
                  <div key={lbl} style={{ textAlign: 'center', background: '#f8fafc', borderRadius: 10, padding: '12px' }}>
                    <p style={{ margin: '0 0 4px', fontSize: 12, color: '#64748b' }}>{lbl}</p>
                    <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color }}>{val}</p>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 12, color: '#64748b' }}>
                  <span>Статус оплаты</span><span style={{ fontWeight: 600 }}>{progress}%</span>
                </div>
                <div style={{ height: 8, background: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${progress}%`, background: progress === 100 ? '#22c55e' : progress > 50 ? '#3b82f6' : '#f59e0b', borderRadius: 4, transition: 'width 0.5s' }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {modal && <Modal contract={editing} clients={clients} properties={properties} onClose={() => { setModal(false); setEditing(null); }} onSave={handleSave} />}
    </div>
  );
}