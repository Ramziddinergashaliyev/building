import { configureStore, createSlice } from '@reduxjs/toolkit';
import { USERS, PROPERTIES, CLIENTS, CONTRACTS, PAYMENTS, NOTIFICATIONS } from '../data/staticData';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, error: null },
  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload;
      const user = USERS.find(u => u.username === username && u.password === password);
      if (user) { state.user = user; state.error = null; }
      else { state.error = 'Login yoki parol noto\'g\'ri'; }
    },
    logout: (state) => { state.user = null; state.error = null; },
    clearError: (state) => { state.error = null; },
  },
});

const propertySlice = createSlice({
  name: 'property',
  initialState: { items: PROPERTIES, filter: 'all', search: '' },
  reducers: {
    setFilter: (state, action) => { state.filter = action.payload; },
    setSearch: (state, action) => { state.search = action.payload; },
    addProperty: (state, action) => { state.items.push({ ...action.payload, id: Date.now() }); },
    updateProperty: (state, action) => {
      const idx = state.items.findIndex(p => p.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteProperty: (state, action) => { state.items = state.items.filter(p => p.id !== action.payload); },
  },
});

const clientSlice = createSlice({
  name: 'client',
  initialState: { items: CLIENTS, search: '' },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload; },
    addClient: (state, action) => { state.items.push({ ...action.payload, id: Date.now(), createdAt: new Date().toISOString().split('T')[0] }); },
    updateClient: (state, action) => {
      const idx = state.items.findIndex(c => c.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteClient: (state, action) => { state.items = state.items.filter(c => c.id !== action.payload); },
  },
});

const contractSlice = createSlice({
  name: 'contract',
  initialState: { items: CONTRACTS, filter: 'all' },
  reducers: {
    setFilter: (state, action) => { state.filter = action.payload; },
    addContract: (state, action) => { state.items.push({ ...action.payload, id: Date.now() }); },
    updateContract: (state, action) => {
      const idx = state.items.findIndex(c => c.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
  },
});

const paymentSlice = createSlice({
  name: 'payment',
  initialState: { items: PAYMENTS },
  reducers: {
    addPayment: (state, action) => { state.items.push({ ...action.payload, id: Date.now() }); },
    updatePayment: (state, action) => {
      const idx = state.items.findIndex(p => p.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
  },
});

const notifSlice = createSlice({
  name: 'notif',
  initialState: { items: NOTIFICATIONS },
  reducers: {
    markRead: (state, action) => {
      const n = state.items.find(n => n.id === action.payload);
      if (n) n.read = true;
    },
    markAllRead: (state) => { state.items.forEach(n => n.read = true); },
  },
});

export const { login, logout, clearError } = authSlice.actions;
export const { setFilter: setPropFilter, setSearch: setPropSearch, addProperty, updateProperty, deleteProperty } = propertySlice.actions;
export const { setSearch: setClientSearch, addClient, updateClient, deleteClient } = clientSlice.actions;
export const { setFilter: setContractFilter, addContract, updateContract } = contractSlice.actions;
export const { addPayment, updatePayment } = paymentSlice.actions;
export const { markRead, markAllRead } = notifSlice.actions;

export default configureStore({
  reducer: {
    auth: authSlice.reducer,
    property: propertySlice.reducer,
    client: clientSlice.reducer,
    contract: contractSlice.reducer,
    payment: paymentSlice.reducer,
    notif: notifSlice.reducer,
  },
});
