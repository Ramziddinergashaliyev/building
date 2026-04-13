// import React, { useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { setPropFilter, setPropSearch, addProperty, updateProperty, deleteProperty } from '../store';

// const STATUS_COLORS = { bosh: ['#dcfce7', '#16a34a'], band: ['#fef3c7', '#d97706'], sotilgan: ['#ede9fe', '#7c3aed'] };
// const TYPES = ['Kvartira', 'Uy', 'Ofis', 'Penthouse', 'Omborxona'];

// function Modal({ prop, onClose, onSave }) {
//   const [form, setForm] = useState(prop || { name: '', type: 'Kvartira', rooms: 3, area: 80, floor: 1, totalFloors: 9, price: 50000, status: 'bosh', address: '', image: '🏠' });
//   return (
//     <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
//       <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 520, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
//           <h3 style={{ margin: 0 }}>{prop ? 'Uyni tahrirlash' : "Yangi uy qo'shish"}</h3>
//           <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#64748b' }}>✕</button>
//         </div>
//         {[['Nomi', 'name', 'text'], ['Manzil', 'address', 'text'], ['Narxi ($)', 'price', 'number'], ['Maydon (m²)', 'area', 'number'], ['Qavat', 'floor', 'number'], ["Jami qavatlar", 'totalFloors', 'number'], ['Xonalar', 'rooms', 'number']].map(([label, key, type]) => (
//           <div key={key} style={{ marginBottom: 16 }}>
//             <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{label}</label>
//             <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: type === 'number' ? Number(e.target.value) : e.target.value }))}
//               style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
//           </div>
//         ))}
//         <div style={{ marginBottom: 16 }}>
//           <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Turi</label>
//           <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
//             style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none' }}>
//             {TYPES.map(t => <option key={t}>{t}</option>)}
//           </select>
//         </div>
//         <div style={{ marginBottom: 24 }}>
//           <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Holati</label>
//           <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
//             style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none' }}>
//             <option value="bosh">Bosh</option><option value="band">Band</option><option value="sotilgan">Sotilgan</option>
//           </select>
//         </div>
//         <div style={{ display: 'flex', gap: 12 }}>
//           <button onClick={onClose} style={{ flex: 1, padding: 12, border: '1px solid #e2e8f0', borderRadius: 12, background: '#fff', cursor: 'pointer', fontSize: 14 }}>Bekor qilish</button>
//           <button onClick={() => onSave(form)} style={{ flex: 1, padding: 12, border: 'none', borderRadius: 12, background: '#3b82f6', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>Saqlash</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Properties() {
//   const dispatch = useDispatch();
//   const { items, filter, search } = useSelector(s => s.property);
//   const [modal, setModal] = useState(null);
//   const [editing, setEditing] = useState(null);
//   const [view, setView] = useState('card');

//   const filtered = items.filter(p => {
//     const matchFilter = filter === 'all' || p.status === filter;
//     const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.address.toLowerCase().includes(search.toLowerCase());
//     return matchFilter && matchSearch;
//   });

//   const handleSave = (form) => {
//     if (editing) dispatch(updateProperty({ ...form, id: editing.id }));
//     else dispatch(addProperty(form));
//     setModal(null); setEditing(null);
//   };

//   return (
//     <div>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
//         <div style={{ display: 'flex', gap: 8 }}>
//           {[['all', 'Barchasi'], ['bosh', 'Bosh'], ['band', 'Band'], ['sotilgan', 'Sotilgan']].map(([val, lbl]) => (
//             <button key={val} onClick={() => dispatch(setPropFilter(val))}
//               style={{ padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: filter === val ? 600 : 400, background: filter === val ? '#3b82f6' : '#fff', color: filter === val ? '#fff' : '#64748b' }}>{lbl}</button>
//           ))}
//         </div>
//         <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
//           <input placeholder="🔍 Qidirish..." value={search} onChange={e => dispatch(setPropSearch(e.target.value))}
//             style={{ padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', width: 200 }} />
//           <div style={{ display: 'flex', background: '#fff', borderRadius: 10, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
//             {[['card', '⊞'], ['list', '≡']].map(([v, ic]) => (
//               <button key={v} onClick={() => setView(v)} style={{ padding: '8px 12px', border: 'none', cursor: 'pointer', background: view === v ? '#3b82f6' : 'transparent', color: view === v ? '#fff' : '#64748b', fontSize: 16 }}>{ic}</button>
//             ))}
//           </div>
//           <button onClick={() => { setEditing(null); setModal(true); }}
//             style={{ padding: '8px 18px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>+ Yangi uy</button>
//         </div>
//       </div>

