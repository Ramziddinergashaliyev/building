import React from 'react';
import { useSelector } from 'react-redux';
import LoginPage from './pages/LoginPage';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import Clients from './pages/Clients';
import Contracts from './pages/Contracts';
import Payments from './pages/Payments';
import Statistics from './pages/Statistics';

export default function App() {
  const { user } = useSelector(s => s.auth);
  const [page, setPage] = React.useState('dashboard');

  if (!user) return <LoginPage />;

  const pages = { dashboard: <Dashboard setPage={setPage} />, properties: <Properties />, clients: <Clients />, contracts: <Contracts />, payments: <Payments />, statistics: <Statistics /> };

  return <Layout page={page} setPage={setPage}>{pages[page] || <Dashboard setPage={setPage} />}</Layout>;
}
