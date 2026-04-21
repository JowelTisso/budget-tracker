export const SALARY = 90000;

export const POTS = [
  { id: 'faith',  name: 'Faith fund',    desc: 'Set aside for family & temple', limit: 9000,  color: '#7c7aff' },
  { id: 'loan',   name: 'Loan & EMI',    desc: 'Fixed monthly obligation',       limit: 5000,  color: '#5b8def' },
  { id: 'bills',  name: 'Bills',         desc: 'Electricity, internet, water',   limit: 3500,  color: '#3fb8d4' },
  { id: 'home',   name: 'Home & family', desc: 'Groceries, help, household',     limit: 8000,  color: '#f5b400' },
  { id: 'pocket', name: 'Pocket money',  desc: 'Personal daily spending',        limit: 5000,  color: '#4ade80' },
  { id: 'health', name: 'Health & gym',  desc: 'Gym, supplements, clean food',   limit: 5500,  color: '#22c59a' },
  { id: 'social', name: 'Social & fun',  desc: 'Going out, friends, drinks',     limit: 2000,  color: '#ff5568' },
  { id: 'tools',  name: 'Tools',         desc: 'Software, subscriptions',        limit: 2500,  color: '#a78bfa' },
  { id: 'lend',   name: 'Lending',       desc: 'Money lent out this month',      limit: 2000,  color: '#f97316' },
  { id: 'save',   name: 'Savings',       desc: 'Transfer on day 1',              limit: 15500, color: '#ec4bad' },
];

export const potById = Object.fromEntries(POTS.map(p => [p.id, p]));

export const SEED_TXNS = [
  { id: 't01', pot: 'save',   amt: 15500, desc: 'Auto-transfer to savings',    day: 1,  time: '09:02' },
  { id: 't02', pot: 'faith',  amt: 9000,  desc: 'Sent to mom',                 day: 1,  time: '10:11' },
  { id: 't03', pot: 'loan',   amt: 5000,  desc: 'Loan EMI (April)',             day: 3,  time: '06:00' },
  { id: 't04', pot: 'home',   amt: 2400,  desc: 'Monthly groceries',            day: 4,  time: '18:32' },
  { id: 't05', pot: 'bills',  amt: 1200,  desc: 'Electricity',                  day: 5,  time: '11:05' },
  { id: 't06', pot: 'bills',  amt: 699,   desc: 'Fiber internet',               day: 5,  time: '11:07' },
  { id: 't07', pot: 'pocket', amt: 320,   desc: 'Coffee + filter refill',       day: 6,  time: '08:24' },
  { id: 't08', pot: 'health', amt: 1500,  desc: 'Gym monthly',                  day: 6,  time: '19:45' },
  { id: 't09', pot: 'tools',  amt: 1650,  desc: 'AI assistant subscription',    day: 7,  time: '12:12' },
  { id: 't10', pot: 'home',   amt: 1800,  desc: 'Maid & house help',            day: 8,  time: '10:00' },
  { id: 't11', pot: 'social', amt: 640,   desc: 'Dinner w/ Arjun',              day: 9,  time: '21:18' },
  { id: 't12', pot: 'pocket', amt: 180,   desc: 'Auto to office',               day: 10, time: '09:30' },
  { id: 't13', pot: 'health', amt: 2200,  desc: 'Protein + oats + eggs',        day: 10, time: '17:44' },
  { id: 't14', pot: 'home',   amt: 2100,  desc: 'Gas cylinder + vegetables',    day: 11, time: '11:25' },
  { id: 't15', pot: 'social', amt: 480,   desc: 'Beer + snacks, Friday',        day: 12, time: '22:10' },
  { id: 't16', pot: 'pocket', amt: 750,   desc: 'New earphones',                day: 13, time: '16:20' },
  { id: 't17', pot: 'bills',  amt: 499,   desc: 'Phone recharge',               day: 14, time: '09:10' },
  { id: 't18', pot: 'social', amt: 920,   desc: 'Birthday dinner',              day: 15, time: '20:40' },
  { id: 't19', pot: 'home',   amt: 1500,  desc: 'Dad — medical',                day: 16, time: '14:00' },
  { id: 't20', pot: 'health', amt: 820,   desc: 'Protein shake + refill',       day: 17, time: '07:50' },
  { id: 't21', pot: 'tools',  amt: 499,   desc: 'Code editor license',          day: 18, time: '13:05' },
  { id: 't22', pot: 'pocket', amt: 260,   desc: 'Cab home',                     day: 18, time: '23:40' },
  { id: 't23', pot: 'pocket', amt: 510,   desc: 'Lunch w/ team',                day: 19, time: '13:20' },
  { id: 't24', pot: 'social', amt: 400,   desc: 'Board games night',            day: 19, time: '21:45' },
  { id: 't25', pot: 'lend',   amt: 1500,  desc: 'Lent to Vikram',               day: 20, time: '10:00' },
];

export const SETTINGS_DEFAULT = {
  currency: '₹',
  name: '',
  handle: '',
  salary: 90000,
  alertThreshold: 80,
  hardBlock: false,
  notifications: true,
  theme: 'light',
};
