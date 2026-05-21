// app.jsx — Main App: routing, frame, launcher

function App({ onRouteChange }) {
  const db = useDB();
  const [route, setRoute] = React.useState('login');
  const [tab, setTab] = React.useState('home');
  const [orgId, setOrgId] = React.useState(null);
  const [eventId, setEventId] = React.useState('beach-please');
  const [eventTab, setEventTab] = React.useState('overview');
  const [toast, setToast] = React.useState(null);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [newOrgOpen, setNewOrgOpen] = React.useState(false);

  const org = db.orgs.find(o => o.id === orgId) || db.orgs[0];
  const event = db.events.find(e => e.id === eventId) || db.events[0];

  const goto = (r, opts = {}) => {
    setRoute(r);
    if (opts.tab) setTab(opts.tab);
    if (opts.eventId) setEventId(opts.eventId);
    if (opts.eventTab) setEventTab(opts.eventTab);
    onRouteChange && onRouteChange(r, opts.eventTab !== undefined ? opts.eventTab : eventTab);
  };

  React.useEffect(() => { onRouteChange && onRouteChange(route, eventTab); }, []);

  const showToast = (msg, kind = 'success') => {
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 2200);
  };

  // Expose globally so deep components (sheets) can fire toasts
  window.__goto = (r, opts) => goto(r, opts);
  window.__toast = showToast;

  const onLogin = () => goto('orgs');
  const onPickOrg = (id) => { setOrgId(id); goto('home', {tab:'home'}); };
  const onLogout = () => { setOrgId(null); goto('login'); };
  const onOpenEvent = (id) => { setEventId(id); goto('event', {eventTab:'overview'}); };
  const onPickScanEvent = (id) => { setEventId(id); goto('scanner'); };
  const onScanEvent = (id) => { if (id) { setEventId(id); goto('scanner'); } else { goto('chooseScan'); } };
  const onNav = (id) => {
    setTab(id);
    if (id === 'home') goto('home', {tab:'home'});
    else if (id === 'events') goto('events', {tab:'events'});
    else if (id === 'finance') goto('finance', {tab:'finance'});
    else if (id === 'profile') goto('profile', {tab:'profile'});
  };

  const showBottomNav = ['home','events','finance','profile'].includes(route);

  let content = null;
  if (route === 'login') content = <LoginScreen onLogin={onLogin} onRegister={()=>goto('register')} onForgot={()=>goto('forgot')}/>;
  else if (route === 'register') content = <OrganizerOnboardingScreen onBack={()=>goto('login')} onDone={()=>{ showToast('Cont creat — bine ai venit!'); onLogin(); }}/>;
  else if (route === 'forgot') content = <ForgotScreen onBack={()=>goto('login')} onSent={()=>{ showToast('Email trimis'); goto('login'); }}/>;
  else if (route === 'orgs') content = <OrgPickerScreen orgs={db.orgs} onPick={onPickOrg} onCreate={()=>setNewOrgOpen(true)}/>;
  else if (route === 'home') content = <OrgDashboard org={org} events={db.events} onOpenEvent={onOpenEvent} onScan={()=>onScanEvent()} onSwitchOrg={()=>goto('orgs')} onNotifications={()=>setNotifOpen(true)} onCreate={()=>goto('createEvent')} onAllEvents={()=>onNav('events')}/>;
  else if (route === 'events') content = <EventsListScreen events={db.events} onOpen={onOpenEvent} onScan={onScanEvent} onCreate={()=>goto('createEvent')}/>;
  else if (route === 'marketing') content = <MarketingScreen events={db.events} onOpenEvent={onOpenEvent}/>;
  else if (route === 'profile') content = <ProfileScreen user={db.user} org={org} onSwitchOrg={()=>goto('orgs')} onLogout={onLogout} onGo={(id)=>goto(id)}/>;
  else if (route === 'team') content = <TeamScreen onBack={()=>goto('profile')} onInvite={()=>showToast('Invitație trimisă','success')}/>;
  else if (route === 'finance') content = <FinanceScreen onBack={tab === 'finance' ? null : ()=>goto('profile')}/>;
  else if (route === 'orgSettings') content = <OrgSettingsScreen onBack={()=>goto('profile')}/>;
  else if (route === 'editProfile') content = <EditProfileScreen user={db.user} onBack={()=>goto('profile')} onSave={()=>{ showToast('Profil actualizat'); goto('profile'); }}/>;
  else if (route === 'notifSettings') content = <NotifSettingsScreen onBack={()=>goto('profile')}/>;
  else if (route === 'security') content = <SecurityScreen onBack={()=>goto('profile')} onChanged={()=>{ showToast('Parolă schimbată'); goto('profile'); }}/>;
  else if (route === 'support') content = <SupportScreen onBack={()=>goto('profile')}/>;
  else if (route === 'createEvent') content = <CreateEventScreen onBack={()=>goto(tab === 'events' ? 'events' : 'home')} onCreated={()=>{ showToast('Eveniment publicat'); goto(tab === 'events' ? 'events' : 'home'); }}/>;
  else if (route === 'chooseScan') content = <ChooseScanEventScreen events={db.events} onClose={()=>goto(tab === 'events' ? 'events' : 'home')} onPick={onPickScanEvent}/>;
  else if (route === 'scanner') content = <ScannerScreen event={event} onClose={()=>goto('home',{tab:'home'})}/>;
  else if (route === 'event') content = <EventDetailScreen event={event} onBack={()=>goto('events',{tab:'events'})} onScan={onScanEvent} initialTab={eventTab}/>;

  return (
    <div className="app-root">
      <div style={{position:'absolute', inset:0, display:'flex', flexDirection:'column', background:'#000'}}>
        <div style={{flex:1, position:'relative', overflow:'hidden'}}>
          {content}
          {toast && <Toast kind={toast.kind}>{toast.msg}</Toast>}
          {notifOpen && (
            <Sheet open={notifOpen} onClose={()=>setNotifOpen(false)} title="Notificări">
              <NotificationsList/>
            </Sheet>
          )}
          {newOrgOpen && (
            <NewOrgSheet
              onClose={()=>setNewOrgOpen(false)}
              onCreate={(o)=>{
                const id = 'org-' + Date.now();
                STORE.update(s => { s.orgs.push({ ...o, id, role:'Owner', stats:{events:0, revenue:'0'} }); });
                setNewOrgOpen(false);
                setOrgId(id);
                showToast('Organizație creată');
                goto('home', {tab:'home'});
              }}
            />
          )}
        </div>
        {showBottomNav && <BottomNav active={tab} onNav={onNav} onScan={()=>onScanEvent()}/>}
      </div>
    </div>
  );
}

