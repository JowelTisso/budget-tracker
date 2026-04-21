import { POTS, SALARY } from '../data.js';
import { IcHomeNav, IcHistory, IcSettings } from '../icons.jsx';
import { fmt, pctOf, statusOf } from '../utils.js';

export default function Sidebar({ tab, setTab, selectedPot, setSelectedPot, state, settings }) {
  return (
    <aside className="side">
      <div className="brand">
        <div className="brand-mark">P</div>
        <div>
          <div className="brand-name">Pots</div>
          <div className="brand-sub">April 2026</div>
        </div>
      </div>

      <button className={`nav-item ${tab === 'dashboard' ? 'active' : ''}`} onClick={() => setTab('dashboard')}>
        <IcHomeNav size={16} sw={1.7} />
        <span>Dashboard</span>
        <span className="kbd">1</span>
      </button>
      <button className={`nav-item ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>
        <IcHistory size={16} sw={1.7} />
        <span>History</span>
        <span className="kbd">2</span>
      </button>
      <button className={`nav-item ${tab === 'settings' ? 'active' : ''}`} onClick={() => setTab('settings')}>
        <IcSettings size={16} sw={1.7} />
        <span>Settings</span>
        <span className="kbd">3</span>
      </button>

      <div className="side-group-label">Pots</div>
      {POTS.map(p => {
        const spent = state[p.id] || 0;
        const pct = pctOf(spent, p.limit);
        const st = statusOf(pct, settings.alertThreshold);
        return (
          <button key={p.id}
            className={`side-pot ${selectedPot === p.id ? 'active' : ''} ${st}`}
            onClick={() => { setSelectedPot(p.id); setTab('dashboard'); }}>
            <span className="swatch" style={{ background: p.color }} />
            <span className="name">{p.name}</span>
            <span className="pct">{pct}%</span>
          </button>
        );
      })}

      <div className="user-card">
        <div className="avatar">JM</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="name">{settings.name}</div>
          <div className="sub mono">₹{fmt(SALARY)}/mo</div>
        </div>
      </div>
    </aside>
  );
}
