const Icon = ({ children, size = 22, stroke = 'currentColor', sw = 1.6, fill = 'none', style }) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill={fill} stroke={stroke}
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {children}
  </svg>
);

export const IcFaith   = (p) => <Icon {...p}><path d="M11 3v16"/><path d="M6 8h10"/></Icon>;
export const IcLoan    = (p) => <Icon {...p}><rect x="3" y="6" width="16" height="11" rx="2"/><path d="M3 10h16"/></Icon>;
export const IcBills   = (p) => <Icon {...p}><path d="M5 3h9l3 3v13a1 1 0 01-1.4.9l-2-1-2 1-2-1-2 1-2-1-1.6 1V4a1 1 0 011-1z"/><path d="M8 9h6M8 13h4"/></Icon>;
export const IcHome    = (p) => <Icon {...p}><path d="M3 11l8-7 8 7"/><path d="M5 10v8h12v-8"/></Icon>;
export const IcPocket  = (p) => <Icon {...p}><path d="M4 7h14v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7z"/><path d="M7 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/></Icon>;
export const IcHealth  = (p) => <Icon {...p}><path d="M6 4v14M16 4v14M3 7h6M3 15h6M13 7h6M13 15h6"/></Icon>;
export const IcSocial  = (p) => <Icon {...p}><path d="M7 4h8l-1 5a3 3 0 11-6 0l-1-5z"/><path d="M11 12v6M8 18h6"/></Icon>;
export const IcTools   = (p) => <Icon {...p}><path d="M14 4l4 4-6 6-4-4 6-6z"/><path d="M12 10l-8 8"/></Icon>;
export const IcLend    = (p) => <Icon {...p}><path d="M4 12h10l-3-3M18 10H8l3 3"/></Icon>;
export const IcSave    = (p) => <Icon {...p}><circle cx="11" cy="11" r="7"/><circle cx="11" cy="11" r="2.5"/></Icon>;

export const IcCustomPot = (p) => <Icon {...p}><circle cx="11" cy="11" r="8"/><path d="M11 7v8M7 11h8"/></Icon>;

export const POT_ICONS = {
  faith: IcFaith, loan: IcLoan, bills: IcBills, home: IcHome, pocket: IcPocket,
  health: IcHealth, social: IcSocial, tools: IcTools, lend: IcLend, save: IcSave,
};

export const getPotIcon = (potId) => POT_ICONS[potId] || IcCustomPot;

export const IcHomeNav     = (p) => <Icon {...p}><path d="M3 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6h-6v6H4a1 1 0 01-1-1v-8z"/></Icon>;
export const IcHistory     = (p) => <Icon {...p}><path d="M3 11a8 8 0 108-8"/><path d="M3 3v6h6"/><path d="M11 7v5l3 2"/></Icon>;
export const IcSettings    = (p) => <Icon {...p}><circle cx="11" cy="11" r="3"/><path d="M11 2v3M11 17v3M2 11h3M17 11h3M4.2 4.2l2.1 2.1M15.7 15.7l2.1 2.1M4.2 17.8l2.1-2.1M15.7 6.3l2.1-2.1"/></Icon>;
export const IcPlus        = (p) => <Icon {...p}><path d="M11 4v14M4 11h14"/></Icon>;
export const IcBack        = (p) => <Icon {...p}><path d="M14 4l-7 7 7 7"/></Icon>;
export const IcClose       = (p) => <Icon {...p}><path d="M5 5l12 12M17 5L5 17"/></Icon>;
export const IcBackspace   = (p) => <Icon {...p}><path d="M7 5h11a2 2 0 012 2v8a2 2 0 01-2 2H7l-5-6 5-6z"/><path d="M11 9l4 4M15 9l-4 4"/></Icon>;
export const IcWarning     = (p) => <Icon {...p}><path d="M11 3L2 19h18L11 3z"/><path d="M11 9v5M11 17v0.5"/></Icon>;
export const IcAlert       = (p) => <Icon {...p}><circle cx="11" cy="11" r="8"/><path d="M11 7v5M11 15v0.5"/></Icon>;
export const IcCheck       = (p) => <Icon {...p}><path d="M4 11l5 5L19 6"/></Icon>;
export const IcMore        = (p) => <Icon {...p}><circle cx="5" cy="11" r="1"/><circle cx="11" cy="11" r="1"/><circle cx="17" cy="11" r="1"/></Icon>;
export const IcCalendar    = (p) => <Icon {...p}><rect x="3" y="5" width="16" height="14" rx="2"/><path d="M3 9h16M7 3v4M15 3v4"/></Icon>;
export const IcChevronDown = (p) => <Icon {...p}><path d="M5 8l6 6 6-6"/></Icon>;
export const IcMoon        = (p) => <Icon {...p}><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></Icon>;
export const IcTrash       = (p) => <Icon {...p}><path d="M3 6h16M8 6V4a1 1 0 011-1h4a1 1 0 011 1v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/></Icon>;
export const IcMenu        = (p) => <Icon {...p}><path d="M3 6h16M3 11h16M3 16h16"/></Icon>;
