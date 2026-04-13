// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { logout, markAllRead } from '../store';

// const NAV = [
//   { key: 'dashboard', label: 'Dashboard', icon: '📊', roles: ['admin', 'accountant', 'manager'] },
//   { key: 'properties', label: 'Uylar', icon: '🏠', roles: ['admin', 'manager'] },
//   { key: 'clients', label: 'Mijozlar', icon: '👥', roles: ['admin', 'manager'] },
//   { key: 'contracts', label: 'Shartnomalar', icon: '📋', roles: ['admin', 'accountant', 'manager'] },
//   { key: 'payments', label: "To'lovlar", icon: '💰', roles: ['admin', 'accountant'] },
//   { key: 'statistics', label: 'Statistika', icon: '📈', roles: ['admin', 'accountant'] },
// ];

// const ROLE_LABEL = { admin: 'Direktor', accountant: 'Bugalter', manager: 'Menejer' };
// const ROLE_COLOR = { admin: '#7c3aed', accountant: '#0891b2', manager: '#059669' };

// export default function Layout({ page, setPage, children }) {
//   const dispatch = useDispatch();
//   const { user } = useSelector(s => s.auth);
//   const notifications = useSelector(s => s.notif.items);
//   const unread = notifications.filter(n => !n.read).length;
//   const [showNotif, setShowNotif] = useState(false);
//   const [collapsed, setCollapsed] = useState(false);

//   const allowed = NAV.filter(n => n.roles.includes(user.role));

//   return (
//     <div style={{ display: 'flex', height: '100vh', background: '#f1f5f9', fontFamily: "'Segoe UI', sans-serif", overflow: 'hidden' }}>
//       {/* Sidebar */}
//       <div style={{ width: collapsed ? 72 : 240, background: '#0f1729', display: 'flex', flexDirection: 'column', transition: 'width 0.3s', flexShrink: 0, position: 'relative', zIndex: 10 }}>
//         <div style={{ padding: collapsed ? '20px 14px' : '20px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
//           <div style={{ width: 38, height: 38, borderRadius: 10, background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🏠</div>
//           {!collapsed && <span style={{ color: '#fff', fontSize: 18, fontWeight: 700, whiteSpace: 'nowrap' }}>HomeCRM</span>}
//           <button onClick={() => setCollapsed(v => !v)} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', fontSize: 18, flexShrink: 0 }}>{collapsed ? '▶' : '◀'}</button>
//         </div>

//         <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
//           {allowed.map(item => (
//             <button key={item.key} onClick={() => setPage(item.key)}
//               style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '11px 12px', borderRadius: 10, border: 'none', cursor: 'pointer', marginBottom: 4, justifyContent: collapsed ? 'center' : 'flex-start', background: page === item.key ? 'linear-gradient(135deg, #3b82f622, #1d4ed822)' : 'transparent', color: page === item.key ? '#60a5fa' : '#94a3b8', transition: 'all 0.2s', fontSize: 14 }}>
//               <span style={{ fontSize: 20 }}>{item.icon}</span>
//               {!collapsed && <span style={{ whiteSpace: 'nowrap', fontWeight: page === item.key ? 600 : 400 }}>{item.label}</span>}
//             </button>
//           ))}
//         </nav>

//         <div style={{ padding: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>
//             <div style={{ width: 34, height: 34, borderRadius: 50, background: ROLE_COLOR[user.role], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{user.avatar}</div>
//             {!collapsed && (
//               <div style={{ flex: 1, overflow: 'hidden' }}>
//                 <p style={{ color: '#e2e8f0', fontSize: 13, fontWeight: 600, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</p>
//                 <p style={{ color: '#64748b', fontSize: 11, margin: 0 }}>{ROLE_LABEL[user.role]}</p>
//               </div>
//             )}
//             {!collapsed && <button onClick={() => dispatch(logout())} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', fontSize: 16 }} title="Chiqish">🚪</button>}
//           </div>
//           {collapsed && <button onClick={() => dispatch(logout())} style={{ width: '100%', marginTop: 8, background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', fontSize: 20 }}>🚪</button>}
//         </div>
//       </div>

