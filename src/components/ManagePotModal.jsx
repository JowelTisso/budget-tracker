import { useState, useEffect } from 'react';
import { IcClose } from '../icons.jsx';
import { fmt } from '../utils.js';

const COLORS = [
  '#7c7aff', '#5b8def', '#3fb8d4', '#f5b400', '#4ade80',
  '#22c59a', '#ff5568', '#a78bfa', '#f97316', '#ec4bad',
];

export default function ManagePotModal({ open, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [limit, setLimit] = useState('');
  const [color, setColor] = useState(COLORS[0]);

  useEffect(() => {
    if (open) { setName(''); setDesc(''); setLimit(''); setColor(COLORS[0]); }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) doSubmit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const lim = parseInt(limit || '0', 10);
  const valid = name.trim().length > 0 && lim > 0;

  const doSubmit = () => {
    if (!valid) return;
    const id = 'c_' + Math.random().toString(36).slice(2, 9);
    onSubmit({ id, name: name.trim(), desc: desc.trim(), limit: lim, color });
    onClose();
  };

  return (
    <>
      <div className={`scrim ${open ? 'show' : ''}`} onClick={onClose} />
      <div className={`modal ${open ? 'show' : ''}`}>
        <div className="modal-hdr">
          <h3>New pot</h3>
          <button className="modal-close" onClick={onClose}><IcClose size={14} sw={2} /></button>
        </div>
        <div className="modal-body">
          <div className="field">
            <label>Name</label>
            <input
              className="input"
              placeholder="e.g. Travel fund"
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={30}
              autoFocus
            />
          </div>
          <div className="field">
            <label>
              Description{' '}
              <span style={{ color: 'var(--muted)', fontWeight: 400 }}>(optional)</span>
            </label>
            <input
              className="input"
              placeholder="What is this pot for?"
              value={desc}
              onChange={e => setDesc(e.target.value)}
              maxLength={60}
            />
          </div>
          <div className="field">
            <label>Monthly limit</label>
            <input
              className="input mono"
              type="text"
              inputMode="numeric"
              placeholder="0"
              value={limit ? parseInt(limit).toLocaleString('en-IN') : ''}
              onChange={e => setLimit(e.target.value.replace(/[^0-9]/g, '').slice(0, 7))}
            />
          </div>
          <div className="field">
            <label>Color</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 2 }}>
              {COLORS.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  style={{
                    width: 28, height: 28, borderRadius: '50%', background: c,
                    border: 'none', cursor: 'pointer',
                    outline: color === c ? '2px solid var(--fg)' : '2px solid transparent',
                    outlineOffset: 2,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <div className="hint">⌘ Enter to create · Esc to cancel</div>
          <div className="actions">
            <button className="btn" onClick={onClose}>Cancel</button>
            <button className="btn primary" disabled={!valid} onClick={doSubmit}>
              {valid ? `Create · ₹${fmt(lim)}/mo` : 'Fill in details'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
