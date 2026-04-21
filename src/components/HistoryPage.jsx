import { getPotIcon } from '../icons.jsx';
import { fmt } from '../utils.js';
import Hero from './Hero.jsx';

function groupByDay(txns) {
  const map = {};
  txns.forEach(t => { (map[t.day] = map[t.day] || []).push(t); });
  return Object.entries(map).sort((a, b) => b[0] - a[0]);
}

export default function HistoryPage({ state, txns, pots, salary, setSelectedPot, setTab }) {
  const potById = Object.fromEntries(pots.map(p => [p.id, p]));
  const monthYear = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
  const monthShort = new Date().toLocaleString('default', { month: 'short' });
  const sorted = [...txns].sort((a, b) => b.day - a.day || b.time.localeCompare(a.time));
  const groups = groupByDay(sorted);

  return (
    <>
      <Hero state={state} pots={pots} salary={salary} />
      <div className="grid-title"><h2>All transactions · {txns.length}</h2></div>
      <div className="bg-surface border border-hair rounded-2xl px-4">
        {groups.map(([day, items]) => {
          const sum = items.reduce((a, b) => a + b.amt, 0);
          return (
            <div className="feed-group" key={day}>
              <div className="hdr py-3 px-0">
                <span>{monthShort} {day}, {new Date().getFullYear()}</span>
                <span className="sum">₹{fmt(sum)}</span>
              </div>
              {items.map(t => {
                const pot = potById[t.pot];
                const I = getPotIcon(t.pot);
                return (
                  <div
                    className="feed-row cursor-pointer" key={t.id}
                    onClick={() => { setSelectedPot(t.pot); setTab('dashboard'); }}
                  >
                    <div className="ico" style={{ background: pot.color + '20', color: pot.color }}>
                      <I size={14} sw={1.6} />
                    </div>
                    <div className="body">
                      <div className="desc">{t.desc}</div>
                      <div className="meta">{pot.name} · {t.time}</div>
                    </div>
                    <div className="amt">₹{fmt(t.amt)}</div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </>
  );
}
