import { IcMoon, IcHomeNav, IcCalendar, IcWarning, IcAlert, IcCheck, IcClose } from '../icons.jsx';
import { fmt } from '../utils.js';

function Toggle({ on, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: 36, height: 22, borderRadius: 999,
      background: on ? 'var(--indigo)' : 'var(--surface-3)',
      position: 'relative', transition: 'background 0.2s',
    }}>
      <span style={{
        position: 'absolute', top: 2, left: on ? 16 : 2,
        width: 18, height: 18, borderRadius: '50%',
        background: '#fff', transition: 'left 0.2s',
      }} />
    </button>
  );
}

function Row({ ico, label, val }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '14px 16px', borderBottom: '1px solid var(--hair)',
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 7, background: 'var(--surface-2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{ico}</div>
      <div style={{ flex: 1, fontSize: 13 }}>{label}</div>
      {val}
    </div>
  );
}

export default function SettingsPage({ settings, setSettings, salary, onSignOut }) {
  return (
    <>
      <div className="grid-title"><h2>Display</h2></div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--hair)', borderRadius: 14, marginBottom: 20 }}>
        <Row
          ico={<IcMoon size={14} stroke="var(--fg-2)" />}
          label="Dark mode"
          val={
            <Toggle
              on={settings.theme === 'dark'}
              onClick={() => setSettings({ ...settings, theme: settings.theme === 'dark' ? 'light' : 'dark' })}
            />
          }
        />
      </div>

      <div className="grid-title"><h2>Account</h2></div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--hair)', borderRadius: 14, marginBottom: 20 }}>
        <Row
          ico={<IcHomeNav size={14} stroke="var(--fg-2)" />}
          label="Name"
          val={<span style={{ fontSize: 12, color: 'var(--muted)' }}>{settings.name}</span>}
        />
        <Row
          ico={<IcCalendar size={14} stroke="var(--fg-2)" />}
          label="Monthly salary"
          val={<span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>₹{fmt(salary)}</span>}
        />
      </div>

      <div className="grid-title"><h2>Alerts</h2></div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--hair)', borderRadius: 14, marginBottom: 20 }}>
        <Row
          ico={<IcWarning size={14} stroke="var(--warn)" />}
          label="Alert threshold"
          val={
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input
                type="range" min="60" max="95" step="5"
                value={settings.alertThreshold}
                onChange={e => setSettings({ ...settings, alertThreshold: parseInt(e.target.value) })}
                style={{ width: 120 }}
              />
              <span className="mono" style={{ fontSize: 12, color: 'var(--muted)', width: 32 }}>
                {settings.alertThreshold}%
              </span>
            </div>
          }
        />
        <Row
          ico={<IcAlert size={14} stroke="var(--danger)" />}
          label="Hard block at 100%"
          val={<Toggle on={settings.hardBlock} onClick={() => setSettings({ ...settings, hardBlock: !settings.hardBlock })} />}
        />
        <Row
          ico={<IcCheck size={14} stroke="var(--safe)" />}
          label="Email notifications"
          val={<Toggle on={settings.notifications} onClick={() => setSettings({ ...settings, notifications: !settings.notifications })} />}
        />
      </div>

      <div className="grid-title"><h2>Session</h2></div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button className="btn" onClick={onSignOut} style={{ color: 'var(--danger)' }}>
          <IcClose size={12} sw={2} /> Sign out
        </button>
      </div>
    </>
  );
}
