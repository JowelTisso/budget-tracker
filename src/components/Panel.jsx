import { useState } from 'react';
import { getPotIcon, IcClose, IcAlert, IcWarning, IcTrash } from '../icons.jsx';
import { fmt, pctOf, statusOf } from '../utils.js';

function groupByDay(txns) {
  const map = {};
  txns.forEach(t => { (map[t.day] = map[t.day] || []).push(t); });
  return Object.entries(map).sort((a, b) => b[0] - a[0]);
}

const MONTH_SHORT = new Date().toLocaleString('default', { month: 'short' });

function PotDetail({ potId, state, txns, onClose, pots, onRemovePot }) {
  const [confirmRemove, setConfirmRemove] = useState(false);
  const potById = Object.fromEntries(pots.map(p => [p.id, p]));
  const pot = potById[potId];
  const I = getPotIcon(potId);
  const spent = state[potId] || 0;
  const pct = pctOf(spent, pot.limit);
  const st = statusOf(pct, 80);
  const rem = pot.limit - spent;

  const potTxns = txns
    .filter(t => t.pot === potId)
    .sort((a, b) => b.day - a.day || b.time.localeCompare(a.time));
  const groups = groupByDay(potTxns);

  const R = 42;
  const C = 2 * Math.PI * R;
  const dash = Math.min(1, pct / 100) * C;
  const ringColor = st === 'over' ? 'var(--danger)' : st === 'warn' ? 'var(--warn)' : pot.color;

  return (
    <aside className="panel">
      <div className="panel-hdr">
        <h3>Pot detail</h3>
        <button className="btn ghost" style={{ padding: '4px 8px', fontSize: 11 }} onClick={onClose}>
          <IcClose size={12} sw={2} /> Close
        </button>
      </div>

      <div className="detail-head">
        <div className="ico" style={{ background: pot.color + '22', color: pot.color }}>
          <I size={22} sw={1.7} />
        </div>
        <div style={{ flex: 1 }}>
          <div className="name">{pot.name}</div>
          <div className="desc">{pot.desc}</div>
        </div>
      </div>

      <div className="detail-ring">
        <div className="ring-svg">
          <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="55" cy="55" r={R} fill="none" stroke="var(--surface-3)" strokeWidth="7" />
            <circle cx="55" cy="55" r={R} fill="none" stroke={ringColor} strokeWidth="7" strokeLinecap="round"
              strokeDasharray={`${dash} ${C}`}
              style={{ transition: 'stroke-dasharray 0.6s cubic-bezier(0.2,0.8,0.2,1)' }} />
          </svg>
          <div className="ring-num">
            <div className={`pc ${st === 'over' ? 'over' : st === 'warn' ? 'warn' : ''}`}>{pct}%</div>
            <div className="lbl">spent</div>
          </div>
        </div>
        <div className="stats">
          <div className="row">
            <span className="l">Spent</span>
            <span className={`v ${st === 'over' ? 'over' : st === 'warn' ? 'warn' : ''}`}>₹{fmt(spent)}</span>
          </div>
          <div className="row"><span className="l">Limit</span><span className="v">₹{fmt(pot.limit)}</span></div>
          <div className="row">
            <span className="l">{rem >= 0 ? 'Left' : 'Over'}</span>
            <span className={`v ${rem < 0 ? 'over' : ''}`}>₹{fmt(Math.abs(rem))}</span>
          </div>
          <div className="row"><span className="l">Txns</span><span className="v">{potTxns.length}</span></div>
        </div>
      </div>

      {pct >= 100 && (
        <div className="alert-inline over">
          <IcAlert size={14} stroke="var(--danger)" />
          <div><b>Over by ₹{fmt(-rem)}.</b> Pause spending from this pot for now.</div>
        </div>
      )}
      {pct >= 80 && pct < 100 && (
        <div className="alert-inline warn">
          <IcWarning size={14} stroke="var(--warn)" />
          <div><b>{pct}% used.</b> ₹{fmt(rem)} left this month.</div>
        </div>
      )}

      <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--hair)' }}>
        {confirmRemove ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12, color: 'var(--muted)', flex: 1 }}>Remove this pot?</span>
            <button className="btn" style={{ fontSize: 11 }} onClick={() => setConfirmRemove(false)}>Cancel</button>
            <button className="btn" style={{ color: 'var(--danger)', fontSize: 11 }} onClick={() => onRemovePot(potId)}>
              Remove
            </button>
          </div>
        ) : (
          <button
            className="btn"
            style={{ color: 'var(--danger)', fontSize: 11 }}
            onClick={() => setConfirmRemove(true)}
          >
            <IcTrash size={12} sw={2} stroke="var(--danger)" /> Remove pot
          </button>
        )}
      </div>

      <div style={{ marginTop: 8 }}>
        {potTxns.length === 0 ? (
          <div style={{ padding: 30, textAlign: 'center', color: 'var(--muted)', fontSize: 12 }}>
            No transactions yet
          </div>
        ) : groups.map(([day, items]) => {
          const sum = items.reduce((a, b) => a + b.amt, 0);
          return (
            <div className="feed-group" key={day}>
              <div className="hdr">
                <span>{MONTH_SHORT} {day}</span>
                <span className="sum">₹{fmt(sum)}</span>
              </div>
              {items.map(t => (
                <div className="feed-row" key={t.id}>
                  <div className="ico" style={{ background: pot.color + '20', color: pot.color }}>
                    <I size={14} sw={1.6} />
                  </div>
                  <div className="body">
                    <div className="desc">{t.desc}</div>
                    <div className="meta">{t.time}</div>
                  </div>
                  <div className="amt">₹{fmt(t.amt)}</div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </aside>
  );
}

function ActivityFeed({ state, txns, panelTab, setPanelTab, setSelectedPot, pots }) {
  const potById = Object.fromEntries(pots.map(p => [p.id, p]));
  const sorted = [...txns].sort((a, b) => b.day - a.day || b.time.localeCompare(a.time));
  const groups = groupByDay(sorted);

  return (
    <aside className="panel">
      <div className="panel-hdr">
        <h3>Activity</h3>
        <div className="tabs">
          <button className={panelTab === 'recent' ? 'on' : ''} onClick={() => setPanelTab('recent')}>Recent</button>
          <button className={panelTab === 'alerts' ? 'on' : ''} onClick={() => setPanelTab('alerts')}>Alerts</button>
        </div>
      </div>

      {panelTab === 'alerts' ? (
        <div>
          {pots.filter(p => pctOf(state[p.id] || 0, p.limit) >= 80).map(p => {
            const spent = state[p.id] || 0;
            const pct = pctOf(spent, p.limit);
            const rem = p.limit - spent;
            const st = statusOf(pct, 80);
            const I = getPotIcon(p.id);
            return (
              <div key={p.id} className={`alert-inline ${st}`} style={{ marginBottom: 8 }}>
                <div style={{ color: p.color }}><I size={14} sw={1.7} /></div>
                <div style={{ flex: 1 }}>
                  <b>{p.name}</b> — {pct}% used
                  <div style={{ fontSize: 10.5, opacity: 0.7, marginTop: 2 }}>
                    ₹{fmt(spent)} of ₹{fmt(p.limit)} · {rem >= 0 ? `₹${fmt(rem)} left` : `₹${fmt(-rem)} over`}
                  </div>
                </div>
              </div>
            );
          })}
          {pots.filter(p => pctOf(state[p.id] || 0, p.limit) >= 80).length === 0 && (
            <div style={{ padding: 30, textAlign: 'center', color: 'var(--muted)', fontSize: 12 }}>
              All pots under threshold
            </div>
          )}
        </div>
      ) : (
        groups.slice(0, 5).map(([day, items]) => {
          const sum = items.reduce((a, b) => a + b.amt, 0);
          return (
            <div className="feed-group" key={day}>
              <div className="hdr"><span>{MONTH_SHORT} {day}</span><span className="sum">₹{fmt(sum)}</span></div>
              {items.map(t => {
                const pot = potById[t.pot];
                const I = getPotIcon(t.pot);
                return (
                  <div className="feed-row" key={t.id} onClick={() => setSelectedPot(t.pot)} style={{ cursor: 'pointer' }}>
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
        })
      )}
    </aside>
  );
}

export default function Panel({ selectedPot, setSelectedPot, state, txns, pots, panelTab, setPanelTab, onRemovePot }) {
  if (selectedPot) {
    return (
      <PotDetail
        potId={selectedPot}
        state={state}
        txns={txns}
        pots={pots}
        onClose={() => setSelectedPot(null)}
        onRemovePot={onRemovePot}
      />
    );
  }
  return (
    <ActivityFeed
      state={state}
      txns={txns}
      pots={pots}
      panelTab={panelTab}
      setPanelTab={setPanelTab}
      setSelectedPot={setSelectedPot}
    />
  );
}
