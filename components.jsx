// components.jsx — shared primitives for 2nite Organizer

// =============== ICONS ===============
const Icon = ({ name, size = 20, color = "currentColor", strokeWidth = 2 }) => {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "home": return <svg {...p}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>;
    case "calendar": return <svg {...p}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>;
    case "qrcode": return <svg {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14h-1M14 21v-3M21 21h-4M21 17v4"/></svg>;
    case "mega": return <svg {...p}><path d="m3 11 18-8v18l-18-8z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>;
    case "user": return <svg {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
    case "users": return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
    case "back": return <svg {...p}><path d="m15 18-6-6 6-6"/></svg>;
    case "chevron": return <svg {...p}><path d="m9 18 6-6-6-6"/></svg>;
    case "down": return <svg {...p}><path d="m6 9 6 6 6-6"/></svg>;
    case "up": return <svg {...p}><path d="m18 15-6-6-6 6"/></svg>;
    case "plus": return <svg {...p}><path d="M12 5v14M5 12h14"/></svg>;
    case "search": return <svg {...p}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
    case "filter": return <svg {...p}><path d="M22 3H2l8 9.46V19l4 2v-8.54z"/></svg>;
    case "settings": return <svg {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
    case "ticket": return <svg {...p}><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>;
    case "check": return <svg {...p}><path d="M20 6 9 17l-5-5"/></svg>;
    case "x": return <svg {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>;
    case "alert": return <svg {...p}><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>;
    case "warning": return <svg {...p}><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>;
    case "trend": return <svg {...p}><path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/></svg>;
    case "wallet": return <svg {...p}><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16v-5M16 14a2 2 0 1 0 0 4h6v-4z"/></svg>;
    case "logout": return <svg {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>;
    case "edit": return <svg {...p}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
    case "trash": return <svg {...p}><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>;
    case "eye": return <svg {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
    case "eye-off": return <svg {...p}><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="m1 1 22 22"/></svg>;
    case "download": return <svg {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>;
    case "share": return <svg {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>;
    case "bell": return <svg {...p}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
    case "lightning": return <svg {...p}><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>;
    case "pin": return <svg {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
    case "clock": return <svg {...p}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>;
    case "flash": return <svg {...p}><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>;
    case "camera": return <svg {...p}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>;
    case "apple": return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M17.05 12.04c-.02-2.18 1.78-3.22 1.86-3.27-1.01-1.48-2.6-1.69-3.16-1.71-1.35-.14-2.63.79-3.31.79-.68 0-1.74-.77-2.86-.75-1.47.02-2.83.85-3.59 2.17-1.53 2.66-.39 6.59 1.1 8.75.73 1.06 1.6 2.25 2.74 2.21 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.87.69 1.19-.02 1.94-1.08 2.66-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.34-3.54zm-2.18-6.5c.6-.74 1.01-1.76.9-2.78-.87.04-1.93.58-2.55 1.32-.56.65-1.05 1.7-.92 2.7.97.07 1.96-.49 2.57-1.24z"/></svg>;
    case "google": return <svg width={size} height={size} viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.48 12c0-.73.13-1.44.36-2.1V7.06H2.18A11 11 0 0 0 1 12a11 11 0 0 0 1.18 4.94z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>;
    case "scan": return <svg {...p}><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/></svg>;
    case "fingerprint": return <svg {...p}><path d="M12 12c0 6-4 10-4 10M5 19c1.5-3 1-7 1-7M19 19s-.5-4 .5-7M20 12a8 8 0 0 0-16 0c0 2 .5 4 .5 4M16 12a4 4 0 0 0-8 0"/></svg>;
    default: return null;
  }
};

// =============== TOP BAR ===============
const TopBar = ({ title, onBack, right, sub }) => (
  <div className="top-bar">
    {onBack ? (
      <button className="icon-btn" onClick={onBack}><Icon name="back" size={18}/></button>
    ) : <div style={{width:38}}/>}
    <div style={{flex:1, textAlign:'center', minWidth:0}}>
      {title && <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff', letterSpacing:'-0.01em', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{title}</div>}
      {sub && <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'#71717A', marginTop:2, textTransform:'uppercase', letterSpacing:'0.06em', fontWeight:600}}>{sub}</div>}
    </div>
    {right || <div style={{width:38}}/>}
  </div>
);

// =============== BOTTOM NAV ===============
const BottomNav = ({ active, onNav, onScan }) => {
  const items = [
    { id: 'home', label: 'Acasă', icon: 'home' },
    { id: 'events', label: 'Evenimente', icon: 'calendar' },
    { id: 'scan', label: '', icon: null, fab: true },
    { id: 'finance', label: 'Finanțe', icon: 'wallet' },
    { id: 'profile', label: 'Profil', icon: 'user' },
  ];
  return (
    <div className="bottom-nav">
      {items.map(it => {
        if (it.fab) {
          return (
            <button key={it.id} className="nav-fab" onClick={onScan}>
              <Icon name="qrcode" size={24}/>
            </button>
          );
        }
        return (
          <button key={it.id} className={`nav-btn ${active === it.id ? 'active' : ''}`} onClick={() => onNav(it.id)}>
            <Icon name={it.icon} size={20}/>
            <span>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
};

// =============== STAT TILE ===============
const Stat = ({ num, lbl, delta, brand, suffix }) => (
  <div className="stat">
    <div className="num" style={brand ? {color:'#A77BFF'} : null}>
      {num}{suffix && <span style={{fontSize:12, color:'#71717A', fontWeight:600, marginLeft:3}}>{suffix}</span>}
    </div>
    <div className="lbl">{lbl}</div>
    {delta && (
      <div className="delta">
        <Icon name="trend" size={10}/> {delta}
      </div>
    )}
  </div>
);

// =============== EVENT CARD ===============
const EventCard = ({ event, onOpen, onScan, compact = false }) => {
  const statusMap = {
    active: { lbl: 'Activ', cls: 'success' },
    draft: { lbl: 'Draft', cls: 'neutral' },
    past: { lbl: 'Trecut', cls: 'neutral' },
  };
  const sold = event.totalTickets ? Math.round((event.soldTickets / event.totalTickets) * 100) : 0;
  return (
    <div className="card elevated" style={{padding: compact ? 12 : 14}}>
      <div style={{display:'flex', gap:12}}>
        <div className="event-poster" style={{
          backgroundImage: `url(${event.poster})`,
          width: compact ? 64 : 86,
          flexShrink: 0,
          aspectRatio: '4/5',
          height: 'auto',
        }}/>
        <div style={{flex:1, minWidth:0, display:'flex', flexDirection:'column', gap:6}}>
          <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:8}}>
            <div style={{minWidth:0}}>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff', letterSpacing:'-0.01em', lineHeight:1.2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{event.name}</div>
              <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#A1A1AA', marginTop:3, display:'flex', alignItems:'center', gap:6}}>
                <Icon name="calendar" size={11}/> {event.date}
              </div>
              <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#71717A', marginTop:2, display:'flex', alignItems:'center', gap:6}}>
                <Icon name="pin" size={11}/> {event.location}
              </div>
            </div>
            <span className={`badge ${statusMap[event.status].cls}`}>{statusMap[event.status].lbl}</span>
          </div>
          <div style={{display:'flex', gap:14, marginTop:'auto', alignItems:'center'}}>
            <div>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>{event.soldTickets}<span style={{color:'#52525B', fontSize:10}}>/{event.totalTickets}</span></div>
              <div style={{fontFamily:'var(--font-secondary)', fontSize:9, color:'#71717A', textTransform:'uppercase', letterSpacing:'0.05em', fontWeight:600}}>Bilete</div>
            </div>
            <div>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#A77BFF'}}>{event.revenue}<span style={{color:'#52525B', fontSize:9, marginLeft:2}}>RON</span></div>
              <div style={{fontFamily:'var(--font-secondary)', fontSize:9, color:'#71717A', textTransform:'uppercase', letterSpacing:'0.05em', fontWeight:600}}>Venit</div>
            </div>
          </div>
        </div>
      </div>
      {!compact && (
        <>
          <div style={{marginTop:12}}>
            <div className="progress"><div className="fill" style={{width: sold + '%'}}/></div>
          </div>
          <div style={{display:'flex', gap:8, marginTop:12}}>
            <button className="btn ghost" style={{flex:1, background:'#18181B', borderRadius:10, padding:'10px 14px', fontSize:12, border:'1px solid #27272A'}} onClick={() => onOpen(event.id)}>Deschide</button>
            <button className="btn pill" style={{borderRadius:10, padding:'10px 16px', fontSize:12}} onClick={() => onScan(event.id)}>
              <Icon name="qrcode" size={14}/> Scanează
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// =============== BAR CHART ===============
const BarChart = ({ data, labels, height = 130, accent = false }) => {
  const max = Math.max(...data);
  return (
    <div className="chart-bars" style={{height}}>
      {data.map((v, i) => (
        <div key={i} className={`bar ${accent && i === data.length-2 ? '' : ''}`} data-label={labels[i]} style={{height: (v/max*100) + '%'}}/>
      ))}
    </div>
  );
};

// =============== DONUT ===============
const Donut = ({ value, total, size = 80, color = '#5B1EDC', label, sub }) => {
  const pct = total ? value/total : 0;
  const r = (size - 12)/2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{display:'flex', alignItems:'center', gap:14}}>
      <div style={{position:'relative', width:size, height:size, flexShrink:0}}>
        <svg width={size} height={size}>
          <circle className="donut-track" cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={8}/>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round"
            strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform={`rotate(-90 ${size/2} ${size/2})`}/>
        </svg>
        <div style={{position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center'}}>
          <div style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:16, color:'#fff', lineHeight:1}}>{Math.round(pct*100)}%</div>
        </div>
      </div>
      <div>
        <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>{label}</div>
        <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#A1A1AA', marginTop:2}}>{value} din {total} • <span style={{color:color}}>{sub}</span></div>
      </div>
    </div>
  );
};

// =============== TOAST ===============
const Toast = ({ kind = 'success', children }) => (
  <div className={`toast ${kind}`}>
    {kind === 'success' && <div style={{width:18, height:18, borderRadius:'50%', background:'#22C55E', display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name="check" size={12} color="#000"/></div>}
    {kind === 'error' && <Icon name="alert" size={16} color="#EF4444"/>}
    {kind === 'info' && <Icon name="lightning" size={16} color="#A77BFF"/>}
    <span>{children}</span>
  </div>
);

// =============== SHEET ===============
const Sheet = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <>
      <div className="scrim" onClick={onClose}/>
      <div className="sheet">
        <div className="grabber"/>
        {title && (
          <div style={{padding: '4px 20px 14px', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
            <div className="h-section">{title}</div>
            <button className="icon-btn" onClick={onClose}><Icon name="x" size={16}/></button>
          </div>
        )}
        <div style={{overflowY:'auto', padding: '0 20px 8px'}}>{children}</div>
      </div>
    </>
  );
};

Object.assign(window, { Icon, TopBar, BottomNav, Stat, EventCard, BarChart, Donut, Toast, Sheet });