//       {/* Main */}
//       <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
//         {/* Topbar */}
//         <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
//           <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#0f172a' }}>
//             {allowed.find(n => n.key === page)?.icon} {allowed.find(n => n.key === page)?.label || 'Dashboard'}
//           </h2>
//           <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//             <div style={{ position: 'relative' }}>
//               <button onClick={() => { setShowNotif(v => !v); if (unread > 0) dispatch(markAllRead()); }}
//                 style={{ background: '#f1f5f9', border: 'none', borderRadius: 10, width: 40, height: 40, cursor: 'pointer', fontSize: 20, position: 'relative' }}>
//                 🔔
//                 {unread > 0 && <span style={{ position: 'absolute', top: 6, right: 6, width: 10, height: 10, background: '#ef4444', borderRadius: '50%', display: 'block' }} />}
//               </button>
//               {showNotif && (
//                 <div style={{ position: 'absolute', right: 0, top: 48, width: 320, background: '#fff', borderRadius: 16, boxShadow: '0 20px 60px rgba(0,0,0,0.15)', border: '1px solid #e2e8f0', zIndex: 100, overflow: 'hidden' }}>
//                   <div style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9' }}><strong style={{ fontSize: 14 }}>Bildirishnomalar</strong></div>
//                   {notifications.map(n => (
//                     <div key={n.id} style={{ padding: '12px 16px', borderBottom: '1px solid #f8fafc', background: n.read ? '#fff' : '#eff6ff' }}>
//                       <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{n.title}</p>
//                       <p style={{ margin: '2px 0 0', fontSize: 12, color: '#64748b' }}>{n.message}</p>
//                       <p style={{ margin: '4px 0 0', fontSize: 11, color: '#94a3b8' }}>{n.time}</p>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//             <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
//               <div style={{ width: 36, height: 36, borderRadius: 50, background: ROLE_COLOR[user.role], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700 }}>{user.avatar}</div>
//               <div>
//                 <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{user.name}</p>
//                 <p style={{ margin: 0, fontSize: 11, color: '#64748b' }}>{ROLE_LABEL[user.role]}</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Content */}
//         <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout, markAllRead } from '../store';

const NAV = [
  { key: 'dashboard', label: 'Дашборд', icon: '📊', roles: ['admin', 'accountant', 'manager'] },
  { key: 'properties', label: 'Объекты', icon: '🏠', roles: ['admin', 'manager'] },
  { key: 'clients', label: 'Клиенты', icon: '👥', roles: ['admin', 'manager'] },
  { key: 'contracts', label: 'Договоры', icon: '📋', roles: ['admin', 'accountant', 'manager'] },
  { key: 'payments', label: 'Платежи', icon: '💰', roles: ['admin', 'accountant'] },
  { key: 'statistics', label: 'Статистика', icon: '📈', roles: ['admin', 'accountant'] },
];

const ROLE_LABEL = { admin: 'Директор', accountant: 'Бухгалтер', manager: 'Менеджер' };
const ROLE_COLOR = { admin: '#7c3aed', accountant: '#0891b2', manager: '#059669' };

