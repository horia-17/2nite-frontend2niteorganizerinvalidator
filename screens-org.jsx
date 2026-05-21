// screens-org.jsx — Org-level screens: Dashboard, Events, Marketing, Teams, Finance, OrgSettings, Profile

function OrgDashboard({ org, events, onOpenEvent, onScan, onSwitchOrg, onNotifications, onCreate, onAllEvents }) {
  const activeEvents = events.filter(e => e.status === 'active');
  const db = useDB();
  const [period, setPeriod] = React.useState('7d'); // '7d' | '30d' | 'custom'
  const [customOpen, setCustomOpen] = React.useState(false);
  const [range, setRange] = React.useState({ from: '', to: '' });

  const periodData = (() => {
    if (period === '30d') return { data: db.chart30d, labels: db.chartDays30, label: '30 zile' };
    if (period === 'custom' && range.from && range.to) {
      const days = Math.max(1, Math.min(60, Math.round((new Date(range.to) - new Date(range.from))/(1000*60*60*24)) + 1));
      const base = db.chart30d.concat(db.chart7d).concat(db.chart30d).slice(0, days);
      const labels = Array.from({length: days}, (_, i) => String(i+1));
      return { data: base.length ? base : db.chart7d, labels, label: `${range.from} → ${range.to}` };
    }
    return { data: db.chart7d, labels: db.chartDays, label: '7 zile' };
  })();
  const periodSum = periodData.data.reduce((a,b)=>a+b, 0);
  return (
    <div className="screen fade-in">
      <div className="top-bar">
        <button className="icon-btn" onClick={onSwitchOrg} style={{width:'auto', borderRadius:999, padding:'8px 12px 8px 8px', gap:8, background:'#131316'}}>
          <div style={{width:24, height:24, borderRadius:7, background:'linear-gradient(135deg,#5B1EDC,#A77BFF)', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <span style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:10, letterSpacing:'-0.02em', color:'#fff'}}>{org.logo}</span>
          </div>
          <span style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:11, color:'#fff', letterSpacing:'-0.01em', maxWidth:120, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{org.name}</span>
          <Icon name="down" size={12} color="#71717A"/>
        </button>
        <button className="icon-btn" onClick={onNotifications}><Icon name="bell" size={16}/></button>
      </div>

      <div className="screen-scroll" style={{padding: '6px 20px 24px'}}>
        <div style={{marginBottom:18}}>
          <div className="t-meta" style={{marginBottom:4}}>Salut, Lois</div>
          <h1 className="h-page" style={{marginBottom:6}}>Dashboard organizație</h1>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14}}>
          <Stat num="1.93M" suffix="RON" lbl="Venit total" delta="+12% vs sept" brand/>
          <Stat num="12" lbl="Evenimente active" delta="3 în această săptămână"/>
          <Stat num="2.874" lbl="Bilete vândute" delta="+187 azi"/>
          <Stat num="1.642" lbl="Comenzi" delta="+24 azi"/>
        </div>

        {/* Quick scan FAB-style action */}
        <button onClick={onScan} style={{
          width:'100%', background:'linear-gradient(135deg,#5B1EDC 0%,#8A38F5 100%)', border:'none',
          borderRadius:16, padding:'16px 18px', display:'flex', alignItems:'center', gap:14, cursor:'pointer',
          boxShadow:'0 8px 30px rgba(91,30,220,0.4)', marginBottom:18, textAlign:'left'
        }}>
          <div style={{width:46, height:46, borderRadius:12, background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
            <Icon name="qrcode" size={22} color="#fff"/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff', letterSpacing:'-0.01em'}}>Scanează bilete</div>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'rgba(255,255,255,0.75)', marginTop:2}}>Beach, Please! începe în 2 zile</div>
          </div>
          <Icon name="chevron" size={18} color="#fff"/>
        </button>

        {/* Sales chart */}
        <div className="card elevated" style={{marginBottom:18}}>
          <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:14, gap:8}}>
            <div style={{minWidth:0}}>
              <div className="t-meta" style={{marginBottom:3}}>Vânzări — {periodData.label}</div>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:22, color:'#fff', letterSpacing:'-0.02em'}}>{(periodSum * 200).toLocaleString('ro-RO')} <span style={{fontSize:11, color:'#71717A', fontWeight:600}}>RON</span></div>
            </div>
            <div style={{display:'flex', gap:4, flexShrink:0}}>
              <button className={`btn small ${period==='7d'?'active':''}`} style={{padding:'5px 10px', fontSize:10}} onClick={()=>setPeriod('7d')}>7Z</button>
              <button className={`btn small ${period==='30d'?'active':''}`} style={{padding:'5px 10px', fontSize:10}} onClick={()=>setPeriod('30d')}>30Z</button>
              <button className={`btn small ${period==='custom'?'active':''}`} style={{padding:'5px 10px', fontSize:10}} onClick={()=>setCustomOpen(true)}>Custom</button>
            </div>
          </div>
          <BarChart data={periodData.data} labels={periodData.labels}/>
        </div>

        <CustomRangeSheet open={customOpen} onClose={()=>setCustomOpen(false)} initial={range} onApply={(r)=>{ setRange(r); setPeriod('custom'); setCustomOpen(false); }}/>

        {/* Active events */}
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12}}>
          <div className="h-section">Evenimente active</div>
          <button onClick={onAllEvents} style={{background:'transparent', border:'none', color:'#A77BFF', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:12, cursor:'pointer', letterSpacing:'-0.01em'}}>Vezi toate</button>
        </div>

        <div style={{display:'flex', flexDirection:'column', gap:10, marginBottom:18}}>
          {activeEvents.slice(0,2).map(e => (
            <EventCard key={e.id} event={e} onOpen={onOpenEvent} onScan={onScan}/>
          ))}
        </div>

        <button onClick={onCreate} style={{width:'100%', background:'#131316', border:'1px dashed #3F3F46', borderRadius:14, padding:'16px', display:'flex', alignItems:'center', justifyContent:'center', gap:8, color:'#A1A1AA', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, cursor:'pointer', letterSpacing:'-0.01em'}}>
          <Icon name="plus" size={16}/> Listează un eveniment nou
        </button>
      </div>
    </div>
  );
}

