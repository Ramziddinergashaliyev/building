// import React from 'react';
// import { useSelector } from 'react-redux';
// import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// const monthlyData = [
//   { month: 'Yan', revenue: 90000, contracts: 2 },
//   { month: 'Fev', revenue: 55000, contracts: 1 },
//   { month: 'Mar', revenue: 137000, contracts: 3 },
//   { month: 'Apr', revenue: 62000, contracts: 2 },
//   { month: 'May', revenue: 0, contracts: 0 },
//   { month: 'Iyn', revenue: 0, contracts: 0 },
// ];

// const pieData = [
//   { name: 'Bosh', value: 3, color: '#22c55e' },
//   { name: 'Band', value: 3, color: '#f59e0b' },
//   { name: 'Sotilgan', value: 1, color: '#6366f1' },
// ];

// function KPICard({ icon, label, value, sub, color }) {
//   return (
//     <div style={{ background: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: 16 }}>
//       <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{icon}</div>
//       <div>
//         <p style={{ margin: '0 0 2px', fontSize: 13, color: '#64748b' }}>{label}</p>
//         <p style={{ margin: '0 0 2px', fontSize: 24, fontWeight: 700, color: '#0f172a' }}>{value}</p>
//         {sub && <p style={{ margin: 0, fontSize: 12, color: '#22c55e' }}>{sub}</p>}
//       </div>
//     </div>
//   );
// }

// export default function Dashboard({ setPage }) {
//   const { user } = useSelector(s => s.auth);
//   const properties = useSelector(s => s.property.items);
//   const clients = useSelector(s => s.client.items);
//   const contracts = useSelector(s => s.contract.items);
//   const payments = useSelector(s => s.payment.items);

//   const totalRevenue = payments.filter(p => p.status === 'qabul_qilindi').reduce((a, p) => a + p.amount, 0);
//   const pending = payments.filter(p => p.status === 'kutilmoqda').reduce((a, p) => a + p.amount, 0);
//   const activeContracts = contracts.filter(c => c.status === 'aktiv').length;
//   const freeProp = properties.filter(p => p.status === 'bosh').length;

//   return (
//     <div>
//       <div style={{ marginBottom: 24 }}>
//         <h3 style={{ margin: '0 0 4px', fontSize: 22, color: '#0f172a' }}>Xush kelibsiz, {user.name}! 👋</h3>
//         <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>Bugungi holat bo'yicha umumiy ko'rinish</p>
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
//         <KPICard icon="🏠" label="Jami uylar" value={properties.length} sub={`${freeProp} ta bosh`} color="#3b82f6" />
//         <KPICard icon="👥" label="Mijozlar" value={clients.length} sub={`${clients.filter(c => c.status === 'faol').length} ta faol`} color="#8b5cf6" />
//         <KPICard icon="📋" label="Shartnomalar" value={contracts.length} sub={`${activeContracts} ta aktiv`} color="#f59e0b" />
//         <KPICard icon="💰" label="Jami tushum" value={`$${totalRevenue.toLocaleString()}`} sub={`$${pending.toLocaleString()} kutilmoqda`} color="#22c55e" />
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
//         <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
//           <h4 style={{ margin: '0 0 20px', fontSize: 15, color: '#0f172a' }}>📊 Oylik daromad</h4>
//           <ResponsiveContainer width="100%" height={220}>
//             <BarChart data={monthlyData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//               <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
//               <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
//               <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Daromad']} />
//               <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//         <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
//           <h4 style={{ margin: '0 0 20px', fontSize: 15, color: '#0f172a' }}>🏠 Uylar holati</h4>
//           <ResponsiveContainer width="100%" height={220}>
//             <PieChart>
//               <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
//                 {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
//         <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
//             <h4 style={{ margin: 0, fontSize: 15 }}>🏠 Oxirgi uylar</h4>
//             <button onClick={() => setPage('properties')} style={{ background: '#eff6ff', border: 'none', color: '#3b82f6', padding: '6px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 12 }}>Barchasi →</button>
//           </div>
//           {properties.slice(0, 4).map(p => (
//             <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f8fafc' }}>
//               <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
//                 <span style={{ fontSize: 20 }}>{p.image}</span>
//                 <div>
//                   <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{p.name}</p>
//                   <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>{p.rooms > 0 ? `${p.rooms} xona` : ''} · {p.area} m²</p>
//                 </div>
//               </div>
//               <div style={{ textAlign: 'right' }}>
//                 <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#0f172a' }}>${p.price.toLocaleString()}</p>
//                 <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: p.status === 'bosh' ? '#dcfce7' : p.status === 'band' ? '#fef3c7' : '#ede9fe', color: p.status === 'bosh' ? '#16a34a' : p.status === 'band' ? '#d97706' : '#7c3aed' }}>{p.status}</span>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
//             <h4 style={{ margin: 0, fontSize: 15 }}>📋 Faol shartnomalar</h4>
//             <button onClick={() => setPage('contracts')} style={{ background: '#eff6ff', border: 'none', color: '#3b82f6', padding: '6px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 12 }}>Barchasi →</button>
//           </div>
//           {contracts.map(c => {
//             const progress = Math.round((c.paidAmount / c.amount) * 100);
//             return (
//               <div key={c.id} style={{ marginBottom: 16 }}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
//                   <span style={{ fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{c.number}</span>
//                   <span style={{ fontSize: 12, color: '#64748b' }}>{progress}%</span>
//                 </div>
//                 <div style={{ height: 6, background: '#f1f5f9', borderRadius: 4 }}>
//                   <div style={{ height: '100%', width: `${progress}%`, background: progress === 100 ? '#22c55e' : '#3b82f6', borderRadius: 4, transition: 'width 0.5s' }} />
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
//                   <span style={{ fontSize: 11, color: '#94a3b8' }}>${c.paidAmount.toLocaleString()} to'landi</span>
//                   <span style={{ fontSize: 11, color: '#94a3b8' }}>${c.amount.toLocaleString()} jami</span>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }



import React from 'react';
import { useSelector } from 'react-redux';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const monthlyData = [
  { month: 'Янв', revenue: 90000, contracts: 2 },
  { month: 'Фев', revenue: 55000, contracts: 1 },
  { month: 'Мар', revenue: 137000, contracts: 3 },
  { month: 'Апр', revenue: 62000, contracts: 2 },
  { month: 'Май', revenue: 0, contracts: 0 },
  { month: 'Июн', revenue: 0, contracts: 0 },
];

const pieData = [
  { name: 'Свободно', value: 3, color: '#22c55e' },
  { name: 'Занято', value: 3, color: '#f59e0b' },
  { name: 'Продано', value: 1, color: '#6366f1' },
];

function KPICard({ icon, label, value, sub, color }) {
  return (
    <div style={{ background: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{icon}</div>
      <div>
        <p style={{ margin: '0 0 2px', fontSize: 13, color: '#64748b' }}>{label}</p>
        <p style={{ margin: '0 0 2px', fontSize: 24, fontWeight: 700, color: '#0f172a' }}>{value}</p>
        {sub && <p style={{ margin: 0, fontSize: 12, color: '#22c55e' }}>{sub}</p>}
      </div>
    </div>
  );
}

export default function Dashboard({ setPage }) {
  const { user } = useSelector(s => s.auth);
  const properties = useSelector(s => s.property.items);
  const clients = useSelector(s => s.client.items);
  const contracts = useSelector(s => s.contract.items);
  const payments = useSelector(s => s.payment.items);

  const totalRevenue = payments.filter(p => p.status === 'qabul_qilindi').reduce((a, p) => a + p.amount, 0);
  const pending = payments.filter(p => p.status === 'kutilmoqda').reduce((a, p) => a + p.amount, 0);
  const activeContracts = contracts.filter(c => c.status === 'aktiv').length;
  const freeProp = properties.filter(p => p.status === 'bosh').length;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ margin: '0 0 4px', fontSize: 22, color: '#0f172a' }}>Добро пожаловать, {user.name}! 👋</h3>
        <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>Общий обзор на сегодняшний день</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
        <KPICard icon="🏠" label="Всего объектов" value={properties.length} sub={`${freeProp} свободно`} color="#3b82f6" />
        <KPICard icon="👥" label="Клиенты" value={clients.length} sub={`${clients.filter(c => c.status === 'faol').length} активных`} color="#8b5cf6" />
        <KPICard icon="📋" label="Договоры" value={contracts.length} sub={`${activeContracts} активных`} color="#f59e0b" />
        <KPICard icon="💰" label="Общая выручка" value={`$${totalRevenue.toLocaleString()}`} sub={`$${pending.toLocaleString()} ожидается`} color="#22c55e" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
          <h4 style={{ margin: '0 0 20px', fontSize: 15, color: '#0f172a' }}>📊 Ежемесячный доход</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Доход']} />
              <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
          <h4 style={{ margin: '0 0 20px', fontSize: 15, color: '#0f172a' }}>🏠 Статус объектов</h4>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h4 style={{ margin: 0, fontSize: 15 }}>🏠 Последние объекты</h4>
            <button onClick={() => setPage('properties')} style={{ background: '#eff6ff', border: 'none', color: '#3b82f6', padding: '6px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 12 }}>Все →</button>
          </div>
          {properties.slice(0, 4).map(p => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f8fafc' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 20 }}>{p.image}</span>
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{p.name}</p>
                  <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>{p.rooms > 0 ? `${p.rooms} комн.` : ''} · {p.area} м²</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#0f172a' }}>${p.price.toLocaleString()}</p>
                <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: p.status === 'bosh' ? '#dcfce7' : p.status === 'band' ? '#fef3c7' : '#ede9fe', color: p.status === 'bosh' ? '#16a34a' : p.status === 'band' ? '#d97706' : '#7c3aed' }}>{p.status}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h4 style={{ margin: 0, fontSize: 15 }}>📋 Активные договоры</h4>
            <button onClick={() => setPage('contracts')} style={{ background: '#eff6ff', border: 'none', color: '#3b82f6', padding: '6px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 12 }}>Все →</button>
          </div>
          {contracts.map(c => {
            const progress = Math.round((c.paidAmount / c.amount) * 100);
            return (
              <div key={c.id} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{c.number}</span>
                  <span style={{ fontSize: 12, color: '#64748b' }}>{progress}%</span>
                </div>
                <div style={{ height: 6, background: '#f1f5f9', borderRadius: 4 }}>
                  <div style={{ height: '100%', width: `${progress}%`, background: progress === 100 ? '#22c55e' : '#3b82f6', borderRadius: 4, transition: 'width 0.5s' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>${c.paidAmount.toLocaleString()} оплачено</span>
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>${c.amount.toLocaleString()} всего</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}