//       {view === 'card' ? (
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
//           {filtered.map(p => (
//             <div key={p.id} style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid #f1f5f9', transition: 'transform 0.2s' }}>
//               <div style={{ height: 120, background: 'linear-gradient(135deg, #1e3a5f, #1d4ed8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, position: 'relative' }}>
//                 {p.image}
//                 <span style={{ position: 'absolute', top: 12, right: 12, padding: '4px 10px', borderRadius: 20, fontSize: 11, background: STATUS_COLORS[p.status][0], color: STATUS_COLORS[p.status][1], fontWeight: 600 }}>{p.status}</span>
//               </div>
//               <div style={{ padding: 20 }}>
//                 <h4 style={{ margin: '0 0 4px', fontSize: 15, color: '#0f172a' }}>{p.name}</h4>
//                 <p style={{ margin: '0 0 12px', fontSize: 12, color: '#94a3b8' }}>📍 {p.address}</p>
//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 14 }}>
//                   {[['🏠', `${p.type}`], ['📐', `${p.area}m²`], ['🏢', `${p.floor}/${p.totalFloors} qavat`]].map(([ic, val]) => (
//                     <div key={val} style={{ textAlign: 'center', background: '#f8fafc', borderRadius: 8, padding: '8px 4px' }}>
//                       <div style={{ fontSize: 14 }}>{ic}</div>
//                       <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{val}</div>
//                     </div>
//                   ))}
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                   <span style={{ fontSize: 18, fontWeight: 700, color: '#0f172a' }}>${p.price.toLocaleString()}</span>
//                   <div style={{ display: 'flex', gap: 8 }}>
//                     <button onClick={() => { setEditing(p); setModal(true); }} style={{ padding: '6px 12px', background: '#eff6ff', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#3b82f6', fontSize: 13 }}>✏️</button>
//                     <button onClick={() => { if (window.confirm("O'chirmoqchimisiz?")) dispatch(deleteProperty(p.id)); }}
//                       style={{ padding: '6px 12px', background: '#fef2f2', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#ef4444', fontSize: 13 }}>🗑️</button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #f1f5f9', overflow: 'hidden' }}>
//           <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
//             <thead><tr style={{ background: '#f8fafc' }}>
//               {['Nomi', 'Turi', 'Manzil', 'Maydon', 'Qavat', 'Narxi', 'Holati', 'Amal'].map(h => (
//                 <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: 12, whiteSpace: 'nowrap' }}>{h}</th>
//               ))}
//             </tr></thead>
//             <tbody>{filtered.map(p => (
//               <tr key={p.id} style={{ borderTop: '1px solid #f1f5f9' }}>
//                 <td style={{ padding: '12px 16px', fontWeight: 600 }}>{p.image} {p.name}</td>
//                 <td style={{ padding: '12px 16px', color: '#64748b' }}>{p.type}</td>
//                 <td style={{ padding: '12px 16px', color: '#64748b', fontSize: 12 }}>{p.address}</td>
//                 <td style={{ padding: '12px 16px' }}>{p.area} m²</td>
//                 <td style={{ padding: '12px 16px' }}>{p.floor}/{p.totalFloors}</td>
//                 <td style={{ padding: '12px 16px', fontWeight: 700 }}>${p.price.toLocaleString()}</td>
//                 <td style={{ padding: '12px 16px' }}><span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, background: STATUS_COLORS[p.status][0], color: STATUS_COLORS[p.status][1] }}>{p.status}</span></td>
//                 <td style={{ padding: '12px 16px' }}>
//                   <button onClick={() => { setEditing(p); setModal(true); }} style={{ marginRight: 8, background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>✏️</button>
//                   <button onClick={() => { if (window.confirm("O'chirmoqchimisiz?")) dispatch(deleteProperty(p.id)); }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>🗑️</button>
//                 </td>
//               </tr>
//             ))}</tbody>
//           </table>
//         </div>
//       )}

