// screens-event.jsx — Event detail with horizontal tabs and inner sections

function EventDetailScreen({ event, onBack, onScan, initialTab = 'overview' }) {
  const [tab, setTab] = React.useState(initialTab);
  React.useEffect(() => { setTab(initialTab); }, [initialTab, event?.id]);

  if (!event) {
    return (
      <div className="screen fade-in">
        <TopBar onBack={onBack} title=""/>
        <div style={{padding:'60px 24px', textAlign:'center'}}>
          <Icon name="calendar" size={36} color="#3F3F46"/>
          <div className="h-section" style={{marginTop:14}}>Eveniment indisponibil</div>
          <div className="t-muted" style={{fontSize:12, marginTop:4}}>Întoarce-te la listă și alege alt eveniment.</div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', lbl: 'Overview' },
    { id: 'tickets', lbl: 'Bilete' },
    { id: 'orders', lbl: 'Comenzi' },
    { id: 'guests', lbl: 'Invitați' },
    { id: 'marketing', lbl: 'Marketing' },
    { id: 'finance', lbl: 'Finanțe' },
    { id: 'staff', lbl: 'Staff' },
    { id: 'settings', lbl: 'Setări' },
  ];

  return (
    <div className="screen fade-in">
      <TopBar onBack={onBack} title="" right={<button className="icon-btn" onClick={async ()=>{
        const url = `https://2nite.ro/event/${event.id}`;
        try {
          if (navigator.share) await navigator.share({ title: event.name, url });
          else { await navigator.clipboard.writeText(url); window.__toast && window.__toast('Link copiat','success'); }
        } catch (_) {}
      }}><Icon name="share" size={16}/></button>}/>

      {/* Event hero header */}
      <div style={{padding:'0 20px 10px'}}>
        <div style={{display:'flex', gap:14, alignItems:'flex-start', marginBottom:14}}>
          <div className="event-poster" style={{backgroundImage:`url(${event.poster})`, width:84, height:'auto', aspectRatio:'4/5', flexShrink:0}}/>
          <div style={{flex:1, minWidth:0}}>
            <span className={`badge ${event.status === 'active' ? 'success dot' : event.status === 'draft' ? 'neutral' : 'neutral'}`}>{event.status === 'active' ? 'Activ' : event.status === 'draft' ? 'Draft' : 'Trecut'}</span>
            <h1 style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:20, color:'#fff', letterSpacing:'-0.02em', lineHeight:1.1, margin:'8px 0 6px'}}>{event.name}</h1>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#A1A1AA', display:'flex', alignItems:'center', gap:6, marginBottom:3}}>
              <Icon name="calendar" size={11}/> {event.date} • {event.time}
            </div>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#71717A', display:'flex', alignItems:'center', gap:6}}>
              <Icon name="pin" size={11}/> {event.location}
            </div>
          </div>
        </div>

        <button onClick={() => onScan(event.id)} style={{
          width:'100%', background:'#5B1EDC', border:'none', borderRadius:14, padding:'14px 18px',
          display:'flex', alignItems:'center', justifyContent:'center', gap:10, color:'#fff',
          fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, cursor:'pointer', letterSpacing:'-0.01em',
          boxShadow:'0 6px 20px rgba(91,30,220,0.45)'
        }}>
          <Icon name="qrcode" size={18}/> Scanează acum
        </button>
      </div>

      {/* Tabs */}
      <div className="tab-strip">
        {tabs.map(t => (
          <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>{t.lbl}</button>
        ))}
      </div>

      {/* Section content */}
      <div className="screen-scroll" style={{padding:'4px 20px 24px'}}>
        {tab === 'overview' && <EventOverview event={event}/>}
        {tab === 'tickets' && <EventTickets event={event}/>}
        {tab === 'orders' && <EventOrders/>}
        {tab === 'guests' && <EventGuests/>}
        {tab === 'marketing' && <EventMarketing/>}
        {tab === 'finance' && <EventFinance event={event}/>}
        {tab === 'staff' && <EventStaff/>}
        {tab === 'settings' && <EventSettings event={event}/>}
      </div>
    </div>
  );
}

