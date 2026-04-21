import { fmt } from '../utils.js';

export default function Hero({ state, pots, salary }) {
  const totalSpent = Object.values(state).reduce((a, b) => a + b, 0);
  const remaining = salary - totalSpent;
  const pctUsed = Math.round((totalSpent / salary) * 100);
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysLeft = daysInMonth - now.getDate();
  const dailyBudget = daysLeft > 0 ? Math.round(remaining / daysLeft) : 0;
  const monthName = now.toLocaleString('default', { month: 'long' });

  return (
    <div className="hero">
      <div className="col">
        <div className="l">Left this month</div>
        <div className={`v mono ${remaining < 0 ? 'danger' : ''}`}>₹{fmt(remaining)}</div>
        <div className="sub">of ₹{fmt(salary)} salary</div>
      </div>
      <div className="col">
        <div className="l">Spent</div>
        <div className="v mono small">₹{fmt(totalSpent)}</div>
        <div className="sub">{pctUsed}% of salary</div>
      </div>
      <div className="col">
        <div className="l">Days left</div>
        <div className="v mono small">{daysLeft}</div>
        <div className="sub">in {monthName}</div>
      </div>
      <div className="col">
        <div className="l">Daily left</div>
        <div className={`v mono small ${dailyBudget < 500 ? 'warn' : ''}`}>₹{fmt(dailyBudget)}</div>
        <div className="sub">avg. pace</div>
      </div>

      <div className="hero-bar-wrap">
        <div className="hero-bar">
          {pots.map(p => {
            const w = ((state[p.id] || 0) / salary) * 100;
            if (w <= 0) return null;
            return <div key={p.id} style={{ width: `${w}%`, background: p.color }} />;
          })}
          {remaining > 0 && (
            <div style={{ width: `${(remaining / salary) * 100}%`, background: 'var(--surface-3)' }} />
          )}
        </div>
        <div className="hero-legend">
          {pots.map(p => (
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
