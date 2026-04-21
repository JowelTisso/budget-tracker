import { useState, useEffect } from 'react';
import { POTS, SETTINGS_DEFAULT } from './data.js';
import { IcPlus, IcMenu } from './icons.jsx';
import { fmt, pctOf, statusOf } from './utils.js';
import { useAuth } from './context/AuthContext.jsx';
import {
  fetchTransactions, fetchPotOverrides, fetchSettings,
  addTransaction, saveSettings, computeState, mergePotOverrides,
  fetchCustomPots, addCustomPot, removeCustomPot, fetchHiddenPots, hidePot,
} from './lib/db.js';
import Sidebar from './components/Sidebar.jsx';
import Hero from './components/Hero.jsx';
import PotCard from './components/PotCard.jsx';
import Panel from './components/Panel.jsx';
import AddModal from './components/AddModal.jsx';
import ManagePotModal from './components/ManagePotModal.jsx';
import Toasts from './components/Toasts.jsx';
import HistoryPage from './components/HistoryPage.jsx';
import SettingsPage from './components/SettingsPage.jsx';
import AuthPage from './components/AuthPage.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';

export default function App() {
  const { session, user, loading: authLoading, signOut } = useAuth();

  const [tab, setTab] = useState('dashboard');
  const [selectedPot, setSelectedPot] = useState(null);
  const [panelTab, setPanelTab] = useState('recent');
  const [state, setState] = useState({});
  const [txns, setTxns] = useState([]);
  const [pots, setPots] = useState(POTS);
  const [settings, setSettings] = useState(SETTINGS_DEFAULT);
  const [modal, setModal] = useState(false);
  const [modalDefault, setModalDefault] = useState(null);
  const [potModal, setPotModal] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [dbLoading, setDbLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!user) return;
    setDbLoading(true);
    Promise.all([fetchTransactions(), fetchPotOverrides(), fetchSettings(), fetchCustomPots(), fetchHiddenPots()])
      .then(([txnRows, overridesMap, settingsRow, customPotsData, hiddenIds]) => {
        const basePots = POTS.filter(p => !hiddenIds.has(p.id));
        const allPots = [...mergePotOverrides(basePots, overridesMap), ...customPotsData];
        setTxns(txnRows);
        setState(computeState(txnRows, allPots));
        setPots(allPots);
        setSettings({ ...SETTINGS_DEFAULT, ...settingsRow });
      })
      .finally(() => setDbLoading(false));
  }, [user]);

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  useEffect(() => {
    if (!user) return;
    const t = setTimeout(() => saveSettings(user.id, settings), 500);
    return () => clearTimeout(t);
  }, [settings, user]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === '1') setTab('dashboard');
      if (e.key === '2') setTab('history');
      if (e.key === '3') setTab('settings');
      if ((e.key === 'n' || e.key === 'a') && !modal) setModal(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  const pushToast = (t) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(cur => [...cur, { ...t, id }]);
    setTimeout(() => setToasts(cur => cur.filter(x => x.id !== id)), 3600);
  };

  const addExpense = async ({ pot, amt, desc }) => {
    const p = pots.find(x => x.id === pot);
    const before = state[pot] || 0;
    const after = before + amt;
    const beforePct = pctOf(before, p.limit);
    const afterPct = pctOf(after, p.limit);
    setModal(false);

    try {
      const newTxn = await addTransaction(user.id, { pot, amt, desc: desc || p.name });
      setTxns(ts => [...ts, newTxn]);
      setState(s => ({ ...s, [pot]: after }));
      if (afterPct >= 100) {
        pushToast({ type: 'over', title: `${p.name} is over limit`, sub: `₹${fmt(after - p.limit)} past your cap.` });
      } else if (afterPct >= settings.alertThreshold && beforePct < settings.alertThreshold) {
        pushToast({ type: 'warn', title: `${p.name} hit ${afterPct}%`, sub: `₹${fmt(p.limit - after)} left.` });
      } else {
        pushToast({ type: 'success', title: `Added ₹${fmt(amt)} to ${p.name}`, sub: `₹${fmt(p.limit - after)} remaining.` });
      }
    } catch {
      pushToast({ type: 'over', title: "Couldn't save expense", sub: 'Please try again.' });
    }
  };

  const addPot = async (pot) => {
    try {
      const newPot = await addCustomPot(user.id, pot);
      setPots(ps => [...ps, newPot]);
      setState(s => ({ ...s, [newPot.id]: 0 }));
      pushToast({ type: 'success', title: `${newPot.name} created`, sub: `₹${fmt(newPot.limit)}/mo budget` });
    } catch {
      pushToast({ type: 'over', title: "Couldn't create pot", sub: 'Please try again.' });
    }
  };

  const removePot = async (potId) => {
    const p = pots.find(x => x.id === potId);
    try {
      if (p.isCustom) {
        await removeCustomPot(potId);
      } else {
        await hidePot(user.id, potId);
      }
      setPots(ps => ps.filter(x => x.id !== potId));
      if (selectedPot === potId) setSelectedPot(null);
      pushToast({ type: 'success', title: `${p.name} removed`, sub: '' });
    } catch {
      pushToast({ type: 'over', title: "Couldn't remove pot", sub: 'Please try again.' });
    }
  };

  const openModal = (potId = null) => {
    setModalDefault(potId);
    setModal(true);
  };

  if (authLoading) return <LoadingScreen />;
  if (!session) return <AuthPage />;
  if (dbLoading) return <LoadingScreen />;

  return (
    <>
      <div className="app">
        <Sidebar
          tab={tab} setTab={setTab}
          selectedPot={selectedPot} setSelectedPot={setSelectedPot}
          state={state} settings={settings} pots={pots}
          isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)}
        />

        <main className="main">
          <div className="topbar">
            <div>
              <button className="btn ghost topbar-hamburger" onClick={() => setSidebarOpen(true)}>
                <IcMenu size={18} sw={2} />
              </button>
              <div className="crumbs">Budget tracker</div>
              <h1>
                {tab === 'dashboard' && 'Dashboard'}
                {tab === 'history' && 'History'}
                {tab === 'settings' && 'Settings'}
              </h1>
            </div>
            <div className="topbar-right">
              {tab === 'dashboard' && (
                <button className="btn primary" onClick={() => openModal()}>
                  <IcPlus size={14} sw={2} stroke="#fff" /> Add expense
                  <span className="font-mono text-xs opacity-70 ml-1">N</span>
                </button>
              )}
            </div>
          </div>

          {tab === 'dashboard' && (
            <>
              <Hero state={state} pots={pots} salary={settings.salary} />
              <div className="grid-title">
                <h2>Pots · {pots.length}</h2>
                <button className="btn text-sm" onClick={() => setPotModal(true)}>
                  <IcPlus size={13} sw={2} /> New pot
                </button>
              </div>
              <div className="pot-grid">
                {pots.map(p => (
                  <PotCard
                    key={p.id}
                    pot={p}
                    spent={state[p.id] || 0}
                    threshold={settings.alertThreshold}
                    active={selectedPot === p.id}
                    onClick={() => setSelectedPot(selectedPot === p.id ? null : p.id)}
                  />
                ))}
              </div>
            </>
          )}

          {tab === 'history' && (
            <HistoryPage
              state={state} txns={txns} pots={pots}
              salary={settings.salary}
              setSelectedPot={setSelectedPot} setTab={setTab}
            />
          )}

          {tab === 'settings' && (
            <SettingsPage
              settings={settings} setSettings={setSettings}
              salary={settings.salary} onSignOut={signOut}
            />
          )}
        </main>

        <Panel
          selectedPot={selectedPot} setSelectedPot={setSelectedPot}
          state={state} txns={txns} pots={pots}
          panelTab={panelTab} setPanelTab={setPanelTab}
          onRemovePot={removePot}
          className={selectedPot ? 'mobile-open' : ''}
        />

        <div
          className={`sidebar-backdrop${sidebarOpen ? ' open' : ''}`}
          onClick={() => setSidebarOpen(false)}
        />
      </div>

      <AddModal
        open={modal} onClose={() => setModal(false)}
        state={state} settings={settings}
        onSubmit={addExpense} defaultPot={modalDefault}
        pots={pots}
      />

      <ManagePotModal open={potModal} onClose={() => setPotModal(false)} onSubmit={addPot} />

      <Toasts toasts={toasts} />
    </>
  );
}
