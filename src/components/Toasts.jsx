import { IcAlert, IcWarning, IcCheck } from '../icons.jsx';

export default function Toasts({ toasts }) {
  return (
    <div className="toast-stack">
      {toasts.map(t => {
        const Ico = t.type === 'over' ? IcAlert : t.type === 'warn' ? IcWarning : IcCheck;
        const color = t.type === 'over' ? 'var(--danger)' : t.type === 'warn' ? 'var(--warn)' : 'var(--safe)';
        return (
          <div className={`toast ${t.type}`} key={t.id}>
            <Ico size={16} sw={1.8} stroke={color} />
            <div>
              <div className="t">{t.title}</div>
              {t.sub && <div className="s">{t.sub}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