// =============== OVERVIEW ===============
function EventOverview({ event }) {
  const db = useDB();
  const scanPct = event.totalTickets ? Math.round((event.scannedTickets/event.totalTickets) * 100) : 0;
  const soldPct = event.totalTickets ? Math.round((event.soldTickets/event.totalTickets) * 100) : 0;

  return (
    <>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14}}>
        <Stat num={event.soldTickets} lbl="Bilete vândute" delta={`${soldPct}% din total`}/>
        <Stat num={event.scannedTickets} suffix={`/${event.totalTickets}`} lbl="Scanate" brand/>
        <Stat num={event.revenue} suffix="RON" lbl="Venit total" delta="+24% vs ieri"/>
        <Stat num={event.guestlist} lbl="Invitați"/>
      </div>

      {/* Live check-in */}
      <div className="card elevated" style={{marginBottom:14}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14}}>
          <div>
            <div style={{display:'inline-flex', alignItems:'center', gap:6, marginBottom:4}}>
              <div className="live-dot"/>
              <span style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'#22C55E', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em'}}>Live check-in</span>
            </div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:24, color:'#fff', letterSpacing:'-0.02em', lineHeight:1}}>{scanPct}%</div>
            <div className="t-muted" style={{fontSize:11, marginTop:4}}>{event.scannedTickets} din {event.totalTickets} bilete scanate</div>
          </div>
          <Donut value={event.scannedTickets} total={event.totalTickets} color="#22C55E" size={88} label="" sub=""/>
        </div>
        <div className="progress"><div className="fill" style={{width: scanPct + '%', background:'linear-gradient(90deg,#22C55E,#4ADE80)'}}/></div>
      </div>

      {/* Sales chart */}
      <div className="card elevated" style={{marginBottom:14}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14}}>
          <div>
            <div className="t-meta">Vânzări — ultimele 7 zile</div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:20, color:'#fff', letterSpacing:'-0.02em', marginTop:4}}>{event.revenue} <span style={{fontSize:11, color:'#71717A'}}>RON</span></div>
          </div>
        </div>
        <BarChart data={db.chart7d} labels={db.chartDays}/>
      </div>

      {/* Ticket-type breakdown */}
      <div className="h-section" style={{marginBottom:10}}>Vânzări pe tip bilet</div>
      <div className="card elevated" style={{marginBottom:14, padding:'14px 16px'}}>
        {event.ticketTypes.map((t, i) => {
          const pct = t.total ? Math.round((t.sold / t.total) * 100) : 0;
          return (
            <div key={t.name} style={{paddingTop: i === 0 ? 4 : 14, paddingBottom: i === event.ticketTypes.length-1 ? 4 : 0}}>
              <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:10, marginBottom:8}}>
                <div style={{display:'flex', alignItems:'center', gap:10, minWidth:0}}>
                  <span style={{width:10, height:10, borderRadius:3, background:t.color, flexShrink:0}}/>
                  <span style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{t.name}</span>
                  <span style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#71717A', whiteSpace:'nowrap'}}>· {t.price === 0 ? 'gratuit' : `${t.price} RON`}</span>
                </div>
                <div style={{display:'flex', alignItems:'baseline', gap:6, flexShrink:0}}>
                  <span style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:14, color:'#fff', letterSpacing:'-0.01em'}}>{pct}%</span>
                  <span style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#71717A'}}>· {t.sold}/{t.total}</span>
                </div>
              </div>
              <div className="progress" style={{height:6}}>
                <div className="fill" style={{width: pct + '%', background: t.color}}/>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent scans */}
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10}}>
        <div className="h-section">Ultimele scanări</div>
        <span className="t-meta">acum</span>
      </div>
      <div className="card elevated" style={{padding:'4px 16px', marginBottom:14}}>
        {db.recentScans.length === 0 ? (
          <div style={{padding:'24px 0', textAlign:'center', color:'#71717A', fontFamily:'var(--font-secondary)', fontSize:13}}>Încă nicio scanare.</div>
        ) : db.recentScans.map((r,i) => (
          <div key={i} className="list-row" style={{borderColor: i === db.recentScans.length-1 ? 'transparent' : '#1f1f23'}}>
            <div style={{width:32, height:32, borderRadius:8, background:'rgba(34,197,94,0.15)', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <Icon name="check" size={14} color="#22C55E"/>
            </div>
            <div className="grow">
              <div className="title">{r.name}</div>
              <div className="sub">{r.type}</div>
            </div>
            <span className="t-meta">{r.time}</span>
          </div>
        ))}
      </div>

      {/* Alert sample */}
      <div className="card" style={{display:'flex', gap:12, padding:14, background:'rgba(245,158,11,0.08)', border:'1px solid rgba(245,158,11,0.25)', borderRadius:12}}>
        <Icon name="warning" size={18} color="#F59E0B"/>
        <div style={{flex:1}}>
          <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em'}}>Atenție</div>
          <div className="t-muted" style={{fontSize:11, marginTop:3}}>2 coduri identice au fost scanate în ultima oră. Verifică pe Comenzi.</div>
        </div>
      </div>
    </>
  );
}