//       {modal && <Modal prop={editing} onClose={() => { setModal(null); setEditing(null); }} onSave={handleSave} />}
//     </div>
//   );
// }



import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setPropFilter, setPropSearch, addProperty, updateProperty, deleteProperty } from '../store';

const STATUS_COLORS = { bosh: ['#dcfce7', '#16a34a'], band: ['#fef3c7', '#d97706'], sotilgan: ['#ede9fe', '#7c3aed'] };
const STATUS_LABEL = { bosh: 'Свободно', band: 'Занято', sotilgan: 'Продано' };
const TYPES = ['Квартира', 'Дом', 'Офис', 'Пентхаус', 'Склад'];

function Modal({ prop, onClose, onSave }) {
  const [form, setForm] = useState(prop || { name: '', type: 'Квартира', rooms: 3, area: 80, floor: 1, totalFloors: 9, price: 50000, status: 'bosh', address: '', image: '🏠' });
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 520, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <h3 style={{ margin: 0 }}>{prop ? 'Редактировать объект' : 'Добавить новый объект'}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#64748b' }}>✕</button>
        </div>
        {[['Название', 'name', 'text'], ['Адрес', 'address', 'text'], ['Цена ($)', 'price', 'number'], ['Площадь (м²)', 'area', 'number'], ['Этаж', 'floor', 'number'], ['Всего этажей', 'totalFloors', 'number'], ['Комнаты', 'rooms', 'number']].map(([label, key, type]) => (
          <div key={key} style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>{label}</label>
            <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: type === 'number' ? Number(e.target.value) : e.target.value }))}
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
          </div>
        ))}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Тип</label>
          <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
            style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none' }}>
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Статус</label>
          <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
            style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none' }}>
            <option value="bosh">Свободно</option>
            <option value="band">Занято</option>
            <option value="sotilgan">Продано</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 12, border: '1px solid #e2e8f0', borderRadius: 12, background: '#fff', cursor: 'pointer', fontSize: 14 }}>Отмена</button>
          <button onClick={() => onSave(form)} style={{ flex: 1, padding: 12, border: 'none', borderRadius: 12, background: '#3b82f6', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>Сохранить</button>
        </div>
      </div>
    </div>
  );
}