export default function Layout({ page, setPage, children }) {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const notifications = useSelector(s => s.notif.items);
  const unread = notifications.filter(n => !n.read).length;
  const [showNotif, setShowNotif] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const allowed = NAV.filter(n => n.roles.includes(user.role));

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#f1f5f9', fontFamily: "'Segoe UI', sans-serif", overflow: 'hidden' }}>
      {/* Боковая панель */}
      <div style={{ width: collapsed ? 72 : 240, background: '#0f1729', display: 'flex', flexDirection: 'column', transition: 'width 0.3s', flexShrink: 0, position: 'relative', zIndex: 10 }}>
        <div style={{ padding: collapsed ? '20px 14px' : '20px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🏠</div>
          {!collapsed && <span style={{ color: '#fff', fontSize: 18, fontWeight: 700, whiteSpace: 'nowrap' }}>HomeCRM</span>}
          <button onClick={() => setCollapsed(v => !v)} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', fontSize: 18, flexShrink: 0 }}>{collapsed ? '▶️' : '◀️'}</button>
        </div>

        <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
          {allowed.map(item => (
            <button key={item.key} onClick={() => setPage(item.key)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '11px 12px', borderRadius: 10, border: 'none', cursor: 'pointer', marginBottom: 4, justifyContent: collapsed ? 'center' : 'flex-start', background: page === item.key ? 'linear-gradient(135deg, #3b82f622, #1d4ed822)' : 'transparent', color: page === item.key ? '#60a5fa' : '#94a3b8', transition: 'all 0.2s', fontSize: 14 }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              {!collapsed && <span style={{ whiteSpace: 'nowrap', fontWeight: page === item.key ? 600 : 400 }}>{item.label}</span>}
            </button>
          ))}
        </nav>


        <div style={{ padding: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>
            {/* <div style={{ width: 34, height: 34, borderRadius: 50, background: ROLE_COLOR[user.role], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{user.avatar}</div> */}
            {/* {!collapsed && (
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <p style={{ color: '#e2e8f0', fontSize: 13, fontWeight: 600, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</p>
                <p style={{ color: '#64748b', fontSize: 11, margin: 0 }}>{ROLE_LABEL[user.role]}</p>
              </div>
            )} */}
            {!collapsed && <button onClick={() => dispatch(logout())} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#eff0f1', fontSize: 16 }} title="Выйти">Выход</button>}
          </div>
          {collapsed && <button onClick={() => dispatch(logout())} style={{ width: '100%', marginTop: 8, background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', fontSize: 20 }}>🚪</button>}
        </div>
      </div>

      {/* Основная область */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Верхняя панель */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#0f172a' }}>
            {allowed.find(n => n.key === page)?.icon} {allowed.find(n => n.key === page)?.label || 'Дашборд'}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ position: 'relative' }}>
              <button onClick={() => { setShowNotif(v => !v); if (unread > 0) dispatch(markAllRead()); }}
                style={{ background: '#f1f5f9', border: 'none', borderRadius: 10, width: 40, height: 40, cursor: 'pointer', fontSize: 20, position: 'relative' }}>
                🔔
                {unread > 0 && <span style={{ position: 'absolute', top: 6, right: 6, width: 10, height: 10, background: '#ef4444', borderRadius: '50%', display: 'block' }} />}
              </button>
              {showNotif && (
                <div style={{ position: 'absolute', right: 0, top: 48, width: 320, background: '#fff', borderRadius: 16, boxShadow: '0 20px 60px rgba(0,0,0,0.15)', border: '1px solid #e2e8f0', zIndex: 100, overflow: 'hidden' }}>
                  <div style={{ padding: '14px 16px', borderBottom: '1px solid #f1f5f9' }}><strong style={{ fontSize: 14 }}>Уведомления</strong></div>
                  {notifications.map(n => (
                    <div key={n.id} style={{ padding: '12px 16px', borderBottom: '1px solid #f8fafc', background: n.read ? '#fff' : '#eff6ff' }}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{n.title}</p>
                      <p style={{ margin: '2px 0 0', fontSize: 12, color: '#64748b' }}>{n.message}</p>
                      <p style={{ margin: '4px 0 0', fontSize: 11, color: '#94a3b8' }}>{n.time}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 50, background: ROLE_COLOR[user.role], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700 }}>{user.avatar}</div>
              <div>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{user.name}</p>
                <p style={{ margin: 0, fontSize: 11, color: '#64748b' }}>{ROLE_LABEL[user.role]}</p>

              </div>
            </div>
          </div>
        </div>

        {/* Контент */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