// =============== TICKETS ===============
function EventTickets({ event }) {
  const db = useDB();
  const [sheet, setSheet] = React.useState(null); // 'ticket' | 'code' | null
  const [editing, setEditing] = React.useState(null); // ticket type being edited

  const saveTicketType = (payload) => {
    STORE.update(s => {
      const ev = s.events.find(e => e.id === event.id);
      if (!ev) return;
      if (editing) {
        const idx = ev.ticketTypes.findIndex(t => t.name === editing.name);
        if (idx >= 0) ev.ticketTypes[idx] = { ...ev.ticketTypes[idx], ...payload };
      } else {
        ev.ticketTypes.push({ ...payload, sold: 0, color: payload.color || '#5B1EDC' });
        ev.totalTickets = (ev.totalTickets || 0) + (payload.total || 0);
      }
    });
    setSheet(null); setEditing(null);
    window.__toast && window.__toast(editing ? 'Modificări salvate' : 'Tip de bilet creat','success');
  };
  const deleteTicketType = (name) => {
    STORE.update(s => {
      const ev = s.events.find(e => e.id === event.id);
      if (!ev) return;
      const t = ev.ticketTypes.find(x => x.name === name);
      if (t) ev.totalTickets = Math.max(0, (ev.totalTickets || 0) - (t.total || 0));
      ev.ticketTypes = ev.ticketTypes.filter(x => x.name !== name);
    });
    setSheet(null); setEditing(null);
    window.__toast && window.__toast('Tip de bilet șters','success');
  };
  const savePromo = (payload) => {
    STORE.update(s => { s.promoCodes.unshift({ ...payload, uses:'0/'+(payload.max||100), active:true }); });
    setSheet(null);
    window.__toast && window.__toast('Cod promo creat','success');
  };
  const deletePromo = (code) => {
    STORE.update(s => { s.promoCodes = s.promoCodes.filter(c => c.code !== code); });
    window.__toast && window.__toast('Cod șters','success');
  };

  return (
    <>
      <div style={{display:'flex', gap:8, marginBottom:14}}>
        <button className="btn pill" style={{flex:1, padding:'12px 16px', fontSize:12, borderRadius:12}} onClick={()=>{ setEditing(null); setSheet('ticket'); }}>
          <Icon name="plus" size={14}/> Tip bilet nou
        </button>
        <button className="btn small" style={{padding:'12px 14px', borderRadius:12}} onClick={()=>setSheet('code')}>
          <Icon name="ticket" size={14}/> Cod promo
        </button>
      </div>

      <div className="t-meta" style={{marginBottom:10, padding:'0 4px'}}>Tipuri de bilete</div>
      <div className="card elevated" style={{padding:'4px 16px', marginBottom:18}}>
        {event.ticketTypes.length === 0 ? (
          <div style={{padding:'24px 0', textAlign:'center'}}>
            <Icon name="ticket" size={28} color="#3F3F46"/>
            <div className="t-muted" style={{fontSize:12, marginTop:8}}>Niciun tip de bilet încă</div>
            <button className="btn pill" style={{marginTop:14, padding:'10px 16px', fontSize:12}} onClick={()=>{ setEditing(null); setSheet('ticket'); }}><Icon name="plus" size={12}/> Adaugă primul</button>
          </div>
        ) : event.ticketTypes.map((t, i) => (
          <div key={t.name} className="list-row" style={{borderColor: i === event.ticketTypes.length-1 ? 'transparent' : '#1f1f23', alignItems:'flex-start'}}>
            <div style={{width:38, height:38, borderRadius:10, background: t.color + '22', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
              <Icon name="ticket" size={16} color={t.color}/>
            </div>
            <div className="grow">
              <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:3}}>
                <span className="title">{t.name}</span>
                {!t.active && <span className="badge neutral">Sold out</span>}
              </div>
              <div className="sub">{t.price === 0 ? 'Gratuit' : `${t.price} RON`} • {t.sold}/{t.total} vândute</div>
              <div className="progress" style={{marginTop:8, height:4}}>
                <div className="fill" style={{width: (t.sold/t.total*100)+'%', background: t.color}}/>
              </div>
            </div>
            <button className="icon-btn" style={{width:32, height:32}} onClick={()=>{ setEditing(t); setSheet('ticket'); }}><Icon name="edit" size={14}/></button>
          </div>
        ))}
      </div>

      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10}}>
        <div className="t-meta">Coduri de reducere</div>
        <button onClick={()=>setSheet('code')} style={{background:'transparent', border:'none', color:'#A77BFF', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:11, cursor:'pointer', display:'inline-flex', alignItems:'center', gap:4}}>
          <Icon name="plus" size={12}/> Cod nou
        </button>
      </div>
      <div className="card elevated" style={{padding:'4px 16px'}}>
        {db.promoCodes.map((c, i) => (
          <div key={c.code} className="list-row" style={{borderColor: i === db.promoCodes.length-1 ? 'transparent' : '#1f1f23'}}>
            <div style={{width:32, height:32, borderRadius:8, background:'rgba(91,30,220,0.18)', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <Icon name="ticket" size={14} color={c.active ? '#A77BFF' : '#52525B'}/>
            </div>
            <div className="grow">
              <div className="title" style={{fontFamily:'var(--font-mono)', fontSize:12}}>{c.code}</div>
              <div className="sub">{c.discount} • {c.uses} utilizate · {c.from}–{c.to}</div>
            </div>
            <span className={`badge ${c.active ? 'success dot' : 'neutral'}`}>{c.active ? 'Activ' : 'Expirat'}</span>
            <button onClick={()=>{ if (confirm(`Ștergi codul ${c.code}?`)) deletePromo(c.code); }} style={{background:'transparent', border:'none', color:'#71717A', cursor:'pointer', padding:6, marginLeft:6}}>
              <Icon name="trash" size={13}/>
            </button>
          </div>
        ))}
      </div>

      <AddTicketTypeSheet open={sheet === 'ticket'} editing={editing} onClose={()=>{ setSheet(null); setEditing(null); }} onSave={saveTicketType} onDelete={deleteTicketType}/>
      <AddPromoCodeSheet open={sheet === 'code'} onClose={()=>setSheet(null)} onSave={savePromo}/>
    </>
  );
}

