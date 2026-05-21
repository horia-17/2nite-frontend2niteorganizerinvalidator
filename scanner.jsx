// scanner.jsx — Scanner (camera + result states + manual + recent)

function ScannerScreen({ event, onClose, onManual }) {
  const [permission, setPermission] = React.useState(() => {
    try { return localStorage.getItem('2nite-camera-allowed') === '1' ? 'granted' : 'asking'; }
    catch { return 'asking'; }
  });
  const [phase, setPhase] = React.useState('scanning'); // scanning | result
  const [scanIdx, setScanIdx] = React.useState(0);
  const [count, setCount] = React.useState({ scanned: 0, total: event?.totalTickets || 198 });
  const [flash, setFlash] = React.useState(false);
  const [showRecent, setShowRecent] = React.useState(false);
  const [showBreakdown, setShowBreakdown] = React.useState(false);
  const db = useDB();
  const [recent, setRecent] = React.useState(db.recentScans);
  const [byType, setByType] = React.useState({});
  const [manualOpen, setManualOpen] = React.useState(false);

  const grantCamera = () => {
    try { localStorage.setItem('2nite-camera-allowed', '1'); } catch (_) {}
    setPermission('granted');
  };

  // Auto-advance: scanning phase auto-resolves after ~2.4s
  React.useEffect(() => {
    if (permission !== 'granted') return;
    if (phase !== 'scanning') return;
    const t = setTimeout(() => {
      const s = db.scans[scanIdx % db.scans.length];
      setPhase('result');
      if (s.result === 'valid') {
        setCount(c => ({ ...c, scanned: c.scanned + 1 }));
        setByType(b => ({ ...b, [s.type]: (b[s.type] || 0) + 1 }));
        setRecent(r => [{ name: s.name, type: s.type, time: 'acum', result: 'valid' }, ...r].slice(0, 6));
      }
    }, 2400);
    return () => clearTimeout(t);
  }, [phase, scanIdx, permission, db.scans]);

  const next = () => {
    setScanIdx(i => i + 1);
    setPhase('scanning');
  };

  const override = () => {
    const s = db.scans[scanIdx % db.scans.length];
    setCount(c => ({ ...c, scanned: c.scanned + 1 }));
    setByType(b => ({ ...b, [s.type]: (b[s.type] || 0) + 1 }));
    setRecent(r => [{ name: s.name, type: s.type, time: 'acum (override)', result: 'valid' }, ...r].slice(0, 6));
    window.__toast && window.__toast('Acces permis manual','info');
    next();
  };

  const result = db.scans[scanIdx % db.scans.length];

  if (!event) {
    return (
      <div className="screen fade-in" style={{background:'#000'}}>
        <div className="top-bar" style={{position:'relative', zIndex:5}}>
          <button className="icon-btn" onClick={onClose} style={{background:'rgba(255,255,255,0.08)', borderColor:'rgba(255,255,255,0.12)'}}><Icon name="x" size={18}/></button>
          <div style={{flex:1}}/>
          <div style={{width:38}}/>
        </div>
        <div style={{padding:'80px 24px', textAlign:'center', color:'#A1A1AA'}}>
          <Icon name="qrcode" size={48} color="#3F3F46"/>
          <div className="h-section" style={{marginTop:14}}>Niciun eveniment selectat</div>
          <div className="t-muted" style={{fontSize:12, marginTop:4}}>Alege un eveniment pentru a porni scanner-ul.</div>
        </div>
      </div>
    );
  }

  if (permission === 'asking') {
    return (
      <div className="screen fade-in" style={{background:'#000'}}>
        <div className="scanner-bg" style={{opacity:0.35}}/>
        <div className="top-bar" style={{position:'relative', zIndex:5}}>
          <button className="icon-btn" onClick={onClose} style={{background:'rgba(255,255,255,0.08)', borderColor:'rgba(255,255,255,0.12)'}}>
            <Icon name="x" size={18}/>
          </button>
          <div style={{textAlign:'center', flex:1}}>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.7)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600}}>Scanner</div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em', marginTop:2}}>{event?.name || 'Eveniment'}</div>
          </div>
          <div style={{width:38}}/>
        </div>
        <div style={{position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', padding:'24px', zIndex:10}}>
          <div style={{maxWidth:320, textAlign:'center'}}>
            <div style={{width:96, height:96, borderRadius:24, background:'rgba(91,30,220,0.18)', border:'1px solid rgba(91,30,220,0.35)', display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:24}}>
              <Icon name="camera" size={40} color="#A77BFF"/>
            </div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:22, color:'#fff', letterSpacing:'-0.02em', marginBottom:10}}>Permite acces la cameră</div>
            <p style={{fontFamily:'var(--font-secondary)', fontSize:13, color:'#A1A1AA', lineHeight:1.5, marginBottom:24}}>
              2nite Organizer are nevoie de cameră ca să poată scana biletele la intrarea în eveniment. Nu salvăm fotografii sau video.
            </p>
            <button className="btn primary" style={{width:'100%', padding:'15px 20px', fontSize:14}} onClick={grantCamera}>
              <Icon name="camera" size={16}/> Permite acces la cameră
            </button>
            <button onClick={onClose} style={{marginTop:10, width:'100%', background:'transparent', border:'none', color:'#A1A1AA', fontFamily:'var(--font-primary)', fontWeight:600, fontSize:13, padding:'13px 0', cursor:'pointer'}}>Nu acum</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen fade-in" style={{background:'#000'}}>
      <div className="scanner-bg"/>

      {/* Top bar */}
      <div className="top-bar" style={{position:'relative', zIndex:5}}>
        <button className="icon-btn" onClick={onClose} style={{background:'rgba(255,255,255,0.08)', borderColor:'rgba(255,255,255,0.12)', backdropFilter:'blur(20px)'}}>
          <Icon name="x" size={18}/>
        </button>
        <div style={{textAlign:'center', flex:1}}>
          <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.7)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600}}>Scanner</div>
          <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em', marginTop:2, maxWidth:200, margin:'2px auto 0', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{event?.name || 'Beach, Please!'}</div>
        </div>
        <button className="icon-btn" onClick={()=>setFlash(!flash)} style={{background: flash ? '#fff' : 'rgba(255,255,255,0.08)', borderColor:'rgba(255,255,255,0.12)', color: flash ? '#000' : '#fff'}}>
          <Icon name="flash" size={16}/>
        </button>
      </div>

      {/* Live counter pill */}
      <div style={{position:'relative', zIndex:5, display:'flex', justifyContent:'center', marginTop:4, gap:8, padding:'0 20px', flexWrap:'wrap'}}>
        <button onClick={()=>setShowBreakdown(true)} style={{display:'inline-flex', alignItems:'center', gap:8, padding:'7px 14px', background:'rgba(0,0,0,0.6)', backdropFilter:'blur(20px)', borderRadius:999, border:'1px solid rgba(255,255,255,0.12)', cursor:'pointer'}}>
          <div className="live-dot"/>
          <span style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:11, color:'#fff', letterSpacing:'-0.01em'}}>SCANATE {count.scanned}/{count.total}</span>
          <Icon name="chevron" size={11} color="#fff"/>
        </button>
      </div>

      {/* Per-ticket-type chips */}
      {event?.ticketTypes && event.ticketTypes.length > 0 && (
        <div style={{position:'relative', zIndex:5, display:'flex', gap:6, padding:'10px 16px 0', overflowX:'auto', scrollbarWidth:'none', WebkitOverflowScrolling:'touch'}}>
          {event.ticketTypes.map(t => {
            const scanned = byType[t.name] || 0;
            return (
              <button key={t.name} onClick={()=>setShowBreakdown(true)} style={{flexShrink:0, display:'inline-flex', alignItems:'center', gap:6, padding:'5px 10px', background:'rgba(0,0,0,0.6)', backdropFilter:'blur(20px)', borderRadius:999, border:'1px solid rgba(255,255,255,0.12)', cursor:'pointer'}}>
                <span style={{width:6, height:6, borderRadius:'50%', background:t.color}}/>
                <span style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.85)', fontWeight:600, letterSpacing:'-0.01em'}}>{t.name}</span>
                <span style={{fontFamily:'var(--font-primary)', fontSize:10, color:'#fff', fontWeight:800, letterSpacing:'-0.01em'}}>{scanned}/{t.sold || t.total}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Scanner frame */}
      <div className="scanner-frame">
        <div className="corner tl"/><div className="corner tr"/><div className="corner bl"/><div className="corner br"/>
        {phase === 'scanning' && <div className="scan-line"/>}
        {phase === 'scanning' && (
          <div style={{position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', pointerEvents:'none'}}>
            <FakeQR/>
          </div>
        )}
      </div>

      {/* Bottom region */}
      {phase === 'scanning' && (
        <div style={{position:'absolute', left:0, right:0, bottom: showRecent ? 0 : 100, padding:'20px 20px 0', zIndex:8, transition:'all 300ms var(--ease-out)'}}>
          <div style={{textAlign:'center', marginBottom:16}}>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff', letterSpacing:'-0.01em'}}>Aliniază codul QR în cadru</div>
            <div className="dots" style={{marginTop:8}}><span/><span/><span/></div>
          </div>
        </div>
      )}

      {phase === 'result' && <ResultCard result={result} onNext={next} onOverride={override} count={count}/>}

      {/* Quick actions row */}
      <div style={{position:'absolute', bottom: phase === 'result' ? -200 : 28, left:0, right:0, padding:'0 20px', zIndex:7, display: phase === 'result' ? 'none' : 'flex', gap:10, justifyContent:'center'}}>
        <button onClick={()=>setManualOpen(true)} style={{flex:1, background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', backdropFilter:'blur(20px)', borderRadius:14, padding:'14px 16px', color:'#fff', fontFamily:'var(--font-primary)', fontWeight:600, fontSize:12, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8, letterSpacing:'-0.01em'}}>
          <Icon name="search" size={14}/> Caută manual
        </button>
        <button onClick={()=>setShowRecent(!showRecent)} style={{flex:1, background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', backdropFilter:'blur(20px)', borderRadius:14, padding:'14px 16px', color:'#fff', fontFamily:'var(--font-primary)', fontWeight:600, fontSize:12, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8, letterSpacing:'-0.01em'}}>
          <Icon name="clock" size={14}/> Ultimele scanări
        </button>
      </div>

      {/* Recent scans sheet */}
      {showRecent && (
        <>
          <div className="scrim" onClick={()=>setShowRecent(false)} style={{zIndex:50}}/>
          <div className="sheet" style={{zIndex:51}}>
            <div className="grabber"/>
            <div style={{padding:'4px 20px 14px', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
              <div className="h-section">Ultimele scanări</div>
              <button className="icon-btn" onClick={()=>setShowRecent(false)}><Icon name="x" size={16}/></button>
            </div>
            <div style={{overflowY:'auto', padding:'0 20px 8px'}}>
              {recent.length === 0 ? (
                <div style={{padding:'40px 20px', textAlign:'center', color:'#71717A', fontFamily:'var(--font-secondary)', fontSize:13}}>Încă nicio scanare.</div>
              ) : (
                recent.map((r,i) => (
                  <div key={i} className="list-row">
                    <div style={{width:36, height:36, borderRadius:8, background: r.result === 'valid' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                      <Icon name={r.result === 'valid' ? 'check' : 'x'} size={16} color={r.result === 'valid' ? '#22C55E' : '#EF4444'}/>
                    </div>
                    <div className="grow">
                      <div className="title">{r.name}</div>
                      <div className="sub">{r.type} · {r.time}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}

      {manualOpen && <ManualSearchSheet onClose={()=>setManualOpen(false)} onResult={(r) => { setManualOpen(false); }}/>}

      {showBreakdown && (
        <>
          <div className="scrim" onClick={()=>setShowBreakdown(false)} style={{zIndex:80}}/>
          <div className="sheet" style={{zIndex:81}}>
            <div className="grabber"/>
            <div style={{padding:'4px 20px 14px', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
              <div>
                <div className="t-meta">Live · {event?.name || 'Eveniment'}</div>
                <div className="h-section" style={{marginTop:2}}>Defalcare pe tip bilet</div>
              </div>
              <button className="icon-btn" onClick={()=>setShowBreakdown(false)}><Icon name="x" size={16}/></button>
            </div>
            <div style={{padding:'0 20px 20px'}}>
              <div style={{padding:'14px 16px', background:'#131316', border:'1px solid #1f1f23', borderRadius:14, marginBottom:14}}>
                <div style={{display:'flex', alignItems:'center', gap:10}}>
                  <div className="live-dot"/>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'#71717A', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:700}}>Total scanate</div>
                    <div style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:22, color:'#fff', letterSpacing:'-0.02em', lineHeight:1, marginTop:3}}>{count.scanned} <span style={{fontSize:13, color:'#71717A', fontWeight:600}}>/ {count.total}</span></div>
                  </div>
                  <div style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:22, color:'#A77BFF'}}>{count.total ? Math.round(count.scanned/count.total*100) : 0}%</div>
                </div>
                <div className="progress" style={{marginTop:10, height:6}}>
                  <div className="fill" style={{width: (count.total ? count.scanned/count.total*100 : 0) + '%', background:'linear-gradient(90deg,#5B1EDC,#A77BFF)'}}/>
                </div>
              </div>

              {(!event?.ticketTypes || event.ticketTypes.length === 0) ? (
                <div style={{padding:'40px 20px', textAlign:'center', color:'#71717A', fontFamily:'var(--font-secondary)', fontSize:13}}>Niciun tip de bilet configurat pentru acest eveniment.</div>
              ) : (
                <div style={{display:'flex', flexDirection:'column', gap:14}}>
                  {event.ticketTypes.map(t => {
                    const scanned = byType[t.name] || 0;
                    const sold = t.sold || 0;
                    const pct = sold ? Math.min(100, Math.round(scanned/sold*100)) : 0;
                    return (
                      <div key={t.name}>
                        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:10, marginBottom:6}}>
                          <div style={{display:'flex', alignItems:'center', gap:10, minWidth:0}}>
                            <span style={{width:10, height:10, borderRadius:3, background:t.color, flexShrink:0}}/>
                            <span style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{t.name}</span>
                            <span style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#71717A', whiteSpace:'nowrap'}}>· {t.price === 0 ? 'gratuit' : `${t.price} RON`}</span>
                          </div>
                          <div style={{display:'flex', alignItems:'baseline', gap:6, flexShrink:0}}>
                            <span style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:14, color:'#fff', letterSpacing:'-0.01em'}}>{scanned}</span>
                            <span style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#71717A'}}>/ {sold} ({pct}%)</span>
                          </div>
                        </div>
                        <div className="progress" style={{height:5}}>
                          <div className="fill" style={{width: pct + '%', background: t.color}}/>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ResultCard({ result, onNext, onOverride, count }) {
  const map = {
    valid: { bg: 'linear-gradient(180deg, rgba(34,197,94,0.95) 0%, rgba(22,128,61,0.95) 100%)', ring: '#22C55E', icon: 'check', title: 'Bilet valid', sub: 'Acces permis' },
    scanned: { bg: 'linear-gradient(180deg, rgba(245,158,11,0.95) 0%, rgba(180,83,9,0.95) 100%)', ring: '#F59E0B', icon: 'warning', title: 'Bilet deja scanat', sub: 'Verifică ora primei scanări' },
    invalid: { bg: 'linear-gradient(180deg, rgba(239,68,68,0.95) 0%, rgba(153,27,27,0.95) 100%)', ring: '#EF4444', icon: 'x', title: 'Bilet invalid', sub: 'Codul nu există în sistem' },
    refunded: { bg: 'linear-gradient(180deg, rgba(239,68,68,0.95) 0%, rgba(153,27,27,0.95) 100%)', ring: '#EF4444', icon: 'x', title: 'Bilet refundat', sub: 'Comanda a fost anulată' },
    wrong: { bg: 'linear-gradient(180deg, rgba(245,158,11,0.95) 0%, rgba(180,83,9,0.95) 100%)', ring: '#F59E0B', icon: 'warning', title: 'Alt eveniment', sub: 'Bilet pentru YALA Party' },
  };
  const m = map[result.result] || map.valid;
  return (
    <div style={{position:'absolute', inset:0, zIndex:20, display:'flex', flexDirection:'column', animation:'fade 200ms var(--ease-out)'}}>
      <div style={{position:'absolute', inset:0, background: m.bg}}/>
      <div style={{position:'relative', zIndex:2, flex:1, display:'flex', flexDirection:'column', padding:'80px 24px 24px'}}>
        <div style={{textAlign:'center', marginBottom: 28}}>
          <div style={{width:96, height:96, borderRadius:'50%', background:'rgba(255,255,255,0.18)', display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:16, animation:'pop 400ms var(--ease-out)'}}>
            <div style={{width:64, height:64, borderRadius:'50%', background:'#fff', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <Icon name={m.icon} size={32} color={m.ring} strokeWidth={3}/>
            </div>
          </div>
          <div style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:30, color:'#fff', letterSpacing:'-0.02em', lineHeight:1}}>{m.title}</div>
          <div style={{fontFamily:'var(--font-secondary)', fontSize:14, color:'rgba(255,255,255,0.85)', marginTop:8, fontWeight:500}}>{m.sub}</div>
        </div>

        {result.result !== 'invalid' && (
          <div style={{background:'rgba(0,0,0,0.3)', backdropFilter:'blur(14px)', borderRadius:18, padding:18, border:'1px solid rgba(255,255,255,0.18)'}}>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.65)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:700}}>Participant</div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:20, color:'#fff', letterSpacing:'-0.02em', marginTop:4}}>{result.name}</div>

            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginTop:18}}>
              <div>
                <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.65)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:700}}>Tip bilet</div>
                <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff', marginTop:3}}>{result.type}</div>
              </div>
              <div>
                <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.65)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:700}}>Ora scanării</div>
                <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff', marginTop:3}}>{result.scannedAt || new Date().toLocaleTimeString('ro-RO',{hour:'2-digit',minute:'2-digit'})}</div>
              </div>
              <div style={{gridColumn:'1 / -1'}}>
                <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.65)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:700}}>Cod bilet</div>
                <div style={{fontFamily:'var(--font-mono)', fontWeight:600, fontSize:13, color:'#fff', marginTop:3}}>{result.code}</div>
              </div>
            </div>
          </div>
        )}

        {result.result === 'invalid' && (
          <div style={{background:'rgba(0,0,0,0.3)', backdropFilter:'blur(14px)', borderRadius:18, padding:18, border:'1px solid rgba(255,255,255,0.18)'}}>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'rgba(255,255,255,0.65)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:700}}>Cod scanat</div>
            <div style={{fontFamily:'var(--font-mono)', fontWeight:600, fontSize:14, color:'#fff', marginTop:6}}>{result.code}</div>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:12, color:'rgba(255,255,255,0.8)', marginTop:14, lineHeight:1.5}}>
              Codul nu corespunde niciunui bilet din sistem. Verifică formatul sau cere participantului să-l prezinte din nou.
            </div>
          </div>
        )}

        <div style={{marginTop:'auto', display:'flex', flexDirection:'column', gap:10}}>
          <button onClick={onNext} style={{background:'#fff', color:'#000', borderRadius:14, padding:'17px 20px', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:15, border:'none', cursor:'pointer', letterSpacing:'-0.01em', display:'flex', alignItems:'center', justifyContent:'center', gap:8}}>
            <Icon name="qrcode" size={16}/> Scanează următorul
          </button>
          {result.result === 'scanned' && (
            <button onClick={onOverride} style={{background:'rgba(0,0,0,0.3)', backdropFilter:'blur(14px)', color:'#fff', borderRadius:14, padding:'13px 20px', fontFamily:'var(--font-primary)', fontWeight:600, fontSize:13, border:'1px solid rgba(255,255,255,0.25)', cursor:'pointer'}}>
              Permite acces oricum
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ManualSearchSheet({ onClose, onResult }) {
  return (
    <>
      <div className="scrim" style={{zIndex:80}} onClick={onClose}/>
      <div className="sheet" style={{zIndex:81}}>
        <div className="grabber"/>
        <div style={{padding:'4px 20px 14px', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
          <div className="h-section">Caută bilet manual</div>
          <button className="icon-btn" onClick={onClose}><Icon name="x" size={16}/></button>
        </div>
        <div style={{padding:'0 20px 16px'}}>
          <p className="t-muted" style={{marginBottom:14}}>Introduceți codul biletului sau emailul cumpărătorului.</p>
          <input className="input" placeholder="BP-2024-7842 sau email@..."/>
          <button className="btn primary" style={{marginTop:14}}>Caută</button>
        </div>
      </div>
    </>
  );
}

// Decorative QR placeholder shown faintly inside the viewfinder
function FakeQR() {
  return (
    <svg width="180" height="180" viewBox="0 0 25 25" style={{opacity:0.18, mixBlendMode:'screen'}}>
      <rect width="25" height="25" fill="#fff"/>
      {/* corner finders */}
      {[[0,0],[18,0],[0,18]].map(([x,y],i) => (
        <g key={i}>
          <rect x={x} y={y} width="7" height="7" fill="#000"/>
          <rect x={x+1} y={y+1} width="5" height="5" fill="#fff"/>
          <rect x={x+2} y={y+2} width="3" height="3" fill="#000"/>
        </g>
      ))}
      {/* noisy modules */}
      {Array.from({length: 60}).map((_, i) => {
        const x = (i * 7) % 24;
        const y = Math.floor((i * 7) / 24) + 8;
        if (y > 16 && y < 18) return null;
        return <rect key={i} x={x} y={y} width="1" height="1" fill="#000"/>;
      })}
    </svg>
  );
}

Object.assign(window, { ScannerScreen });
