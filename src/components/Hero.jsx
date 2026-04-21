import { POTS, SALARY } from '../data.js';
import { fmt } from '../utils.js';

export default function Hero({ state }) {
  const totalSpent = Object.values(state).reduce((a, b) => a + b, 0);
  const remaining = SALARY - totalSpent;
  const pctUsed = Math.round((totalSpent / SALARY) * 100);
  const now = new Date(2026, 3, 20);
  const daysLeft = 30 - now.getDate();
  const dailyBudget = daysLeft > 0 ? Math.round(remaining / daysLeft) : 0;

  return (
    <div className="hero">
      <div className="col">
        <div className="l">Left this month</div>
        <div className={`v mono ${remaining < 0 ? 'danger' : ''}`}>₹{fmt(remaining)}</div>
        <div className="sub">of ₹{fmt(SALARY)} salary</div>
      </div>
      <div className="col">
        <div className="l">Spent</div>
        <div className="v mono small">₹{fmt(totalSpent)}</div>
        <div className="sub">{pctUsed}% of salary</div>
      </div>
      <div className="col">
        <div className="l">Days left</div>
        <div className="v mono small">{daysLeft}</div>
        <div className="sub">in April</div>
      </div>
      <div className="col">
        <div className="l">Daily left</div>
        <div className={`v mono small ${dailyBudget < 500 ? 'warn' : ''}`}>₹{fmt(dailyBudget)}</div>
        <div className="sub">avg. pace</div>
      </div>

      <div className="hero-bar-wrap">
        <div className="hero-bar">
          {POTS.map(p => {
            const w = ((state[p.id] || 0) / SALARY) * 100;
            if (w <= 0) return null;
            return <div key={p.id} style={{ width: `${w}%`, background: p.color }} />;
          })}
          {remaining > 0 && (
            <div style={{ width: `${(remaining / SALARY) * 100}%`, background: 'var(--surface-3)' }} />
          )}
        </div>
        <div className="hero-legend">
          {POTS.map(p => (
            <span key={p.id} className="item">
              <span className="dot" style={{ background: p.color }} />
              {p.name} <span className="v mono">₹{fmt(state[p.id] || 0)}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