// =============== ORDERS ===============
function EventOrders() {
  const db = useDB();
  const [filter, setFilter] = React.useState('all');
  const [q, setQ] = React.useState('');
  const filters = [
    { id:'all', lbl:'Toate' },
    { id:'paid', lbl:'Plătite' },
    { id:'refunded', lbl:'Refundate' },
    { id:'scanned', lbl:'Scanate' },
  ];
  const list = db.orders
    .filter(o => filter === 'all' ? true : filter === 'scanned' ? o.checkedIn > 0 : o.status === filter)
    .filter(o => q ? (o.id + o.buyer + o.email).toLowerCase().includes(q.toLowerCase()) : true);

  const refund = (id) => {
    STORE.update(s => {
      const o = s.orders.find(x => x.id === id);
      if (o) o.status = 'refunded';
    });
    window.__toast && window.__toast('Comandă refundată','success');
  };

  return (
    <>
      <div style={{position:'relative', marginBottom:12}}>
        <input className="input" placeholder="ID, nume sau email..." value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:38, fontSize:13}}/>
        <div style={{position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#71717A'}}><Icon name="search" size={16}/></div>
      </div>

      <div style={{display:'flex', gap:6, marginBottom:14, flexWrap:'wrap'}}>
        {filters.map(f => (
          <button key={f.id} className={`btn small ${filter === f.id ? 'active' : ''}`} onClick={()=>setFilter(f.id)}>{f.lbl}</button>
        ))}
      </div>

      <div className="card elevated" style={{padding:'4px 16px'}}>
        {list.length === 0 ? (
          <div style={{padding:'30px 0', textAlign:'center', color:'#71717A', fontFamily:'var(--font-secondary)', fontSize:12}}>Nicio comandă în această categorie.</div>
        ) : list.map((o, i) => (
          <div key={o.id} className="list-row" style={{borderColor: i === list.length-1 ? 'transparent' : '#1f1f23'}}>
            <div className="avatar" style={{fontSize:10, background: o.status === 'refunded' ? '#3F3F46' : 'linear-gradient(135deg,#5B1EDC,#A77BFF)'}}>{o.buyer.split(' ').map(s=>s[0]).join('').slice(0,2)}</div>
            <div className="grow">
              <div className="title">{o.buyer}</div>
              <div className="sub">{o.id} · {o.tickets} bilet{o.tickets > 1 ? 'e' : ''} · {o.date}</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color: o.status === 'refunded' ? '#71717A' : '#fff', textDecoration: o.status === 'refunded' ? 'line-through' : 'none'}}>{o.sum} <span style={{fontSize:9, color:'#71717A'}}>RON</span></div>
              <div style={{display:'flex', gap:4, justifyContent:'flex-end', marginTop:4}}>
                {o.status === 'paid' && <span className="badge success dot">Plătit</span>}
                {o.status === 'refunded' && <span className="badge danger dot">Refund</span>}
                {o.checkedIn > 0 && <span className="badge info">Check-in</span>}
              </div>
              {o.status === 'paid' && (
                <button onClick={()=>{ if (confirm(`Refund comanda ${o.id}?`)) refund(o.id); }} style={{marginTop:4, background:'transparent', border:'none', color:'#71717A', fontFamily:'var(--font-primary)', fontWeight:600, fontSize:10, cursor:'pointer', textDecoration:'underline'}}>Refund</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// =============== GUESTS ===============
function EventGuests() {
  const db = useDB();
  const [open, setOpen] = React.useState(false);
  const [kind, setKind] = React.useState('all'); // all | nominala | nenominala | guestlist
  const filtered = db.guests.filter(g => kind === 'all' ? true : g.kind === kind);
  const scanned = db.guests.filter(g => g.scanned).length;
  const counts = {
    nominala: db.guests.filter(g => g.kind === 'nominala').length,
    nenominala: db.guests.filter(g => g.kind === 'nenominala').length,
    guestlist: db.guests.filter(g => g.kind === 'guestlist').length,
  };
  const removeGuest = (name) => STORE.update(s => { s.guests = s.guests.filter(g => g.name !== name); });
  const addGuests = (payload) => {
    STORE.update(s => {
      if (payload.kind === 'nominala') {
        s.guests.push({ name: `${payload.firstName} ${payload.lastName}`.trim(), contact: payload.email, type:'Invitație', kind:'nominala', scanned:false, time:null });
      } else if (payload.kind === 'nenominala') {
        const count = parseInt(payload.count, 10) || 1;
        const base = 'INV-' + Math.floor(1000 + Math.random()*8999);
        for (let i = 0; i < count; i++) {
          s.guests.push({ name: `Cod ${base}-${i+1}`, contact: 'Generat acum', type:'Invitație', kind:'nenominala', scanned:false, time:null });
        }
      } else if (payload.kind === 'guestlist') {
        const lines = (payload.bulkText || '').split('\n').map(l => l.trim()).filter(Boolean);
        const names = lines.length ? lines : [payload.fileName || 'Listă Excel'];
        names.forEach(n => s.guests.push({ name: n, contact: 'Import Excel', type:'Invitație', kind:'guestlist', scanned:false, time:null }));
      }
    });
    setOpen(false);
    const msg = payload.kind === 'nenominala' ? 'Coduri generate' : payload.kind === 'guestlist' ? 'Listă încărcată' : 'Invitație trimisă';
    window.__toast && window.__toast(msg,'success');
  };
  return (
    <>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14}}>
        <Stat num={db.guests.length} lbl="Total invitați"/>
        <Stat num={scanned} suffix={`/${db.guests.length}`} lbl="Check-in" brand/>
      </div>

      <div style={{display:'flex', gap:8, marginBottom:14}}>
        <button className="btn pill" style={{flex:1, padding:'12px 16px', fontSize:12, borderRadius:12}} onClick={()=>setOpen(true)}><Icon name="plus" size={14}/> Invitație nouă</button>
        <button className="btn small" style={{padding:'12px 14px', fontSize:12, borderRadius:12}} onClick={()=>downloadCsv('invitati.csv', db.guests)}><Icon name="download" size={14}/></button>
        <button className="btn small" style={{padding:'12px 14px', fontSize:12, borderRadius:12}} onClick={async ()=>{
          try {
            if (navigator.share) await navigator.share({ title:'Guestlist 2nite', text:`Invitați: ${db.guests.length}` });
            else { await navigator.clipboard.writeText(`Guestlist 2nite — ${db.guests.length} invitați`); window.__toast && window.__toast('Copiat în clipboard','success'); }
          } catch (_) {}
        }}><Icon name="share" size={14}/></button>
      </div>

      {/* Segmented filter for the 3 types */}
      <div style={{display:'flex', gap:4, padding:4, background:'#131316', borderRadius:12, border:'1px solid #1f1f23', marginBottom:14, overflowX:'auto', scrollbarWidth:'none'}}>
        {[
          {id:'all', lbl:'Toate', count: db.guests.length},
          {id:'nominala', lbl:'Nominale', count: counts.nominala},
          {id:'nenominala', lbl:'Nenominale', count: counts.nenominala},
          {id:'guestlist', lbl:'Guestlist', count: counts.guestlist},
        ].map(t => (
          <button key={t.id} onClick={()=>setKind(t.id)} style={{flex:1, padding:'10px 8px', background: kind === t.id ? '#5B1EDC' : 'transparent', border:'none', borderRadius:8, color: kind === t.id ? '#fff' : '#A1A1AA', fontFamily:'var(--font-primary)', fontWeight:600, fontSize:11, cursor:'pointer', letterSpacing:'-0.01em', transition:'all 200ms', whiteSpace:'nowrap'}}>
            {t.lbl} <span style={{opacity:0.55, marginLeft:2}}>{t.count}</span>
          </button>
        ))}
      </div>

      <div className="card elevated" style={{padding:'4px 16px'}}>
        {filtered.length === 0 ? (
          <div style={{padding:'30px 0', textAlign:'center', color:'#71717A', fontFamily:'var(--font-secondary)', fontSize:12}}>Nicio invitație în această categorie.</div>
        ) : filtered.map((g, i) => (
          <div key={g.name} className="list-row" style={{borderColor: i === filtered.length-1 ? 'transparent' : '#1f1f23'}}>
            <div style={{width:36, height:36, borderRadius: g.kind === 'nenominala' ? 10 : '50%', background: g.scanned ? 'rgba(34,197,94,0.15)' : '#1f1f23', display:'flex', alignItems:'center', justifyContent:'center'}}>
              {g.scanned ? <Icon name="check" size={16} color="#22C55E"/> : g.kind === 'nenominala' ? <Icon name="ticket" size={14} color="#71717A"/> : <Icon name="user" size={16} color="#71717A"/>}
            </div>
            <div className="grow">
              <div className="title" style={{fontFamily: g.kind === 'nenominala' ? 'var(--font-mono)' : 'var(--font-primary)'}}>{g.name}</div>
              <div className="sub">{g.contact} · <span style={{
                color: g.kind === 'nominala' ? '#A77BFF' : g.kind === 'nenominala' ? '#F59E0B' : '#22C55E'
              }}>{g.kind === 'nominala' ? 'Nominală' : g.kind === 'nenominala' ? 'Nenominală' : 'Guestlist'}</span></div>
            </div>
            <div style={{display:'flex', alignItems:'center', gap:6}}>
              {g.scanned ? (
                <span className="badge success">{g.time}</span>
              ) : (
                <span className="badge neutral">În așteptare</span>
              )}
              <button onClick={()=>{ if (confirm(`Ștergi „${g.name}"?`)) removeGuest(g.name); }} style={{background:'transparent', border:'none', color:'#71717A', cursor:'pointer', padding:6}}>
                <Icon name="trash" size={13}/>
              </button>
            </div>
          </div>
        ))}
      </div>
      <SendInvitationSheet open={open} onClose={()=>setOpen(false)} onSend={addGuests}/>
    </>
  );
}

// =============== MARKETING (per event) — clients + export + notify ===============
function EventMarketing() {
  const [notifOpen, setNotifOpen] = React.useState(false);
  return (
    <>
      <button onClick={()=>setNotifOpen(true)} style={{width:'100%', background:'linear-gradient(135deg,#5B1EDC,#8A38F5)', border:'none', borderRadius:14, padding:'14px 18px', display:'flex', alignItems:'center', gap:12, cursor:'pointer', boxShadow:'0 6px 20px rgba(91,30,220,0.35)', marginBottom:16, textAlign:'left'}}>
        <div style={{width:38, height:38, borderRadius:10, background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
          <Icon name="bell" size={18} color="#fff"/>
        </div>
        <div style={{flex:1}}>
          <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em'}}>Notifică toți clienții</div>
          <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'rgba(255,255,255,0.75)', marginTop:2}}>Trimite email tuturor celor care au cumpărat</div>
        </div>
        <Icon name="chevron" size={18} color="#fff"/>
      </button>
      <ClientsPanel/>
      <SendNotificationSheet open={notifOpen} onClose={()=>setNotifOpen(false)} onSend={()=>{ setNotifOpen(false); window.__toast && window.__toast('Notificare trimisă către clienți','success'); }}/>
    </>
  );
}

// =============== FINANCE (per event) ===============
function EventFinance({ event }) {
  const db = useDB();
  return (
    <>
      <div className="card" style={{background:'linear-gradient(135deg,#5B1EDC 0%,#2a0a6e 100%)', border:'none', padding:18, marginBottom:14}}>
        <div className="t-meta" style={{color:'rgba(255,255,255,0.7)', marginBottom:4}}>Venit total eveniment</div>
        <div style={{fontFamily:'var(--font-primary)', fontWeight:900, fontSize:28, color:'#fff', letterSpacing:'-0.02em', lineHeight:1}}>{event.revenue} <span style={{fontSize:13, opacity:0.6, fontWeight:600}}>RON</span></div>
        <div style={{display:'flex', gap:12, marginTop:14, paddingTop:14, borderTop:'1px solid rgba(255,255,255,0.15)'}}>
          <div>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:9, color:'rgba(255,255,255,0.6)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600}}>Comisioane</div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', marginTop:2}}>3.184 <span style={{fontSize:9, opacity:0.7}}>RON</span></div>
          </div>
          <div style={{width:1, background:'rgba(255,255,255,0.15)'}}/>
          <div>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:9, color:'rgba(255,255,255,0.6)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600}}>Refund-uri</div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', marginTop:2}}>540 <span style={{fontSize:9, opacity:0.7}}>RON</span></div>
          </div>
          <div style={{width:1, background:'rgba(255,255,255,0.15)'}}/>
          <div>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:9, color:'rgba(255,255,255,0.6)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600}}>Net</div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', marginTop:2}}>80.506 <span style={{fontSize:9, opacity:0.7}}>RON</span></div>
          </div>
        </div>
      </div>

      <div className="card elevated" style={{marginBottom:14}}>
        <div className="t-meta" style={{marginBottom:8}}>Venit pe zile</div>
        <BarChart data={db.chart7d} labels={db.chartDays}/>
      </div>

      <div className="h-section" style={{marginBottom:10}}>Breakdown pe tipuri</div>
      <div className="card elevated" style={{padding:'4px 16px', marginBottom:14}}>
        {event.ticketTypes.filter(t=>t.price > 0).map((t,i) => (
          <div key={t.name} className="list-row" style={{borderColor: i === event.ticketTypes.filter(x=>x.price>0).length-1 ? 'transparent' : '#1f1f23'}}>
            <div style={{width:8, height:36, borderRadius:4, background: t.color}}/>
            <div className="grow">
              <div className="title">{t.name}</div>
              <div className="sub">{t.sold} × {t.price} RON</div>
            </div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff'}}>{(t.sold * t.price).toLocaleString('ro-RO')} <span style={{fontSize:10, color:'#71717A', fontWeight:600}}>RON</span></div>
          </div>
        ))}
      </div>

      <button className="btn secondary" onClick={()=>downloadCsv(`finante-${event.id}.csv`, event.ticketTypes.filter(t=>t.price>0).map(t=>({ tip:t.name, pret:t.price, vandute:t.sold, total:t.sold*t.price })))}><Icon name="download" size={14}/> Export raport financiar</button>
    </>
  );
}

