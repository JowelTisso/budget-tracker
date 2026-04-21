import { getPotIcon } from '../icons.jsx';
import { fmt, pctOf, statusOf } from '../utils.js';

export default function PotCard({ pot, spent, threshold, active, onClick }) {
  const pct = pctOf(spent, pot.limit);
  const st = statusOf(pct, threshold);
  const I = getPotIcon(pot.id);
  const rem = pot.limit - spent;
  const barColor = st === 'over' ? 'var(--danger)' : st === 'warn' ? 'var(--warn)' : pot.color;

  return (
    <button className={`card ${active ? 'active' : ''} ${st === 'ok' ? '' : st}`} onClick={onClick}>
      <div className="card-head">
        <div className="card-ico" style={{ background: pot.color + '22', color: pot.color }}>
          <I size={16} sw={1.7} />
        </div>
        <span className={`card-chip ${st === 'ok' ? '' : st}`}>
          {st === 'over' ? 'OVER' : st === 'warn' ? 'ALERT' : `${pct}%`}
        </span>
      </div>
      <div className="card-name">{pot.name}</div>
      <div className="card-spent mono">₹{fmt(spent)}</div>
      <div className="card-limit mono">of ₹{fmt(pot.limit)}</div>
      <div className="card-bar">
        <div style={{ width: `${Math.min(100, pct)}%`, background: barColor }} />
      </div>
      <div className={`card-rem ${st === 'ok' ? '' : st}`}>
        {rem >= 0
          ? <>₹<b className="mono">{fmt(rem)}</b> left</>
          : <>₹<b className="mono">{fmt(-rem)}</b> over</>
        }
      </div>
    </button>
  );
}
