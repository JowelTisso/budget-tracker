import { supabase } from './supabase.js';
import { POTS, SETTINGS_DEFAULT } from '../data.js';

function currentMonthRange() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const gte = new Date(y, m, 1).toISOString().slice(0, 10);
  const lte = new Date(y, m + 1, 0).toISOString().slice(0, 10);
  return { gte, lte };
}

function rowToTxn(row) {
  return {
    id: row.id,
    pot: row.pot_id,
    amt: row.amount,
    desc: row.description,
    day: new Date(row.txn_date + 'T00:00:00').getDate(),
    time: row.txn_time.slice(0, 5),
  };
}

export async function fetchSettings() {
  const { data, error } = await supabase
    .from('user_settings')
    .select('*')
    .single();
  if (error || !data) return SETTINGS_DEFAULT;
  return {
    currency: data.currency,
    name: data.name,
    handle: data.handle,
    salary: data.salary,
    alertThreshold: data.alert_threshold,
    hardBlock: data.hard_block,
    notifications: data.notifications,
    theme: data.theme,
  };
}

export async function saveSettings(userId, settings) {
  await supabase.from('user_settings').upsert({
    user_id: userId,
    name: settings.name,
    handle: settings.handle,
    salary: settings.salary,
    alert_threshold: settings.alertThreshold,
    hard_block: settings.hardBlock,
    notifications: settings.notifications,
    theme: settings.theme,
    currency: settings.currency,
    updated_at: new Date().toISOString(),
  });
}

export async function fetchPotOverrides() {
  const { data } = await supabase.from('pot_overrides').select('pot_id, lim');
  const map = new Map();
  if (data) data.forEach(row => map.set(row.pot_id, row.lim));
  return map;
}

export async function savePotLimit(userId, potId, lim) {
  await supabase.from('pot_overrides').upsert({ user_id: userId, pot_id: potId, lim });
}

export async function fetchTransactions() {
  const { gte, lte } = currentMonthRange();
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .gte('txn_date', gte)
    .lte('txn_date', lte)
    .order('txn_date', { ascending: false })
    .order('txn_time', { ascending: false });
  if (error || !data) return [];
  return data.map(rowToTxn);
}

export async function addTransaction(userId, { pot, amt, desc }) {
  const now = new Date();
  const txn_date = now.toISOString().slice(0, 10);
  const txn_time = now.toTimeString().slice(0, 8);
  const { data, error } = await supabase
    .from('transactions')
    .insert({ user_id: userId, pot_id: pot, amount: amt, description: desc, txn_date, txn_time })
    .select()
    .single();
  if (error) throw error;
  return rowToTxn(data);
}

export function computeState(txns) {
  const s = {};
  POTS.forEach(p => (s[p.id] = 0));
  txns.forEach(t => { s[t.pot] = (s[t.pot] || 0) + t.amt; });
  return s;
}

export function mergePotOverrides(basePots, overridesMap) {
  return basePots.map(p =>
    overridesMap.has(p.id) ? { ...p, limit: overridesMap.get(p.id) } : p
  );
}
