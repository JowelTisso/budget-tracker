export const fmt = (n) => {
  const s = Math.abs(Math.round(n)).toLocaleString('en-IN');
  return (n < 0 ? '-' : '') + s;
};

export const pctOf = (spent, limit) => Math.min(999, Math.round((spent / limit) * 100));

export const statusOf = (pct, threshold = 80) => pct >= 100 ? 'over' : pct >= threshold ? 'warn' : 'ok';
