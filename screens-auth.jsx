// screens-auth.jsx — Login, Register, ForgotPassword, OrgPicker

function LoginScreen({ onLogin, onRegister, onForgot }) {
  const [email, setEmail] = React.useState('Loisbecket@gmail.com');
  const [pw, setPw] = React.useState('•••••••');
  const [showPw, setShowPw] = React.useState(false);

  return (
    <div className="screen fade-in">
      <div className="screen-scroll" style={{padding: '78px 24px 24px'}}>
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:60}}>
          <div style={{width:36, height:36, borderRadius:10, background:'#5B1EDC', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <span style={{fontFamily:'var(--font-primary)', fontWeight:900, fontSize:18, color:'#fff', letterSpacing:'-0.02em'}}>2n</span>
          </div>
          <div>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:900, fontSize:15, color:'#fff', letterSpacing:'-0.02em', lineHeight:1}}>2nite</div>
            <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'#71717A', textTransform:'uppercase', letterSpacing:'0.1em', fontWeight:700, marginTop:2}}>Organizer</div>
          </div>
        </div>

        <h1 className="h-display" style={{marginBottom:14}}>Autentifică-te</h1>
        <p style={{fontFamily:'var(--font-secondary)', fontSize:14, color:'#A1A1AA', marginBottom:28, lineHeight:1.5}}>
          Intră în contul tău de <span style={{color:'#fff', fontWeight:600}}>organizator</span> pentru a-ți gestiona evenimentele și scana bilete.
        </p>

        <div style={{display:'flex', flexDirection:'column', gap:18}}>
          <div>
            <label className="label">Email</label>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email@2nite.ro"/>
          </div>
          <div>
            <label className="label">Parolă</label>
            <div style={{position:'relative'}}>
              <input className="input" type={showPw ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)} placeholder="••••••••" style={{paddingRight:46}}/>
              <button type="button" onClick={()=>setShowPw(!showPw)} style={{position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', background:'transparent', border:'none', color:'#71717A', cursor:'pointer', padding:8}}>
                <Icon name={showPw ? 'eye-off' : 'eye'} size={18}/>
              </button>
            </div>
            <div style={{textAlign:'right', marginTop:8}}>
              <button onClick={onForgot} style={{background:'transparent', border:'none', color:'#A77BFF', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:12, letterSpacing:'-0.01em', cursor:'pointer', padding:0}}>Ai uitat parola?</button>
            </div>
          </div>
        </div>

        <button className="btn primary" style={{marginTop:24, padding:'17px 20px', fontSize:15, borderRadius:14}} onClick={onLogin}>Log In</button>

        <div style={{display:'flex', alignItems:'center', gap:12, margin:'28px 0 18px'}}>
          <div style={{flex:1, height:1, background:'#27272A'}}/>
          <span style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#71717A', fontWeight:600}}>Sau</span>
          <div style={{flex:1, height:1, background:'#27272A'}}/>
        </div>

        <div style={{display:'flex', flexDirection:'column', gap:10}}>
          <button className="btn" style={{background:'#fff', color:'#000', padding:'14px 16px', borderRadius:14, fontSize:14, fontWeight:600}} onClick={onLogin}>
            <Icon name="google" size={18}/> Autentificare cu Google
          </button>
          <button className="btn" style={{background:'#fff', color:'#000', padding:'14px 16px', borderRadius:14, fontSize:14, fontWeight:600}} onClick={onLogin}>
            <Icon name="apple" size={18} color="#000"/> Autentificare cu Apple
          </button>
        </div>

        <div style={{textAlign:'center', marginTop:32, paddingBottom:20}}>
          <span style={{fontFamily:'var(--font-secondary)', fontSize:13, color:'#A1A1AA'}}>Nu ai cont? </span>
          <button onClick={onRegister} style={{background:'transparent', border:'none', color:'#A77BFF', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, cursor:'pointer', padding:0, letterSpacing:'-0.01em'}}>Înregistrează-te</button>
        </div>
      </div>
    </div>
  );
}

