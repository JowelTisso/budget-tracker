import { useState, useEffect, useMemo } from 'react';
import { POTS, potById, SEED_TXNS, SETTINGS_DEFAULT } from './data.js';
import { IcPlus } from './icons.jsx';
import { fmt, pctOf, statusOf } from './utils.js';
import Sidebar from './components/Sidebar.jsx';
import Hero from './components/Hero.jsx';
import PotCard from './components/PotCard.jsx';
import Panel from './components/Panel.jsx';
import AddModal from './components/AddModal.jsx';
import Toasts from './components/Toasts.jsx';
import HistoryPage from './components/HistoryPage.jsx';
import SettingsPage from './components/SettingsPage.jsx';

export default function App() {
  const seedState = useMemo(() => {
    const s = {};
    POTS.forEach(p => (s[p.id] = 0));
    SEED_TXNS.forEach(t => { s[t.pot] = (s[t.pot] || 0) + t.amt; });
    return s;
  }, []);

  const [tab, setTab] = useState('dashboard');
  const [selectedPot, setSelectedPot] = useState(null);
  const [panelTab, setPanelTab] = useState('recent');
  const [state, setState] = useState(seedState);
  const [txns, setTxns] = useState(SEED_TXNS);
  const [settings, setSettings] = useState(SETTINGS_DEFAULT);
  const [modal, setModal] = useState(false);
  const [modalDefault, setModalDefault] = useState(null);
  const [toasts, setToasts] = useState([]);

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

  const addExpense = ({ pot, amt, desc }) => {
    const p = potById[pot];
    const before = state[pot] || 0;
    const after = before + amt;
    const beforePct = pctOf(before, p.limit);
    const afterPct = pctOf(after, p.limit);
    const newTxn = {
      id: 'tx' + Date.now(), pot, amt,
      desc: desc || p.name,
      day: 20, time: new Date().toTimeString().slice(0, 5),
    };
    setState(s => ({ ...s, [pot]: after }));
    setTxns(ts => [...ts, newTxn]);
    setModal(false);
    if (afterPct >= 100) {
      pushToast({ type: 'over', title: `${p.name} is over limit`, sub: `₹${fmt(after - p.limit)} past your cap.` });
    } else if (afterPct >= settings.alertThreshold && beforePct < settings.alertThreshold) {
      pushToast({ type: 'warn', title: `${p.name} hit ${afterPct}%`, sub: `₹${fmt(p.limit - after)} left.` });
    } else {
      pushToast({ type: 'success', title: `Added ₹${fmt(amt)} to ${p.name}`, sub: `₹${fmt(p.limit - after)} remaining.` });
    }
  };

  const resetDemo = () => {
    setState(seedState);
    setTxns(SEED_TXNS);
    setSelectedPot(null);
    setTab('dashboard');
    pushToast({ type: 'success', title: 'Demo data reset' });
  };

  const demoWarn = () => {
    const pot = POTS[4];
    const newSpent = Math.round(pot.limit * 0.82);
    setState(s => ({ ...s, [pot.id]: newSpent }));
    pushToast({ type: 'warn', title: `${pot.name} hit 82%`, sub: `₹${fmt(pot.limit - newSpent)} left.` });
  };

  const demoOver = () => {
    const pot = POTS[6];
    const newSpent = pot.limit + 300;
    setState(s => ({ ...s, [pot.id]: newSpent }));
    pushToast({ type: 'over', title: `${pot.name} is over limit`, sub: `₹${fmt(300)} past your cap.` });
  };

  const openModal = (potId = null) => {
    setModalDefault(potId);
    setModal(true);
  };

  return (
    <>
      <div className="app">
        <Sidebar
          tab={tab} setTab={setTab}
          selectedPot={selectedPot} setSelectedPot={setSelectedPot}
          state={state} settings={settings}
        />

        <main className="main">
          <div className="topbar">
            <div>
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
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 10, opacity: 0.7, marginLeft: 4 }}>N</span>
                </button>
              )}
            </div>
          </div>

          {tab === 'dashboard' && (
            <>
              <Hero state={state} />
              <div className="grid-title">
                <h2>Pots · {POTS.length}</h2>
              </div>
              <div className="pot-grid">
                {POTS.map(p => (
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
              state={state} txns={txns}
              setSelectedPot={setSelectedPot} setTab={setTab}
            />
          )}

          {tab === 'settings' && (
            <SettingsPage
              settings={settings} setSettings={setSettings}
              onDemoWarn={demoWarn} onDemoOver={demoOver} onReset={resetDemo}
            />
          )}
        </main>

        <Panel
          selectedPot={selectedPot} setSelectedPot={setSelectedPot}
          state={state} txns={txns}
          panelTab={panelTab} setPanelTab={setPanelTab}
        />
      </div>

      <AddModal
        open={modal} onClose={() => setModal(false)}
        state={state} settings={settings}
        onSubmit={addExpense} defaultPot={modalDefault}
      />

      <Toasts toasts={toasts} />
    </>
  );
}
