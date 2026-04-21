import { IcMoon, IcHomeNav, IcCalendar, IcWarning, IcAlert, IcCheck, IcClose } from '../icons.jsx';
import { fmt } from '../utils.js';

function Toggle({ on, onClick }) {
  return (
    <button onClick={onClick} className="relative w-9 h-5.5 rounded-full transition-colors" style={{ background: on ? 'var(--indigo)' : 'var(--surface-3)' }}>
      <span className="absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white transition-all" style={{ left: on ? '16px' : '2px' }} />
    </button>
  );
}

function Row({ ico, label, val }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5 border-b border-hair">
      <div className="w-7 h-7 rounded bg-surface-2 flex items-center justify-center">{ico}</div>
      <div className="flex-1 text-md">{label}</div>
      {val}
    </div>
  );
}

export default function SettingsPage({ settings, setSettings, salary, onSignOut }) {
  return (
    <>
      <div className="grid-title"><h2>Display</h2></div>
      <div className="bg-surface border border-hair rounded-2xl mb-5">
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
      <div className="bg-surface border border-hair rounded-2xl mb-5">
        <Row
          ico={<IcHomeNav size={14} stroke="var(--fg-2)" />}
          label="Name"
          val={<span className="text-sm text-muted">{settings.name}</span>}
        />
        <Row
          ico={<IcCalendar size={14} stroke="var(--fg-2)" />}
          label="Monthly salary"
          val={<span className="mono text-sm text-muted">₹{fmt(salary)}</span>}
        />
      </div>

      <div className="grid-title"><h2>Alerts</h2></div>
      <div className="bg-surface border border-hair rounded-2xl mb-5">
        <Row
          ico={<IcWarning size={14} stroke="var(--warn)" />}
          label="Alert threshold"
          val={
            <div className="flex items-center gap-2.5">
              <input
                type="range" min="60" max="95" step="5"
                value={settings.alertThreshold}
                onChange={e => setSettings({ ...settings, alertThreshold: parseInt(e.target.value) })}
                className="w-30"
              />
              <span className="mono text-sm text-muted w-8">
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
      <div className="flex gap-2.5">
        <button className="btn text-danger" onClick={onSignOut}>
          <IcClose size={12} sw={2} /> Sign out
        </button>
      </div>
    </>
  );
}
