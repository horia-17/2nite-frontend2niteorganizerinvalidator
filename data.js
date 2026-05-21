// data.js — demo data for 2nite Organizer prototype

window.DEMO = {
  user: {
    name: "Lois Becket",
    email: "Loisbecket@gmail.com",
    phone: "+40 723 845 102",
    initials: "LB",
  },
  orgs: [
    {
      id: "2nite-media",
      name: "2NITE MEDIA S.R.L.",
      role: "Owner",
      stats: { events: 12, revenue: "1.93M" },
      logo: "2N",
    },
    {
      id: "yala",
      name: "YALA PRODUCTIONS",
      role: "Admin",
      stats: { events: 4, revenue: "284K" },
      logo: "YL",
    },
  ],
  events: [
    {
      id: "beach-please",
      name: "Beach, Please! Festival",
      poster: "assets/beach-please.png",
      date: "Sâm., 13 dec. 2025",
      dateShort: "Dec 13",
      time: "16:00",
      location: "Costinești, RO",
      status: "active",
      totalTickets: 198,
      soldTickets: 168,
      scannedTickets: 0,
      revenue: "84.230",
      guestlist: 25,
      ticketTypes: [
        { name: "VIP", price: 350, sold: 8, total: 10, active: true, color: "#A77BFF" },
        { name: "Early-Bird", price: 180, sold: 40, total: 40, active: false, color: "#22C55E" },
        { name: "Standard", price: 240, sold: 95, total: 113, active: true, color: "#5B1EDC" },
        { name: "Invitație", price: 0, sold: 25, total: 25, active: true, color: "#71717A" },
      ],
    },
    {
      id: "yala-party",
      name: "YALA Party — vol. 7",
      poster: "assets/event-lala-party.png",
      date: "Vin., 19 dec. 2025",
      dateShort: "Dec 19",
      time: "23:00",
      location: "Form Space, București",
      status: "active",
      totalTickets: 420,
      soldTickets: 312,
      scannedTickets: 0,
      revenue: "62.400",
      guestlist: 60,
      ticketTypes: [
        { name: "General Access", price: 80, sold: 220, total: 320, active: true, color: "#5B1EDC" },
        { name: "Front Row", price: 180, sold: 32, total: 40, active: true, color: "#A77BFF" },
        { name: "Invitație", price: 0, sold: 60, total: 60, active: true, color: "#71717A" },
      ],
    },
    {
      id: "back-to-uni",
      name: "Back to University",
      poster: "assets/event-night-2.jpg",
      date: "Joi, 2 oct. 2025",
      dateShort: "Oct 2",
      time: "22:00",
      location: "Expirat, Cluj",
      status: "past",
      totalTickets: 600,
      soldTickets: 587,
      scannedTickets: 542,
      revenue: "47.100",
      guestlist: 40,
      ticketTypes: [],
    },
    {
      id: "retro-night",
      name: "Retro Night '90s",
      poster: "assets/event-night-3.png",
      date: "Sâm., 11 ian. 2026",
      dateShort: "Ian 11",
      time: "22:00",
      location: "Fratelli, Constanța",
      status: "draft",
      totalTickets: 250,
      soldTickets: 0,
      scannedTickets: 0,
      revenue: "0",
      guestlist: 0,
      ticketTypes: [],
    },
    {
      id: "secret-location",
      name: "Secret Location Party",
      poster: "assets/event-portrait-1.png",
      date: "Vin., 7 feb. 2026",
      dateShort: "Feb 7",
      time: "23:30",
      location: "TBA, București",
      status: "active",
      totalTickets: 300,
      soldTickets: 89,
      scannedTickets: 0,
      revenue: "21.360",
      guestlist: 15,
      ticketTypes: [],
    },
  ],

  // Scanner: ordered list of synthetic scans the prototype steps through
  scans: [
    { code: "BP-2024-7842", name: "Andrei Popescu", type: "VIP", result: "valid" },
    { code: "BP-2024-4019", name: "Maria Ionescu", type: "Standard", result: "valid" },
    { code: "BP-2024-1187", name: "Vlad Dumitrescu", type: "Early-Bird", result: "valid" },
    { code: "BP-2024-4019", name: "Maria Ionescu", type: "Standard", result: "scanned", scannedAt: "20:42" },
    { code: "BP-2024-8801", name: "Elena Radu", type: "Standard", result: "valid" },
    { code: "BP-2023-1100", name: "—", type: "—", result: "invalid" },
    { code: "BP-2024-2298", name: "Cristian Vasile", type: "VIP", result: "valid" },
    { code: "BP-2024-9933", name: "Alexandra Toma", type: "Invitație", result: "valid" },
    { code: "BP-2024-5512", name: "Daniel Rusu", type: "Standard", result: "refunded" },
    { code: "BP-2024-6604", name: "Ioana Marinescu", type: "Early-Bird", result: "valid" },
  ],

  recentScans: [
    { name: "Andrei Popescu", type: "VIP", time: "acum 12s", result: "valid" },
    { name: "Maria Ionescu", type: "Standard", time: "acum 47s", result: "valid" },
    { name: "Vlad Dumitrescu", type: "Early-Bird", time: "acum 1m", result: "valid" },
  ],

  team: [
    { name: "Lois Becket", email: "loisbecket@gmail.com", role: "Owner", status: "active", initials: "LB" },
    { name: "Dumitru Horia", email: "horiadumitru89@gmail.com", role: "Admin", status: "active", initials: "DH" },
    { name: "Mihnea Negut", email: "mihneanegut@gmail.com", role: "Scanner", status: "invited", initials: "MN" },
    { name: "Aztegram", email: "contact@aztegram.com", role: "Staff", status: "active", initials: "AZ" },
    { name: "Antonio DJ", email: "antonio.dj@2nite.ro", role: "Staff", status: "active", initials: "AD" },
  ],

  orders: [
    { id: "#02184", buyer: "Andrei Popescu", email: "andrei.p@gmail.com", tickets: 2, sum: 480, status: "paid", checkedIn: 0, date: "12 dec, 18:42" },
    { id: "#02183", buyer: "Maria Ionescu", email: "maria.i@yahoo.com", tickets: 1, sum: 240, status: "paid", checkedIn: 1, date: "12 dec, 16:11" },
    { id: "#02182", buyer: "Vlad Dumitrescu", email: "vlad.d@gmail.com", tickets: 4, sum: 720, status: "paid", checkedIn: 0, date: "12 dec, 14:08" },
    { id: "#02181", buyer: "Elena Radu", email: "elena.radu@gmail.com", tickets: 1, sum: 350, status: "paid", checkedIn: 0, date: "11 dec, 22:50" },
    { id: "#02180", buyer: "Cristian Vasile", email: "cristi.v@gmail.com", tickets: 2, sum: 700, status: "paid", checkedIn: 0, date: "11 dec, 21:33" },
    { id: "#02179", buyer: "Daniel Rusu", email: "dan.rusu@yahoo.com", tickets: 3, sum: 540, status: "refunded", checkedIn: 0, date: "10 dec, 19:02" },
    { id: "#02178", buyer: "Ioana Marinescu", email: "ioana.m@gmail.com", tickets: 1, sum: 180, status: "paid", checkedIn: 0, date: "10 dec, 12:24" },
  ],

  promoters: [
    { name: "Aztegram", code: "AZTEGRAM10", sold: 47, revenue: "11.280", commission: 1128, status: "active", initials: "AZ" },
    { name: "BeatRomânia", code: "BEAT2024", sold: 38, revenue: "9.120", commission: 912, status: "active", initials: "BR" },
    { name: "NightLife BCC", code: "NIGHTBCC", sold: 19, revenue: "4.560", commission: 456, status: "active", initials: "NL" },
    { name: "DJ 777", code: "DJ777VIP", sold: 8, revenue: "2.800", commission: 280, status: "pending", initials: "DJ" },
  ],

  promoCodes: [
    { code: "EARLY20", discount: "20%", uses: "84/100", from: "1 nov", to: "12 dec", active: true },
    { code: "VIP10", discount: "10%", uses: "8/20", from: "15 nov", to: "13 dec", active: true },
    { code: "FRIENDS", discount: "100 RON", uses: "12/50", from: "1 dec", to: "13 dec", active: true },
    { code: "BLACKFRIDAY", discount: "30%", uses: "200/200", from: "28 nov", to: "1 dec", active: false },
  ],

  guests: [
    { name: "Roxana Ștefan", contact: "+40 723 119 882", type: "VIP", kind: "nominala", scanned: true, time: "20:14" },
    { name: "Bogdan Albu", contact: "bogdan.a@gmail.com", type: "Invitație", kind: "nominala", scanned: true, time: "20:42" },
    { name: "Carla Popa", contact: "+40 745 552 110", type: "Invitație", kind: "guestlist", scanned: false, time: null },
    { name: "Marius Tomescu", contact: "marius.t@yahoo.com", type: "VIP", kind: "nominala", scanned: false, time: null },
    { name: "Diana Constantin", contact: "+40 720 998 145", type: "Invitație", kind: "guestlist", scanned: true, time: "21:02" },
    { name: "Liviu Gheorghe", contact: "liviu.gh@gmail.com", type: "Invitație", kind: "nominala", scanned: false, time: null },
    { name: "Cod INV-1248", contact: "Generat 2 dec", type: "Invitație", kind: "nenominala", scanned: true, time: "20:55" },
    { name: "Cod INV-1247", contact: "Generat 2 dec", type: "Invitație", kind: "nenominala", scanned: false, time: null },
    { name: "Cod INV-1246", contact: "Generat 2 dec", type: "Invitație", kind: "nenominala", scanned: false, time: null },
    { name: "Andreea Iliescu", contact: "+40 758 442 099", type: "Invitație", kind: "guestlist", scanned: false, time: null },
  ],

  payouts: [
    { date: "Vin., 8 aug", sum: 893, status: "paid" },
    { date: "Lun., 12 aug", sum: 12133, status: "pending" },
    { date: "Mier., 21 aug", sum: 4280, status: "paid" },
    { date: "Vin., 5 sept", sum: 8421, status: "paid" },
  ],

  clients: [
    { name: "Andrei Popescu", email: "andrei.p@gmail.com", tickets: 4, total: 720, lastOrder: "12 dec, 18:42" },
    { name: "Maria Ionescu", email: "maria.i@yahoo.com", tickets: 3, total: 540, lastOrder: "12 dec, 16:11" },
    { name: "Vlad Dumitrescu", email: "vlad.d@gmail.com", tickets: 7, total: 1260, lastOrder: "12 dec, 14:08" },
    { name: "Elena Radu", email: "elena.radu@gmail.com", tickets: 2, total: 480, lastOrder: "11 dec, 22:50" },
    { name: "Cristian Vasile", email: "cristi.v@gmail.com", tickets: 4, total: 1100, lastOrder: "11 dec, 21:33" },
    { name: "Ioana Marinescu", email: "ioana.m@gmail.com", tickets: 1, total: 180, lastOrder: "10 dec, 12:24" },
    { name: "Daniel Rusu", email: "dan.rusu@yahoo.com", tickets: 2, total: 360, lastOrder: "8 dec, 19:02" },
    { name: "Bogdan Albu", email: "bogdan.a@gmail.com", tickets: 1, total: 240, lastOrder: "5 dec, 13:55" },
  ],

  // 7-day sales chart values
  chart7d: [42, 28, 61, 78, 45, 92, 84],
  chartDays: ["L", "Ma", "Mi", "J", "V", "S", "D"],

  // 30-day sales chart values
  chart30d: [12, 28, 42, 18, 55, 31, 77, 45, 80, 52, 38, 29, 61, 73, 55, 82, 49, 66, 71, 58, 90, 82, 77, 65, 88, 71, 95, 84, 92, 88],
  chartDays30: Array.from({length:30}, (_,i)=>String(i+1)),
};

// =================================================================
// REACTIVE STORE — persists to localStorage so add / delete work
// across screens without a backend.
// =================================================================
(function () {
  const KEY = '2nite-organizer-db-v3';
  const deepClone = (o) => JSON.parse(JSON.stringify(o));

  let state;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    state = saved && typeof saved === 'object' ? saved : deepClone(window.DEMO);
  } catch (_) {
    state = deepClone(window.DEMO);
  }

  const listeners = new Set();
  const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
  const getSnapshot = () => state;
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} };
  const notify = () => { listeners.forEach((l) => l()); };

  const update = (fn) => {
    const next = deepClone(state);
    fn(next);
    state = next;
    persist();
    notify();
  };

  const reset = () => {
    state = deepClone(window.DEMO);
    persist();
    notify();
  };

  window.STORE = { subscribe, getSnapshot, update, reset };
  window.useDB = function useDB() {
    return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  };

  window.resetDB = reset;
})();