export default function Properties() {
  const dispatch = useDispatch();
  const { items, filter, search } = useSelector(s => s.property);
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [view, setView] = useState('card');

  const filtered = items.filter(p => {
    const matchFilter = filter === 'all' || p.status === filter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.address.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const handleSave = (form) => {
    if (editing) dispatch(updateProperty({ ...form, id: editing.id }));
    else dispatch(addProperty(form));
    setModal(null); setEditing(null);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {[['all', 'Все'], ['bosh', 'Свободные'], ['band', 'Занятые'], ['sotilgan', 'Проданные']].map(([val, lbl]) => (
            <button key={val} onClick={() => dispatch(setPropFilter(val))}
              style={{ padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: filter === val ? 600 : 400, background: filter === val ? '#3b82f6' : '#fff', color: filter === val ? '#fff' : '#64748b' }}>{lbl}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <input placeholder="🔍 Поиск..." value={search} onChange={e => dispatch(setPropSearch(e.target.value))}
            style={{ padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', width: 200 }} />
          <div style={{ display: 'flex', background: '#fff', borderRadius: 10, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
            {[['card', '⊞'], ['list', '≡']].map(([v, ic]) => (
              <button key={v} onClick={() => setView(v)} style={{ padding: '8px 12px', border: 'none', cursor: 'pointer', background: view === v ? '#3b82f6' : 'transparent', color: view === v ? '#fff' : '#64748b', fontSize: 16 }}>{ic}</button>
            ))}
          </div>
          <button onClick={() => { setEditing(null); setModal(true); }}
            style={{ padding: '8px 18px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>+ Новый объект</button>
        </div>
      </div>

      {view === 'card' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {filtered.map(p => (
            <div key={p.id} style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid #f1f5f9', transition: 'transform 0.2s' }}>
              <div style={{ height: 120, background: 'linear-gradient(135deg, #1e3a5f, #1d4ed8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, position: 'relative' }}>
                {p.image}
                <span style={{ position: 'absolute', top: 12, right: 12, padding: '4px 10px', borderRadius: 20, fontSize: 11, background: STATUS_COLORS[p.status][0], color: STATUS_COLORS[p.status][1], fontWeight: 600 }}>{STATUS_LABEL[p.status] || p.status}</span>
              </div>
              <div style={{ padding: 20 }}>
                <h4 style={{ margin: '0 0 4px', fontSize: 15, color: '#0f172a' }}>{p.name}</h4>
                <p style={{ margin: '0 0 12px', fontSize: 12, color: '#94a3b8' }}>📍 {p.address}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 14 }}>
                  {[['🏠', `${p.type}`], ['📐', `${p.area}м²`], ['🏢', `${p.floor}/${p.totalFloors} эт.`]].map(([ic, val]) => (
                    <div key={val} style={{ textAlign: 'center', background: '#f8fafc', borderRadius: 8, padding: '8px 4px' }}>
                      <div style={{ fontSize: 14 }}>{ic}</div>
                      <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{val}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: '#0f172a' }}>${p.price.toLocaleString()}</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => { setEditing(p); setModal(true); }} style={{ padding: '6px 12px', background: '#eff6ff', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#3b82f6', fontSize: 13 }}>✏️</button>
                    <button onClick={() => { if (window.confirm('Вы уверены, что хотите удалить?')) dispatch(deleteProperty(p.id)); }}
                      style={{ padding: '6px 12px', background: '#fef2f2', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#ef4444', fontSize: 13 }}>🗑️</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #f1f5f9', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead><tr style={{ background: '#f8fafc' }}>
              {['Название', 'Тип', 'Адрес', 'Площадь', 'Этаж', 'Цена', 'Статус', 'Действие'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: 12, whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>{filtered.map(p => (
              <tr key={p.id} style={{ borderTop: '1px solid #f1f5f9' }}>
                <td style={{ padding: '12px 16px', fontWeight: 600 }}>{p.image} {p.name}</td>
                <td style={{ padding: '12px 16px', color: '#64748b' }}>{p.type}</td>
                <td style={{ padding: '12px 16px', color: '#64748b', fontSize: 12 }}>{p.address}</td>
                <td style={{ padding: '12px 16px' }}>{p.area} м²</td>
                <td style={{ padding: '12px 16px' }}>{p.floor}/{p.totalFloors}</td>
                <td style={{ padding: '12px 16px', fontWeight: 700 }}>${p.price.toLocaleString()}</td>
                <td style={{ padding: '12px 16px' }}><span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, background: STATUS_COLORS[p.status][0], color: STATUS_COLORS[p.status][1] }}>{STATUS_LABEL[p.status] || p.status}</span></td>
                <td style={{ padding: '12px 16px' }}>
                  <button onClick={() => { setEditing(p); setModal(true); }} style={{ marginRight: 8, background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>✏️</button>
                  <button onClick={() => { if (window.confirm('Вы уверены, что хотите удалить?')) dispatch(deleteProperty(p.id)); }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>🗑️</button>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

      {modal && <Modal prop={editing} onClose={() => { setModal(null); setEditing(null); }} onSave={handleSave} />}
    </div>
  );
}