function EventsListScreen({ events, onOpen, onScan, onCreate }) {
  const [filter, setFilter] = React.useState('all');
  const [q, setQ] = React.useState('');
  const filters = [
    { id: 'all', lbl: 'Toate' },
    { id: 'active', lbl: 'Active' },
    { id: 'past', lbl: 'Trecute' },
    { id: 'draft', lbl: 'Draft' },
  ];
  const filtered = events
    .filter(e => filter === 'all' ? true : e.status === filter)
    .filter(e => q ? e.name.toLowerCase().includes(q.toLowerCase()) : true);

  return (
    <div className="screen fade-in">
      <div className="top-bar">
        <h1 className="h-page" style={{fontSize:24, margin:0}}>Evenimente</h1>
        <button className="icon-btn" onClick={onCreate} style={{background:'#5B1EDC', borderColor:'#5B1EDC'}}><Icon name="plus" size={18}/></button>
      </div>

      <div style={{padding:'8px 20px 0'}}>
        <div style={{position:'relative'}}>
          <input className="input" placeholder="Caută eveniment..." value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:38, fontSize:13}}/>
          <div style={{position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#71717A', pointerEvents:'none'}}><Icon name="search" size={16} color="#71717A"/></div>
        </div>
      </div>

      <div className="tab-strip">
        {filters.map(f => (
          <button key={f.id} className={filter===f.id ? 'active' : ''} onClick={()=>setFilter(f.id)}>{f.lbl}</button>
        ))}
      </div>

      <div className="screen-scroll" style={{padding:'4px 20px 24px'}}>
        {filtered.length === 0 ? (
          <div style={{padding:'60px 20px', textAlign:'center'}}>
            <Icon name="calendar" size={36} color="#3F3F46"/>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#A1A1AA', marginTop:14}}>Niciun eveniment</div>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:12, color:'#71717A', marginTop:4}}>Schimbă filtrul sau caută alt termen.</div>
          </div>
        ) : (
          <div style={{display:'flex', flexDirection:'column', gap:10}}>
            {filtered.map(e => <EventCard key={e.id} event={e} onOpen={onOpen} onScan={onScan}/>)}
          </div>
        )}
      </div>
    </div>
  );
}

