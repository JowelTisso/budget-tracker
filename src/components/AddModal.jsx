import { useState, useEffect, useRef } from 'react';
import { IcClose } from '../icons.jsx';
import { fmt, pctOf, statusOf } from '../utils.js';

export default function AddModal({ open, onClose, state, settings, onSubmit, defaultPot, pots }) {
  const [potId, setPotId] = useState(defaultPot || 'pocket');
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setPotId(defaultPot || 'pocket');
      setAmount('');
      setDesc('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open, defaultPot]);

  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) doSubmit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const potById = Object.fromEntries(pots.map(p => [p.id, p]));
  const amt = parseInt(amount || '0', 10);
  const pot = potById[potId];
  const currentSpent = state[potId] || 0;
  const afterSpent = currentSpent + amt;
  const afterPct = pctOf(afterSpent, pot.limit);
  const afterSt = statusOf(afterPct, settings.alertThreshold);
  const remAfter = pot.limit - afterSpent;
  const blocked = settings.hardBlock && afterPct > 100;

  const doSubmit = () => {
    if (amt <= 0 || blocked) return;
    onSubmit({ pot: potId, amt, desc });
  };

  return (
    <>
      <div className={`scrim ${open ? 'show' : ''}`} onClick={onClose} />
      <div className={`modal ${open ? 'show' : ''}`}>
        <div className="modal-hdr">
          <h3>Add expense</h3>
          <button className="modal-close" onClick={onClose}><IcClose size={14} sw={2} /></button>
        </div>
        <div className="modal-body">
          <div className="modal-grid">
            <div>
              <div className="field">
                <label>Amount</label>
                <input
                  ref={inputRef}
                  className="amount-big mono"
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  value={amount ? parseInt(amount).toLocaleString('en-IN') : ''}
                  onChange={e => setAmount(e.target.value.replace(/[^0-9]/g, '').slice(0, 7))}
                />
              </div>
              <div className="field">
                <label>Description</label>
                <input
                  className="input"
                  placeholder="What was this for?"
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  maxLength={60}
                />
              </div>
            </div>
            <div>
              <label style={{
                display: 'block', fontSize: 10, color: 'var(--muted)',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                fontWeight: 600, marginBottom: 6,
              }}>Pot</label>
              <div className="pot-select-grid">
                {pots.map(p => {
                  const left = p.limit - (state[p.id] || 0);
                  return (
                    <button key={p.id} className={`pot-opt ${p.id === potId ? 'on' : ''}`} onClick={() => setPotId(p.id)}>
                      <span className="dot" style={{ background: p.color }} />
                      <span className="name">{p.name}</span>
                      <span className="left">₹{fmt(left)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {amt > 0 && (
            <div className={`preview ${afterSt === 'over' ? 'over' : afterSt === 'warn' ? 'warn' : ''}`}>
              <span>After this, <b>{pot.name}</b> will be at <b>{afterPct}%</b></span>
              <span className="v">{remAfter >= 0 ? `₹${fmt(remAfter)} left` : `₹${fmt(-remAfter)} over`}</span>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <div className="hint">⌘ Enter to submit · Esc to cancel</div>
          <div className="actions">
            <button className="btn" onClick={onClose}>Cancel</button>
            <button
              className={`btn primary wide ${blocked ? '' : afterSt === 'over' ? 'over' : afterSt === 'warn' ? 'warn' : ''}`}
              disabled={amt === 0 || blocked}
              onClick={doSubmit}
            >
              {blocked
                ? 'Blocked — pot full'
                : amt === 0
                  ? 'Enter amount'
                  : afterSt === 'over'
                    ? `Add anyway · ₹${fmt(amt)}`
                    : `Add ₹${fmt(amt)}`
              }
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