// =============== STAFF ===============
function EventStaff() {
  const db = useDB();
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button className="btn pill" style={{marginBottom:14}} onClick={()=>setOpen(true)}><Icon name="plus" size={14}/> Asignează membru</button>

      <div className="card elevated" style={{padding:'4px 16px'}}>
        {db.team.slice(0,4).map((m,i) => (
          <div key={m.email} className="list-row" style={{borderColor: i === 3 ? 'transparent' : '#1f1f23'}}>
            <div className="avatar">{m.initials}</div>
            <div className="grow">
              <div className="title">{m.name}</div>
              <div className="sub">{m.email}</div>
            </div>
            <select style={{background:'#1f1f23', border:'1px solid #27272A', borderRadius:8, color:'#fff', padding:'6px 10px', fontFamily:'var(--font-secondary)', fontSize:11, fontWeight:600, cursor:'pointer'}}>
              <option>{m.role}</option>
              <option>Admin</option>
              <option>Scanner</option>
              <option>Staff</option>
              <option>Finance</option>
            </select>
          </div>
        ))}
      </div>

      <div className="card" style={{marginTop:14, padding:14, background:'rgba(91,30,220,0.08)', border:'1px solid rgba(91,30,220,0.25)'}}>
        <div style={{display:'flex', gap:10}}>
          <Icon name="alert" size={18} color="#A77BFF"/>
          <div style={{flex:1}}>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>Permisiuni rol</div>
            <div className="t-muted" style={{fontSize:11, marginTop:3, lineHeight:1.4}}>Admin: acces complet. Staff: vede listele. Scanner: doar scanează bilete. Finance: vede rapoarte și payout-uri.</div>
          </div>
        </div>
      </div>
      <AddStaffSheet open={open} onClose={()=>setOpen(false)} eventScope="Beach, Please!" onSend={(payload)=>{
        STORE.update(s => {
          const initials = (payload.email || 'NX').split(/[@.]/)[0].slice(0,2).toUpperCase();
          s.team.push({ name: payload.email.split('@')[0], email: payload.email, role: payload.role, status:'invited', initials });
        });
        setOpen(false);
        window.__toast && window.__toast('Invitație trimisă','success');
      }}/>
    </>
  );
}