function MarketingScreen({ onOpenEvent, events }) {
  return (
    <div className="screen fade-in">
      <TopBar title=""/>
      <div className="screen-scroll" style={{padding:'0 20px 24px'}}>
        <h1 className="h-page" style={{marginBottom:8}}>Clienți</h1>
        <p className="t-muted" style={{marginBottom:18}}>Toți clienții care au cumpărat bilete prin organizația ta. Exportă lista oricând.</p>
        <ClientsPanel/>
      </div>
    </div>
  );
}

function InvitesPanel({ onOpen }) {
  const db = useDB();
  return (
    <>
      <div className="card elevated" style={{marginBottom:14, padding:16, textAlign:'center'}}>
        <div style={{width:48, height:48, borderRadius:12, background:'rgba(91,30,220,0.18)', display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:10}}>
          <Icon name="ticket" size={20} color="#A77BFF"/>
        </div>
        <div className="h-section" style={{marginBottom:6}}>Trimite invitații</div>
        <p className="t-muted" style={{fontSize:12, marginBottom:14, lineHeight:1.5}}>Acces gratuit pentru oamenii din echipa ta, parteneri sau VIP. Vor primi biletul direct pe email.</p>
        <button className="btn primary" onClick={onOpen}><Icon name="plus" size={14}/> Trimite invitație</button>
      </div>

      <div className="t-meta" style={{marginBottom:10, padding:'0 4px'}}>Invitații trimise recent</div>
      <div className="card elevated" style={{padding:'4px 16px'}}>
        {db.guests.slice(0,5).map((g,i) => (
          <div key={g.name} className="list-row" style={{borderColor: i === 4 ? 'transparent' : '#1f1f23'}}>
            <div style={{width:32, height:32, borderRadius:'50%', background: g.scanned ? 'rgba(34,197,94,0.15)' : '#1f1f23', display:'flex', alignItems:'center', justifyContent:'center'}}>
              {g.scanned ? <Icon name="check" size={14} color="#22C55E"/> : <Icon name="clock" size={14} color="#71717A"/>}
            </div>
            <div className="grow">
              <div className="title">{g.name}</div>
              <div className="sub">{g.contact}</div>
            </div>
            <span className={`badge ${g.scanned ? 'success' : 'neutral'}`}>{g.scanned ? 'Folosit' : 'Trimis'}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function NotifsPanel({ onOpen }) {
  return (
    <>
      <div className="card elevated" style={{marginBottom:14, padding:16, textAlign:'center'}}>
        <div style={{width:48, height:48, borderRadius:12, background:'rgba(91,30,220,0.18)', display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:10}}>
          <Icon name="bell" size={20} color="#A77BFF"/>
        </div>
        <div className="h-section" style={{marginBottom:6}}>Notificări clienți</div>
        <p className="t-muted" style={{fontSize:12, marginBottom:14, lineHeight:1.5}}>Trimite email tuturor clienților care au cumpărat bilete: schimbări de program, info despre intrare, mulțumiri post-eveniment.</p>
        <button className="btn primary" onClick={onOpen}><Icon name="plus" size={14}/> Notificare nouă</button>
      </div>

      <div className="t-meta" style={{marginBottom:10, padding:'0 4px'}}>Notificări trimise</div>
      <div className="card elevated" style={{padding:'4px 16px'}}>
        {[
          { subj:'Update important program', sent:'248 clienți', date:'ieri, 14:22' },
          { subj:'Reamintire — eveniment în 3 zile', sent:'212 clienți', date:'8 dec, 10:00' },
          { subj:'Detalii intrare și parcare', sent:'168 clienți', date:'2 dec, 16:45' },
        ].map((n,i,arr) => (
          <div key={i} className="list-row" style={{borderColor: i === arr.length-1 ? 'transparent' : '#1f1f23'}}>
            <div style={{width:32, height:32, borderRadius:8, background:'#1f1f23', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <Icon name="bell" size={14} color="#A1A1AA"/>
            </div>
            <div className="grow">
              <div className="title">{n.subj}</div>
              <div className="sub">{n.sent} · {n.date}</div>
            </div>
            <Icon name="chevron" size={14} color="#52525B"/>
          </div>
        ))}
      </div>
    </>
  );
}

function ClientsPanel() {
  const db = useDB();
  const [q, setQ] = React.useState('');
  const list = db.clients.filter(c => q ? (c.name + c.email).toLowerCase().includes(q.toLowerCase()) : true);
  return (
    <>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14}}>
        <Stat num={db.clients.length} lbl="Clienți unici"/>
        <Stat num={db.clients.reduce((a,c)=>a+c.tickets,0)} lbl="Bilete cumpărate" brand/>
      </div>

      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <div style={{position:'relative', flex:1}}>
          <input className="input" placeholder="Caută client..." value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:38, fontSize:13}}/>
          <div style={{position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#71717A', pointerEvents:'none'}}><Icon name="search" size={16}/></div>
        </div>
        <button className="btn small" style={{padding:'12px 14px'}} onClick={()=>downloadCsv('clienti.csv', list)}><Icon name="download" size={14}/></button>
      </div>

      <button className="btn primary" style={{padding:'14px 16px', fontSize:13, marginBottom:14}} onClick={()=>downloadCsv('clienti.csv', list)}>
        <Icon name="download" size={14}/> Export CSV ({list.length} clienți)
      </button>

      <div className="card elevated" style={{padding:'4px 16px'}}>
        {list.map((c, i) => (
          <div key={c.email} className="list-row" style={{borderColor: i === list.length-1 ? 'transparent' : '#1f1f23'}}>
            <div className="avatar">{c.name.split(' ').map(s=>s[0]).join('').slice(0,2)}</div>
            <div className="grow">
              <div className="title">{c.name}</div>
              <div className="sub">{c.email} · {c.tickets} bilete</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>{c.total} <span style={{fontSize:9, color:'#71717A'}}>RON</span></div>
              <div className="t-meta" style={{fontSize:9, marginTop:2}}>{c.lastOrder}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ProfileScreen({ user, org, onSwitchOrg, onLogout, onGo }) {
  return (
    <div className="screen fade-in">
      <TopBar title=""/>
      <div className="screen-scroll" style={{padding:'0 20px 24px'}}>
        <h1 className="h-page" style={{marginBottom:18}}>Profil</h1>

        <div className="card elevated" style={{display:'flex', alignItems:'center', gap:14, marginBottom:18, cursor:'pointer'}} onClick={()=>onGo && onGo('editProfile')}>
          <div className="avatar" style={{width:56, height:56, fontSize:18}}>{user.initials}</div>
          <div style={{flex:1, minWidth:0}}>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:16, color:'#fff', letterSpacing:'-0.01em'}}>{user.name}</div>
            <div className="t-muted" style={{fontSize:12}}>{user.email}</div>
          </div>
          <button className="icon-btn"><Icon name="edit" size={16}/></button>
        </div>

        <div className="card elevated" style={{marginBottom:18, padding:'4px 16px'}}>
          <Row icon="users" lbl="Organizația activă" right={<><span style={{color:'#fff', fontWeight:600, fontSize:12}}>{org.name}</span><Icon name="chevron" size={14} color="#52525B"/></>} onClick={onSwitchOrg}/>
          <Row icon="settings" lbl="Setări organizație" right={<Icon name="chevron" size={14} color="#52525B"/>} onClick={()=>onGo && onGo('orgSettings')}/>
          <Row icon="wallet" lbl="Finanțe" right={<Icon name="chevron" size={14} color="#52525B"/>} onClick={()=>onGo && onGo('finance')}/>
          <Row icon="users" lbl="Echipă" right={<><span className="badge neutral">5</span><Icon name="chevron" size={14} color="#52525B"/></>} onClick={()=>onGo && onGo('team')}/>
        </div>

        <div className="card elevated" style={{marginBottom:18, padding:'4px 16px'}}>
          <Row icon="bell" lbl="Notificări" right={<Icon name="chevron" size={14} color="#52525B"/>} onClick={()=>onGo && onGo('notifSettings')}/>
          <Row icon="fingerprint" lbl="Securitate" right={<Icon name="chevron" size={14} color="#52525B"/>} onClick={()=>onGo && onGo('security')}/>
          <Row icon="alert" lbl="Suport" right={<Icon name="chevron" size={14} color="#52525B"/>} onClick={()=>onGo && onGo('support')}/>
        </div>

        <button onClick={onLogout} style={{width:'100%', background:'#131316', border:'1px solid #1f1f23', borderRadius:14, padding:'14px', display:'flex', alignItems:'center', justifyContent:'center', gap:10, color:'#F87171', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, cursor:'pointer'}}>
          <Icon name="logout" size={16}/> Logout
        </button>

        <div style={{textAlign:'center', marginTop:24, fontFamily:'var(--font-secondary)', fontSize:11, color:'#52525B'}}>
          2nite Organizer · v2.1.0
        </div>
      </div>
    </div>
  );
}

function Row({ icon, lbl, right, onClick }) {
  return (
    <div onClick={onClick} className="list-row" style={{cursor: onClick ? 'pointer' : 'default', alignItems:'center', padding:'14px 0'}}>
      <div style={{width:32, height:32, borderRadius:8, background:'#1f1f23', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
        <Icon name={icon} size={16} color="#A1A1AA"/>
      </div>
      <div className="grow" style={{fontFamily:'var(--font-primary)', fontWeight:600, fontSize:13, color:'#fff', letterSpacing:'-0.01em'}}>{lbl}</div>
      {right && <div style={{display:'flex', alignItems:'center', gap:8}}>{right}</div>}
    </div>
  );
}

function TeamScreen({ onBack, onInvite }) {
  const db = useDB();
  const [open, setOpen] = React.useState(false);
  const openAdd = () => setOpen(true);
  const remove = (email) => STORE.update(s => { s.team = s.team.filter(m => m.email !== email); });
  return (
    <div className="screen fade-in">
      <TopBar title="Echipa" sub="2NITE Media S.R.L." onBack={onBack} right={<button className="icon-btn" onClick={openAdd} style={{background:'#5B1EDC', borderColor:'#5B1EDC'}}><Icon name="plus" size={16}/></button>}/>

      <div className="screen-scroll" style={{padding:'4px 20px 24px'}}>
        <div className="card elevated" style={{marginBottom:18}}>
          <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:14}}>
            <div style={{width:38, height:38, borderRadius:10, background:'rgba(91,30,220,0.18)', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <Icon name="users" size={18} color="#A77BFF"/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff'}}>5 membri activi</div>
              <div className="t-muted" style={{fontSize:11}}>1 invitație în așteptare</div>
            </div>
          </div>
          <button className="btn primary" onClick={openAdd} style={{padding:'12px 18px', fontSize:13, borderRadius:12}}>
            <Icon name="plus" size={14}/> Adaugă membru
          </button>
        </div>

        <div className="t-meta" style={{marginBottom:10, padding:'0 4px'}}>Toți membrii</div>

        <div className="card elevated" style={{padding:'4px 16px'}}>
          {db.team.map((m,i) => (
            <div key={m.email} className="list-row" style={{borderColor: i === db.team.length-1 ? 'transparent' : '#1f1f23'}}>
              <div className="avatar">{m.initials}</div>
              <div className="grow">
                <div className="title">{m.name}</div>
                <div className="sub">{m.email}</div>
              </div>
              <div style={{display:'flex', alignItems:'center', gap:6}}>
                <div style={{display:'flex', flexDirection:'column', alignItems:'flex-end', gap:4}}>
                  <span className="badge info">{m.role}</span>
                  {m.status === 'invited' && <span className="badge warn">Invitat</span>}
                </div>
                {m.role !== 'Owner' && (
                  <button onClick={()=>{ if (confirm(`Elimini ${m.name} din echipă?`)) { remove(m.email); window.__toast && window.__toast('Membru eliminat','success'); } }} style={{background:'transparent', border:'none', color:'#71717A', cursor:'pointer', padding:6, marginLeft:4}}>
                    <Icon name="trash" size={14}/>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <AddStaffSheet open={open} onClose={()=>setOpen(false)} onSend={(payload)=>{
        STORE.update(s => {
          const initials = (payload.email || 'NX').split(/[@.]/)[0].slice(0,2).toUpperCase();
          s.team.push({ name: payload.email.split('@')[0], email: payload.email, role: payload.role, status:'invited', initials });
        });
        setOpen(false);
        window.__toast && window.__toast('Invitație trimisă','success');
      }}/>
    </div>
  );
}

function FinanceScreen({ onBack }) {
  const db = useDB();
  return (
    <div className="screen fade-in">
      <TopBar title="Finanțe" sub="2NITE Media S.R.L." onBack={onBack} right={<button className="icon-btn" onClick={()=>downloadCsv('finante.csv', db.payouts)}><Icon name="download" size={16}/></button>}/>

      <div className="screen-scroll" style={{padding:'4px 20px 24px'}}>
        {/* Balance card */}
        <div className="card" style={{background:'linear-gradient(135deg, #5B1EDC 0%, #2a0a6e 100%)', border:'none', padding:20, marginBottom:14}}>
          <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'rgba(255,255,255,0.7)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em'}}>Sold disponibil</div>
          <div style={{fontFamily:'var(--font-primary)', fontWeight:900, fontSize:32, color:'#fff', letterSpacing:'-0.02em', marginTop:6, lineHeight:1}}>87.241 <span style={{fontSize:14, opacity:0.6, fontWeight:600}}>RON</span></div>
          <div style={{display:'flex', gap:12, marginTop:18, paddingTop:18, borderTop:'1px solid rgba(255,255,255,0.15)'}}>
            <div>
              <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.6)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600}}>În așteptare</div>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:15, color:'#fff', marginTop:3}}>12.420 <span style={{fontSize:10, opacity:0.7}}>RON</span></div>
            </div>
            <div style={{width:1, background:'rgba(255,255,255,0.15)'}}/>
            <div>
              <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.6)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600}}>Comisioane</div>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:15, color:'#fff', marginTop:3}}>3.184 <span style={{fontSize:10, opacity:0.7}}>RON</span></div>
            </div>
          </div>
          <button className="btn" style={{background:'#fff', color:'#000', borderRadius:12, padding:'12px 16px', marginTop:18, fontSize:13, width:'100%'}} onClick={()=>{
            STORE.update(s => { s.payouts.unshift({ date: new Date().toLocaleDateString('ro-RO', {weekday:'short', day:'numeric', month:'short'}), sum: 87241, status:'pending' }); });
            window.__toast && window.__toast('Cerere payout trimisă','success');
          }}>
            Solicită payout
          </button>
        </div>

        <div className="card elevated" style={{marginBottom:14}}>
          <div className="t-meta" style={{marginBottom:8}}>Venit pe lună</div>
          <BarChart data={[120, 85, 145, 178, 95, 215, 290]} labels={['Mar','Apr','Mai','Iun','Iul','Aug','Sept']}/>
        </div>

        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10}}>
          <div className="h-section">Istoric payout-uri</div>
          <button onClick={()=>downloadCsv('payouts.csv', db.payouts)} style={{background:'transparent', border:'none', color:'#A77BFF', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:12, cursor:'pointer'}}>Export CSV</button>
        </div>

        <div className="card elevated" style={{padding:'4px 16px', marginBottom:14}}>
          {db.payouts.map((p,i) => (
            <div key={i} className="list-row" style={{borderColor: i === db.payouts.length-1 ? 'transparent' : '#1f1f23'}}>
              <div style={{width:32, height:32, borderRadius:8, background: p.status === 'paid' ? 'rgba(34,197,94,0.12)' : 'rgba(245,158,11,0.12)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                <Icon name={p.status === 'paid' ? 'check' : 'clock'} size={14} color={p.status === 'paid' ? '#22C55E' : '#F59E0B'}/>
              </div>
              <div className="grow">
                <div className="title">{p.date}</div>
                <div className="sub">Către IBAN RO45 BTRL ····3210</div>
              </div>
              <div style={{textAlign:'right'}}>
                <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>{p.sum.toLocaleString('ro-RO')}</div>
                <div className="t-meta" style={{fontSize:9, marginTop:2}}>RON</div>
              </div>
            </div>
          ))}
        </div>

        <div className="card elevated" style={{padding:'14px 16px'}}>
          <div style={{display:'flex', alignItems:'center', gap:10}}>
            <div style={{width:42, height:28, borderRadius:5, background:'#635BFF', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
              <span style={{fontFamily:'var(--font-secondary)', fontWeight:700, fontSize:10, color:'#fff', letterSpacing:'-0.02em'}}>stripe</span>
            </div>
            <div style={{flex:1}}>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>Stripe conectat</div>
              <div className="t-muted" style={{fontSize:11}}>Plățile sunt procesate prin Stripe.</div>
            </div>
            <span className="badge success dot">Activ</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrgSettingsScreen({ onBack }) {
  return (
    <div className="screen fade-in">
      <TopBar title="Setări organizație" onBack={onBack}/>
      <div className="screen-scroll" style={{padding:'4px 20px 24px'}}>
        <div className="card elevated" style={{marginBottom:18}}>
          <div className="t-meta" style={{marginBottom:14}}>Date juridice</div>
          <KV k="Entitate juridică" v="2NITE MEDIA S.R.L."/>
          <KV k="Tip entitate" v="Societate cu răspundere limitată"/>
          <KV k="CUI" v="RO 43217842"/>
          <KV k="Reg. Comerț" v="J40/12842/2022"/>
          <KV k="Sediu" v="Str. Calea Victoriei nr. 21, București"/>
          <KV k="Verificare" v={<span className="badge success dot">Verificată</span>}/>
        </div>

        <div className="card elevated" style={{marginBottom:18}}>
          <div className="t-meta" style={{marginBottom:14}}>Contact public</div>
          <KV k="Email" v="hello@2nite.ro"/>
          <KV k="Telefon" v="+40 213 884 421"/>
          <KV k="Website" v="2nite.ro"/>
        </div>

        <div className="card elevated" style={{marginBottom:18}}>
          <div className="t-meta" style={{marginBottom:14}}>Cont bancar</div>
          <div style={{display:'flex', alignItems:'center', gap:12, padding:'10px 12px', background:'#1d1d22', borderRadius:10}}>
            <div style={{width:36, height:24, borderRadius:4, background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-primary)', fontWeight:800, fontSize:9, color:'#0a0a0b', letterSpacing:'-0.02em'}}>BT</div>
            <div style={{flex:1, minWidth:0}}>
              <div style={{fontFamily:'var(--font-secondary)', fontWeight:600, fontSize:12, color:'#fff'}}>BANCA TRANSILVANIA</div>
              <div className="t-muted" style={{fontSize:11, fontFamily:'var(--font-mono)'}}>RO45 BTRL 0042 ···· 3210</div>
            </div>
            <button onClick={()=>window.__toast && window.__toast('IBAN-ul se editează din Stripe Connect','info')} style={{background:'transparent', border:'none', color:'#A77BFF', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:11, cursor:'pointer'}}>Editează</button>
          </div>
        </div>

        <button className="btn secondary" style={{marginBottom:10}} onClick={()=>window.__toast && window.__toast('Documente generate — verifică emailul','success')}>
          <Icon name="download" size={14}/> Descarcă documente fiscale
        </button>
      </div>
    </div>
  );
}

function KV({ k, v }) {
  return (
    <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'7px 0', borderBottom:'1px solid #1f1f23', gap:10}}>
      <span style={{fontFamily:'var(--font-secondary)', fontSize:12, color:'#71717A', fontWeight:500}}>{k}</span>
      <span style={{fontFamily:'var(--font-secondary)', fontSize:12, color:'#fff', fontWeight:600, textAlign:'right', minWidth:0, overflow:'hidden', textOverflow:'ellipsis'}}>{v}</span>
    </div>
  );
}

function CustomRangeSheet({ open, onClose, initial, onApply }) {
  const today = new Date().toISOString().slice(0,10);
  const weekAgo = new Date(Date.now() - 6*24*3600*1000).toISOString().slice(0,10);
  const [from, setFrom] = React.useState(initial?.from || weekAgo);
  const [to, setTo] = React.useState(initial?.to || today);
  React.useEffect(() => { if (open) { setFrom(initial?.from || weekAgo); setTo(initial?.to || today); } }, [open]);
  if (!open) return null;
  const valid = from && to && new Date(from) <= new Date(to);
  return (
    <Sheet open={true} onClose={onClose} title="Perioadă personalizată">
      <div style={{display:'flex', flexDirection:'column', gap:14, paddingBottom:14}}>
        <p className="t-muted" style={{marginTop:0, marginBottom:0}}>Alege intervalul pentru care vrei să vezi vânzările. Maxim 60 de zile.</p>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
          <div><label className="label">De la</label><input className="input" type="date" value={from} onChange={e=>setFrom(e.target.value)} max={to}/></div>
          <div><label className="label">Până la</label><input className="input" type="date" value={to} onChange={e=>setTo(e.target.value)} min={from} max={today}/></div>
        </div>
        <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
          {[
            { lbl:'Azi', days: 0 },
            { lbl:'7 zile', days: 6 },
            { lbl:'14 zile', days: 13 },
            { lbl:'30 zile', days: 29 },
          ].map(p => (
            <button key={p.lbl} className="btn small" style={{padding:'8px 12px', fontSize:11}} onClick={()=>{
              const t = new Date();
              const f = new Date(Date.now() - p.days*24*3600*1000);
              setFrom(f.toISOString().slice(0,10));
              setTo(t.toISOString().slice(0,10));
            }}>{p.lbl}</button>
          ))}
        </div>
        <button className="btn primary" disabled={!valid} style={!valid ? {opacity:0.5} : null} onClick={()=>onApply({ from, to })}>Aplică interval</button>
      </div>
    </Sheet>
  );
}

function downloadCsv(filename, rows) {
  if (!rows || rows.length === 0) {
    window.__toast && window.__toast('Nimic de exportat','info');
    return;
  }
  const keys = Object.keys(rows[0]);
  const escape = (v) => `"${String(v ?? '').replace(/"/g,'""')}"`;
  const csv = [keys.join(','), ...rows.map(r => keys.map(k => escape(r[k])).join(','))].join('\n');
  const blob = new Blob([csv], { type:'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
  window.__toast && window.__toast(`Exportat ${rows.length} rânduri`,'success');
}

Object.assign(window, { OrgDashboard, EventsListScreen, MarketingScreen, ProfileScreen, TeamScreen, FinanceScreen, OrgSettingsScreen, InvitesPanel, NotifsPanel, ClientsPanel, KV, Row, CustomRangeSheet, downloadCsv });
