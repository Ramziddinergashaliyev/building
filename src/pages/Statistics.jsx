// import React from 'react';
// import { useSelector } from 'react-redux';
// import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

// const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun'];
// const monthlyRevenue = [90000, 55000, 137000, 62000, 0, 0];
// const monthlyContracts = [2, 1, 3, 2, 0, 0];

// export default function Statistics() {
//   const properties = useSelector(s => s.property.items);
//   const clients = useSelector(s => s.client.items);
//   const contracts = useSelector(s => s.contract.items);
//   const payments = useSelector(s => s.payment.items);

//   const propByType = ['Kvartira', 'Uy', 'Ofis', 'Penthouse', 'Omborxona'].map(t => ({
//     name: t, count: properties.filter(p => p.type === t).length
//   })).filter(d => d.count > 0);

//   const propByStatus = [
//     { name: 'Bosh', value: properties.filter(p => p.status === 'bosh').length, color: '#22c55e' },
//     { name: 'Band', value: properties.filter(p => p.status === 'band').length, color: '#f59e0b' },
//     { name: 'Sotilgan', value: properties.filter(p => p.status === 'sotilgan').length, color: '#6366f1' },
//   ];

//   const paymentByMethod = ['Bank o\'tkazma', 'Naqd', 'Karta'].map(m => ({
//     name: m, total: payments.filter(p => p.method === m).reduce((a, x) => a + x.amount, 0)
//   }));

//   const data6months = MONTHS.map((month, i) => ({ month, revenue: monthlyRevenue[i], contracts: monthlyContracts[i] }));

//   const totalRevenue = payments.filter(p => p.status === 'qabul_qilindi').reduce((a, p) => a + p.amount, 0);
//   const avgDeal = contracts.length ? Math.round(contracts.reduce((a, c) => a + c.amount, 0) / contracts.length) : 0;

//   return (
//     <div>
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
//         {[
//           ['📈 Jami daromad', `$${totalRevenue.toLocaleString()}`, '#22c55e'],
//           ['📋 Jami bitimlar', contracts.length, '#3b82f6'],
//           ['👥 Jami mijozlar', clients.length, '#8b5cf6'],
//           ['💰 O\'rtacha bitim', `$${avgDeal.toLocaleString()}`, '#f59e0b'],
//         ].map(([lbl, val, color]) => (
//           <div key={lbl} style={{ background: '#fff', borderRadius: 14, padding: '18px 22px', border: '1px solid #f1f5f9' }}>
//             <p style={{ margin: '0 0 6px', fontSize: 13, color: '#64748b' }}>{lbl}</p>
//             <p style={{ margin: 0, fontSize: 24, fontWeight: 700, color }}>{val}</p>
//           </div>
//         ))}
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 20, marginBottom: 20 }}>
//         <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
//           <h4 style={{ margin: '0 0 20px', fontSize: 15 }}>📊 Oylik daromad dinamikasi</h4>
//           <ResponsiveContainer width="100%" height={240}>
//             <LineChart data={data6months}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//               <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
//               <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
//               <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Daromad']} />
//               <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 5 }} />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//         <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
//           <h4 style={{ margin: '0 0 20px', fontSize: 15 }}>🏠 Uylar holati</h4>
//           <ResponsiveContainer width="100%" height={240}>
//             <PieChart>
//               <Pie data={propByStatus} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name} (${value})`}>
//                 {propByStatus.map((e, i) => <Cell key={i} fill={e.color} />)}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
//         <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
//           <h4 style={{ margin: '0 0 20px', fontSize: 15 }}>📋 Oylik shartnomalar soni</h4>
//           <ResponsiveContainer width="100%" height={200}>
//             <BarChart data={data6months}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//               <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
//               <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} allowDecimals={false} />
//               <Tooltip formatter={v => [v, "Shartnoma"]} />
//               <Bar dataKey="contracts" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//         <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
//           <h4 style={{ margin: '0 0 20px', fontSize: 15 }}>💳 To'lov usullari bo'yicha</h4>
//           <ResponsiveContainer width="100%" height={200}>
//             <BarChart data={paymentByMethod} layout="vertical">
//               <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//               <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} />
//               <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#94a3b8' }} width={100} />
//               <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Summa']} />
//               <Bar dataKey="total" fill="#22c55e" radius={[0, 6, 6, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// }



import React from 'react';
import { useSelector } from 'react-redux';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь'];
const monthlyRevenue = [90000, 55000, 137000, 62000, 0, 0];
const monthlyContracts = [2, 1, 3, 2, 0, 0];

export default function Statistics() {
  const properties = useSelector(s => s.property.items);
  const clients = useSelector(s => s.client.items);
  const contracts = useSelector(s => s.contract.items);
  const payments = useSelector(s => s.payment.items);

  const propByType = ['Квартира', 'Дом', 'Офис', 'Пентхаус', 'Склад'].map(t => ({
    name: t, count: properties.filter(p => p.type === t).length
  })).filter(d => d.count > 0);

  const propByStatus = [
    { name: 'Свободно', value: properties.filter(p => p.status === 'bosh').length, color: '#22c55e' },
    { name: 'Занято', value: properties.filter(p => p.status === 'band').length, color: '#f59e0b' },
    { name: 'Продано', value: properties.filter(p => p.status === 'sotilgan').length, color: '#6366f1' },
  ];

  const paymentByMethod = ['Банковский перевод', 'Наличные', 'Карта'].map(m => ({
    name: m, total: payments.filter(p => p.method === m).reduce((a, x) => a + x.amount, 0)
  }));

  const data6months = MONTHS.map((month, i) => ({ month, revenue: monthlyRevenue[i], contracts: monthlyContracts[i] }));

  const totalRevenue = payments.filter(p => p.status === 'qabul_qilindi').reduce((a, p) => a + p.amount, 0);
  const avgDeal = contracts.length ? Math.round(contracts.reduce((a, c) => a + c.amount, 0) / contracts.length) : 0;

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          ['📈 Общий доход', `$${totalRevenue.toLocaleString()}`, '#22c55e'],
          ['📋 Всего сделок', contracts.length, '#3b82f6'],
          ['👥 Всего клиентов', clients.length, '#8b5cf6'],
          ['💰 Средняя сделка', `$${avgDeal.toLocaleString()}`, '#f59e0b'],
        ].map(([lbl, val, color]) => (
          <div key={lbl} style={{ background: '#fff', borderRadius: 14, padding: '18px 22px', border: '1px solid #f1f5f9' }}>
            <p style={{ margin: '0 0 6px', fontSize: 13, color: '#64748b' }}>{lbl}</p>
            <p style={{ margin: 0, fontSize: 24, fontWeight: 700, color }}>{val}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 20, marginBottom: 20 }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
          <h4 style={{ margin: '0 0 20px', fontSize: 15 }}>📊 Динамика ежемесячного дохода</h4>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data6months}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Доход']} />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
          <h4 style={{ margin: '0 0 20px', fontSize: 15 }}>🏠 Статус объектов</h4>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={propByStatus} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name} (${value})`}>
                {propByStatus.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
          <h4 style={{ margin: '0 0 20px', fontSize: 15 }}>📋 Количество договоров по месяцам</h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data6months}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} allowDecimals={false} />
              <Tooltip formatter={v => [v, 'Договор']} />
              <Bar dataKey="contracts" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9' }}>
          <h4 style={{ margin: '0 0 20px', fontSize: 15 }}>💳 По способу оплаты</h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={paymentByMethod} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#94a3b8' }} width={130} />
              <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Сумма']} />
              <Bar dataKey="total" fill="#22c55e" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}