function RegisterScreen({ onBack, onDone }) {
  return (
    <div className="screen fade-in">
      <TopBar onBack={onBack} title="Cont nou" sub="Organizator"/>
      <div className="screen-scroll" style={{padding: '8px 24px 24px'}}>
        <h1 className="h-page" style={{marginBottom:8}}>Hai să te cunoaștem</h1>
        <p style={{fontFamily:'var(--font-secondary)', fontSize:13, color:'#A1A1AA', marginBottom:24}}>După înregistrare, vei putea să-ți configurezi organizația și să-ți publici primul eveniment.</p>

        <div style={{display:'flex', flexDirection:'column', gap:14}}>
          <div><label className="label">Nume complet</label><input className="input" placeholder="Lois Becket"/></div>
          <div><label className="label">Email business</label><input className="input" placeholder="hello@2nite.ro"/></div>
          <div><label className="label">Telefon</label><input className="input" placeholder="+40 723 ..."/></div>
          <div><label className="label">Parolă</label><input className="input" type="password" placeholder="Min. 8 caractere"/></div>
          <div><label className="label">Nume organizație</label><input className="input" placeholder="2NITE MEDIA S.R.L."/></div>
        </div>

        <div style={{display:'flex', alignItems:'flex-start', gap:10, marginTop:16, padding:'12px 14px', background:'#131316', border:'1px solid #1f1f23', borderRadius:12}}>
          <div style={{width:18, height:18, borderRadius:5, background:'#5B1EDC', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:1}}>
            <Icon name="check" size={12} color="#fff"/>
          </div>
          <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#A1A1AA', lineHeight:1.5}}>
            Sunt de acord cu <span style={{color:'#A77BFF'}}>Termenii</span> și <span style={{color:'#A77BFF'}}>Politica de confidențialitate</span> 2nite.
          </div>
        </div>

        <button className="btn primary" style={{marginTop:20}} onClick={onDone}>Creează cont</button>

        <div style={{textAlign:'center', marginTop:18, paddingBottom:20}}>
          <span style={{fontFamily:'var(--font-secondary)', fontSize:13, color:'#A1A1AA'}}>Ai deja cont? </span>
          <button onClick={onBack} style={{background:'transparent', border:'none', color:'#A77BFF', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, cursor:'pointer', padding:0}}>Log in</button>
        </div>
      </div>
    </div>
  );
}

function ForgotScreen({ onBack, onSent }) {
  return (
    <div className="screen fade-in">
      <TopBar onBack={onBack}/>
      <div className="screen-scroll" style={{padding:'8px 24px 24px'}}>
        <h1 className="h-page" style={{marginBottom:10}}>Ai uitat parola?</h1>
        <p style={{fontFamily:'var(--font-secondary)', fontSize:13, color:'#A1A1AA', marginBottom:28}}>Îți trimitem un link pe email pentru a-ți reseta parola contului de organizator.</p>
        <label className="label">Email</label>
        <input className="input" placeholder="email@2nite.ro" defaultValue="Loisbecket@gmail.com"/>
        <button className="btn primary" style={{marginTop:20}} onClick={onSent}>Trimite link de resetare</button>
      </div>
    </div>
  );
}

function OrgPickerScreen({ orgs, onPick, onCreate }) {
  return (
    <div className="screen fade-in" style={{background:'#0a0a0b'}}>
      <div style={{position:'absolute', top:-100, right:-50, width:300, height:300, borderRadius:'50%', background:'#5B1EDC', filter:'blur(120px)', opacity:0.25, pointerEvents:'none'}}/>

      <div className="screen-scroll" style={{padding:'78px 24px 24px', position:'relative', zIndex:1}}>
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:38}}>
          <div style={{width:36, height:36, borderRadius:10, background:'#5B1EDC', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <span style={{fontFamily:'var(--font-primary)', fontWeight:900, fontSize:18, color:'#fff', letterSpacing:'-0.02em'}}>2n</span>
          </div>
          <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#71717A', textTransform:'uppercase', letterSpacing:'0.1em', fontWeight:700}}>Logat ca Lois</div>
        </div>

        <h1 className="h-display" style={{marginBottom:10}}>Alege organizația</h1>
        <p style={{fontFamily:'var(--font-secondary)', fontSize:13, color:'#A1A1AA', marginBottom:28}}>Ai acces la mai multe organizații. Selectează una pentru a începe.</p>

        <div style={{display:'flex', flexDirection:'column', gap:12}}>
          {orgs.map(org => (
            <button key={org.id} className="card elevated" onClick={() => onPick(org.id)} style={{
              cursor:'pointer', textAlign:'left', padding:16, display:'flex', alignItems:'center', gap:14, background:'#131316', border:'1px solid #1f1f23', borderRadius:16
            }}>
              <div style={{width:48, height:48, borderRadius:12, background:'linear-gradient(135deg,#5B1EDC,#A77BFF)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                <span style={{fontFamily:'var(--font-primary)', fontWeight:800, fontSize:16, color:'#fff', letterSpacing:'-0.02em'}}>{org.logo}</span>
              </div>
              <div style={{flex:1, minWidth:0}}>
                <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff', letterSpacing:'-0.01em'}}>{org.name}</div>
                <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#71717A', marginTop:3, display:'flex', gap:10}}>
                  <span><b style={{color:'#A1A1AA'}}>{org.role}</b></span>
                  <span>•</span>
                  <span>{org.stats.events} evenimente</span>
                  <span>•</span>
                  <span>{org.stats.revenue} RON</span>
                </div>
              </div>
              <Icon name="chevron" size={16} color="#52525B"/>
            </button>
          ))}
        </div>

        <button className="btn secondary" style={{marginTop:18, fontSize:13, padding:'14px 20px'}} onClick={onCreate}>
          <Icon name="plus" size={16}/> Creează organizație nouă
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { LoginScreen, RegisterScreen, ForgotScreen, OrgPickerScreen });