function NotificationsList() {
  const items = [
    { icon:'check', kind:'success', title:'Nou check-in', body:'Andrei Popescu a fost scanat la intrare.', time:'acum 12s'},
    { icon:'wallet', kind:'info', title:'Payout procesat', body:'8.421 RON au fost transferați către contul BT.', time:'azi, 10:42'},
    { icon:'warning', kind:'warn', title:'Bilet duplicat', body:'Cod BP-2024-4019 scanat de două ori.', time:'ieri, 22:18'},
    { icon:'users', kind:'info', title:'Membru nou', body:'Mihnea Negut a acceptat invitația ca Scanner.', time:'ieri, 11:02'},
    { icon:'ticket', kind:'success', title:'10 bilete vândute', body:'Beach, Please! — 312 bilete în total.', time:'2 zile'},
  ];
  return (
    <div style={{padding:'4px 0'}}>
      {items.map((n,i) => (
        <div key={i} style={{display:'flex', gap:12, padding:'14px 0', borderBottom: i === items.length-1 ? 'none' : '1px solid #1f1f23'}}>
          <div style={{width:36, height:36, borderRadius:10, background: n.kind === 'success' ? 'rgba(34,197,94,0.15)' : n.kind === 'warn' ? 'rgba(245,158,11,0.15)' : 'rgba(91,30,220,0.18)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
            <Icon name={n.icon} size={16} color={n.kind === 'success' ? '#22C55E' : n.kind === 'warn' ? '#F59E0B' : '#A77BFF'}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em'}}>{n.title}</div>
            <div className="t-muted" style={{fontSize:11, marginTop:3, lineHeight:1.4}}>{n.body}</div>
            <div className="t-meta" style={{fontSize:9, marginTop:5}}>{n.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ============== PROFILE SUB-SCREENS ==============
function EditProfileScreen({ user, onBack, onSave }) {
  const [form, setForm] = React.useState({ name: user.name, email: user.email, phone: user.phone });
  React.useEffect(() => { setForm({ name: user.name, email: user.email, phone: user.phone }); }, [user.name, user.email, user.phone]);
  const save = () => {
    STORE.update(s => {
      s.user.name = form.name;
      s.user.email = form.email;
      s.user.phone = form.phone;
      s.user.initials = form.name.split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase() || s.user.initials;
    });
    onSave && onSave();
  };
  return (
    <div className="screen fade-in">
      <TopBar title="Editare profil" onBack={onBack}/>
      <div className="screen-scroll" style={{padding:'0 20px 24px'}}>
        <div style={{textAlign:'center', marginBottom:20}}>
          <div className="avatar" style={{width:80, height:80, fontSize:24, margin:'0 auto 10px'}}>{user.initials}</div>
          <button className="btn small">Schimbă poza</button>
        </div>
        <div className="card elevated">
          <div style={{display:'flex', flexDirection:'column', gap:14}}>
            <div><label className="label">Nume complet</label><input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/></div>
            <div><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/></div>
            <div><label className="label">Telefon</label><input className="input" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})}/></div>
          </div>
        </div>
        <button className="btn primary" style={{marginTop:18}} onClick={save}>Salvează</button>
      </div>
    </div>
  );
}

function NotifSettingsScreen({ onBack }) {
  return (
    <div className="screen fade-in">
      <TopBar title="Notificări" onBack={onBack}/>
      <div className="screen-scroll" style={{padding:'0 20px 24px'}}>
        <div className="card elevated" style={{padding:'4px 16px', marginBottom:14}}>
          <div className="t-meta" style={{padding:'12px 0 6px'}}>Push</div>
          <Toggle lbl="Bilete vândute" sub="Notificare la fiecare comandă" on={true}/>
          <Toggle lbl="Check-in la eveniment" sub="Notificare când începe scanarea" on={true}/>
          <Toggle lbl="Payout procesat" sub="Notificare când banii ajung în cont" on={true}/>
        </div>
        <div className="card elevated" style={{padding:'4px 16px'}}>
          <div className="t-meta" style={{padding:'12px 0 6px'}}>Email</div>
          <Toggle lbl="Rezumat zilnic" sub="Vânzări, scanări și venit din ziua trecută" on={false}/>
          <Toggle lbl="Rezumat săptămânal" sub="Trimis în fiecare luni dimineață" on={true}/>
          <Toggle lbl="Marketing 2nite" sub="Noutăți despre platforma 2nite" on={false}/>
        </div>
      </div>
    </div>
  );
}

function SecurityScreen({ onBack, onChanged }) {
  return (
    <div className="screen fade-in">
      <TopBar title="Securitate" onBack={onBack}/>
      <div className="screen-scroll" style={{padding:'0 20px 24px'}}>
        <div className="card elevated" style={{marginBottom:14}}>
          <div className="t-meta" style={{marginBottom:14}}>Schimbă parola</div>
          <div style={{display:'flex', flexDirection:'column', gap:14}}>
            <div><label className="label">Parolă actuală</label><input className="input" type="password" placeholder="••••••••"/></div>
            <div><label className="label">Parolă nouă</label><input className="input" type="password" placeholder="Min. 8 caractere"/></div>
            <div><label className="label">Confirmă parola nouă</label><input className="input" type="password" placeholder="Repetă"/></div>
          </div>
          <button className="btn primary" style={{marginTop:16}} onClick={onChanged}>Salvează parola</button>
        </div>

        <div className="card elevated" style={{padding:'4px 16px', marginBottom:14}}>
          <Toggle lbl="Autentificare cu 2 factori" sub="Cod SMS la fiecare login" on={false}/>
          <Toggle lbl="Login cu biometrie" sub="Face ID / Touch ID" on={true}/>
        </div>

        <div className="t-meta" style={{marginBottom:10}}>Sesiuni active</div>
        <div className="card elevated" style={{padding:'4px 16px'}}>
          <div className="list-row">
            <div style={{width:32, height:32, borderRadius:8, background:'rgba(91,30,220,0.18)', display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name="qrcode" size={14} color="#A77BFF"/></div>
            <div className="grow">
              <div className="title">iPhone 15 Pro — București</div>
              <div className="sub">Activ acum · IP 89.122.42.18</div>
            </div>
            <span className="badge success dot">Acest device</span>
          </div>
          <div className="list-row" style={{borderColor:'transparent'}}>
            <div style={{width:32, height:32, borderRadius:8, background:'#1f1f23', display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name="settings" size={14} color="#71717A"/></div>
            <div className="grow">
              <div className="title">MacBook Pro — Chrome</div>
              <div className="sub">Acum 2 zile · IP 86.105.11.4</div>
            </div>
            <button style={{background:'transparent', border:'none', color:'#F87171', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:11, cursor:'pointer'}}>Delogare</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SupportScreen({ onBack }) {
  return (
    <div className="screen fade-in">
      <TopBar title="Suport" onBack={onBack}/>
      <div className="screen-scroll" style={{padding:'0 20px 24px'}}>
        <div className="card elevated" style={{padding:18, marginBottom:14, textAlign:'center'}}>
          <div style={{width:56, height:56, borderRadius:14, background:'rgba(91,30,220,0.18)', display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:12}}>
            <Icon name="alert" size={24} color="#A77BFF"/></div>
          <div className="h-section" style={{marginBottom:6}}>Avem grijă de tine</div>
          <p className="t-muted" style={{fontSize:12, marginBottom:14, lineHeight:1.5}}>Echipa 2nite răspunde în mai puțin de 2 ore în zilele lucrătoare.</p>
          <button className="btn primary">Trimite un mesaj</button>
        </div>
        <div className="card elevated" style={{padding:'4px 16px', marginBottom:14}}>
          <div className="list-row"><div style={{width:32, height:32, borderRadius:8, background:'#1f1f23', display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name="bell" size={14} color="#A1A1AA"/></div><div className="grow"><div className="title">support@2nite.ro</div><div className="sub">Răspuns în 2 ore</div></div></div>
          <div className="list-row"><div style={{width:32, height:32, borderRadius:8, background:'#1f1f23', display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name="user" size={14} color="#A1A1AA"/></div><div className="grow"><div className="title">+40 213 884 421</div><div className="sub">L-V, 9:00–18:00</div></div></div>
          <div className="list-row" style={{borderColor:'transparent'}}><div style={{width:32, height:32, borderRadius:8, background:'#1f1f23', display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name="alert" size={14} color="#A1A1AA"/></div><div className="grow"><div className="title">Centru de ajutor</div><div className="sub">help.2nite.ro</div></div></div>
        </div>
        <button onClick={()=>{
          if (!confirm('Resetezi datele demo? Vei pierde tot ce ai adăugat/șters local.')) return;
          try { localStorage.removeItem('2nite-camera-allowed'); } catch (_) {}
          window.resetDB && window.resetDB();
          window.__toast && window.__toast('Date demo restaurate','success');
          window.__goto && window.__goto('login');
        }} className="btn secondary" style={{marginBottom:18}}>
          <Icon name="trash" size={14}/> Resetează datele demo
        </button>

        <div className="t-meta" style={{padding:'0 4px', marginBottom:10}}>Întrebări frecvente</div>
        <div className="card elevated" style={{padding:'4px 16px'}}>
          {[
            'Cum primesc payout-ul?',
            'Cum scanez bilete în mod offline?',
            'Cum invit un membru nou în echipă?',
            'Cum refund o comandă?',
          ].map((q,i,arr) => (
            <div key={q} className="list-row" style={{borderColor: i === arr.length-1 ? 'transparent' : '#1f1f23'}}>
              <div className="grow"><div className="title">{q}</div></div>
              <Icon name="chevron" size={14} color="#52525B"/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============== NEW ORG SHEET ==============
function NewOrgSheet({ onClose, onCreate }) {
  const [name, setName] = React.useState('');
  const [cui, setCui] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);
  const logo = (name || 'NX').split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase().slice(0,2) || 'NX';
  const valid = name.trim().length > 1;
  const submit = () => {
    setSubmitted(true);
    if (!valid) return;
    onCreate({ name: name.trim(), logo, cui: cui.trim() });
  };
  return (
    <Sheet open={true} onClose={onClose} title="Organizație nouă">
      <div style={{display:'flex', flexDirection:'column', gap:14, paddingBottom:14}}>
        <p className="t-muted" style={{marginTop:0, marginBottom:0}}>Adaugă o organizație nouă la contul tău. Vei putea completa restul detaliilor în Setări organizație.</p>
        <div>
          <label className="label">Nume organizație *</label>
          <input className="input" placeholder="2NITE MEDIA S.R.L." value={name} onChange={e=>setName(e.target.value)} autoFocus/>
          {submitted && !valid && <div style={{color:'#F87171', fontFamily:'var(--font-secondary)', fontSize:11, marginTop:6}}>Numele este obligatoriu.</div>}
        </div>
        <div><label className="label">CUI (opțional)</label><input className="input" placeholder="RO 12345678" value={cui} onChange={e=>setCui(e.target.value)}/></div>
        <button className="btn primary" onClick={submit}>Creează organizație</button>
      </div>
    </Sheet>
  );
}

// ============== LAUNCHER (side panel of all screens) ==============
function Launcher({ route, eventTab }) {
  const sections = [
    {
      label: 'Autentificare',
      items: [
        { id:'login', lbl:'Login' },
        { id:'register', lbl:'Onboarding organizator' },
        { id:'forgot', lbl:'Resetare parolă' },
        { id:'orgs', lbl:'Selectare organizație' },
      ]
    },
    {
      label: 'Organizație',
      items: [
        { id:'home', lbl:'Dashboard' },
        { id:'events', lbl:'Evenimente' },
        { id:'createEvent', lbl:'Eveniment nou (wizard)' },
        { id:'chooseScan', lbl:'Scanner (alege eveniment)' },
        { id:'finance', lbl:'Finanțe' },
        { id:'marketing', lbl:'Clienți (Marketing)' },
        { id:'profile', lbl:'Profil' },
        { id:'editProfile', lbl:'– Editare profil' },
        { id:'team', lbl:'– Echipă' },
        { id:'orgSettings', lbl:'– Setări organizație' },
        { id:'notifSettings', lbl:'– Notificări' },
        { id:'security', lbl:'– Securitate' },
        { id:'support', lbl:'– Suport' },
      ]
    },
    {
      label: 'Eveniment',
      items: [
        { id:'event:overview', lbl:'Overview' },
        { id:'event:tickets', lbl:'Bilete & promo' },
        { id:'event:orders', lbl:'Comenzi' },
        { id:'event:guests', lbl:'Invitați (3 tipuri)' },
        { id:'event:marketing', lbl:'Clienți & notificări' },
        { id:'event:finance', lbl:'Finanțe eveniment' },
        { id:'event:staff', lbl:'Staff' },
        { id:'event:settings', lbl:'Setări eveniment' },
      ]
    },
    {
      label: 'Scanner',
      items: [
        { id:'scanner', lbl:'Scanner QR (states demo)' },
      ]
    },
  ];

  const onGo = (id) => {
    if (id.startsWith('event:')) {
      const t = id.split(':')[1];
      window.__goto('event', { eventTab: t });
    } else {
      window.__goto(id, { tab: ['home','events','finance','profile'].includes(id) ? id : undefined });
    }
  };

  const activeKey = route === 'event' ? `event:${eventTab}` : route;

  return (
    <aside className="launcher">
      <h3>2nite — Organizer</h3>
      <p className="sub">Prototip mobil. Atinge un ecran ca să sari direct.</p>
      {sections.map(s => (
        <React.Fragment key={s.label}>
          <div className="group-label">{s.label}</div>
          {s.items.map(it => (
            <button key={it.id} className={`row ${activeKey === it.id ? 'active' : ''}`} onClick={()=>onGo(it.id)}>
              <span className="dot"/>
              {it.lbl}
            </button>
          ))}
        </React.Fragment>
      ))}
      <div style={{padding:'16px 6px 4px', fontFamily:'var(--font-secondary)', fontSize:10, color:'#52525B', lineHeight:1.5}}>
        v0.2 · build prototip · iPhone 15
      </div>
    </aside>
  );
}

// ============== STAGE ==============
function Stage() {
  const [snap, setSnap] = React.useState({ route:'login', eventTab:'overview' });

  return (
    <div className="stage">
      <div className="phone-wrap">
        <IOSDevice width={402} height={874} dark={true}>
          <App onRouteChange={(r, et) => setSnap({ route: r, eventTab: et })}/>
        </IOSDevice>
      </div>
      <div className="blob a"/>
      <div className="blob b"/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Stage/>);