// =============== SETTINGS (per event) ===============
function EventSettings({ event }) {
  const [form, setForm] = React.useState({ name: event.name, date: event.date, time: event.time, location: event.location });
  const [flags, setFlags] = React.useState({ published: event.status !== 'draft', sales: event.status === 'active', lateScan: !!event.lateScan });
  React.useEffect(() => {
    setForm({ name: event.name, date: event.date, time: event.time, location: event.location });
    setFlags({ published: event.status !== 'draft', sales: event.status === 'active', lateScan: !!event.lateScan });
  }, [event.id]);

  const save = (patch) => {
    STORE.update(s => {
      const e = s.events.find(x => x.id === event.id);
      if (!e) return;
      Object.assign(e, patch);
    });
  };
  const onFieldBlur = () => save({ name: form.name, date: form.date, time: form.time, location: form.location });
  const toggle = (k, v) => {
    const nextFlags = { ...flags, [k]: v };
    setFlags(nextFlags);
    save({
      lateScan: nextFlags.lateScan,
      status: nextFlags.published ? (nextFlags.sales ? 'active' : 'active') : 'draft',
    });
  };
  const duplicate = () => {
    STORE.update(s => {
      const src = s.events.find(x => x.id === event.id);
      if (!src) return;
      s.events.unshift({ ...JSON.parse(JSON.stringify(src)), id: 'event-' + Date.now(), name: src.name + ' (copie)', status: 'draft', soldTickets: 0, scannedTickets: 0, revenue: '0', guestlist: 0 });
    });
    window.__toast && window.__toast('Eveniment duplicat','success');
  };
  const cancelEvent = () => {
    if (!confirm(`Anulezi „${event.name}"? Această acțiune îl mută în starea „past".`)) return;
    save({ status: 'past' });
    window.__toast && window.__toast('Eveniment anulat','info');
  };

  return (
    <>
      <div className="card elevated" style={{marginBottom:14}}>
        <div className="t-meta" style={{marginBottom:14}}>Detalii eveniment</div>
        <div style={{display:'flex', flexDirection:'column', gap:14}}>
          <div>
            <label className="label">Numele evenimentului</label>
            <input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} onBlur={onFieldBlur}/>
          </div>
          <div>
            <label className="label">Dată și oră</label>
            <div style={{display:'flex', gap:8}}>
              <input className="input" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} onBlur={onFieldBlur}/>
              <input className="input" value={form.time} onChange={e=>setForm({...form, time:e.target.value})} onBlur={onFieldBlur} style={{maxWidth:100}}/>
            </div>
          </div>
          <div>
            <label className="label">Locație</label>
            <input className="input" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} onBlur={onFieldBlur}/>
          </div>
        </div>
      </div>

      <div className="card elevated" style={{marginBottom:14}}>
        <div className="t-meta" style={{marginBottom:14}}>Poster eveniment</div>
        <div style={{display:'flex', gap:14, alignItems:'center'}}>
          <div className="event-poster" style={{backgroundImage:`url(${event.poster})`, width:80, height:'auto', aspectRatio:'4/5', flexShrink:0}}/>
          <div style={{flex:1}}>
            <button className="btn secondary" style={{padding:'10px 16px', fontSize:12, marginBottom:8}} onClick={()=>window.__toast && window.__toast('Upload poster — în lucru','info')}><Icon name="edit" size={12}/> Schimbă poster</button>
            <div className="t-muted" style={{fontSize:11}}>JPG sau PNG, min. 800×1000 px.</div>
          </div>
        </div>
      </div>

      <div className="card elevated" style={{marginBottom:14, padding:'4px 16px'}}>
        <Toggle lbl="Publicat" sub="Vizibil pe 2nite.ro și în aplicație" on={flags.published} onChange={(v)=>toggle('published', v)}/>
        <Toggle lbl="Vânzări active" sub="Permite cumpărarea de bilete" on={flags.sales} onChange={(v)=>toggle('sales', v)}/>
        <Toggle lbl="Scanare după ora startului" sub="Permite check-in cu întârziere" on={flags.lateScan} onChange={(v)=>toggle('lateScan', v)}/>
      </div>

      <div className="card" style={{marginBottom:14, padding:14, background:'rgba(239,68,68,0.06)', border:'1px solid rgba(239,68,68,0.2)'}}>
        <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#F87171', marginBottom:10}}>Zonă periculoasă</div>
        <button onClick={duplicate} className="btn secondary" style={{borderColor:'rgba(239,68,68,0.4)', color:'#F87171', padding:'10px 14px', fontSize:12, marginBottom:8}}>Duplică evenimentul</button>
        <button onClick={cancelEvent} className="btn secondary" style={{borderColor:'rgba(239,68,68,0.4)', color:'#F87171', padding:'10px 14px', fontSize:12}}>Anulează eveniment</button>
      </div>
    </>
  );
}

function Toggle({ lbl, sub, on: defaultOn, onChange }) {
  const [on, setOn] = React.useState(defaultOn);
  React.useEffect(() => { setOn(defaultOn); }, [defaultOn]);
  const toggle = () => { const next = !on; setOn(next); onChange && onChange(next); };
  return (
    <div className="list-row" style={{padding:'14px 0'}}>
      <div className="grow">
        <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em'}}>{lbl}</div>
        <div className="t-muted" style={{fontSize:11, marginTop:3}}>{sub}</div>
      </div>
      <button onClick={toggle} style={{width:42, height:24, borderRadius:999, background: on ? '#5B1EDC' : '#3F3F46', border:'none', cursor:'pointer', padding:2, position:'relative', transition:'background 200ms'}}>
        <div style={{width:20, height:20, borderRadius:'50%', background:'#fff', transform: on ? 'translateX(18px)' : 'translateX(0)', transition:'transform 200ms var(--ease-out)'}}/>
      </button>
    </div>
  );
}

Object.assign(window, { EventDetailScreen, Toggle });
