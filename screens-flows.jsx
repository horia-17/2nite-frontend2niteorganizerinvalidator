// screens-flows.jsx — Creation flows: Event wizard, Organizer onboarding,
// and inline sheets (Ticket type, Promo code, Invitation, Staff, Client export, Notification)

// ============== STEP HEADER ==============
function StepBar({ steps, current }) {
  return (
    <div style={{display:'flex', alignItems:'center', gap:6, padding:'4px 0 18px'}}>
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div style={{flex:1, height:4, borderRadius:999, background: i <= current ? '#5B1EDC' : '#27272A', transition:'background 200ms'}}/>
        </React.Fragment>
      ))}
    </div>
  );
}

function StepLabel({ step, total, title, sub }) {
  return (
    <div style={{marginBottom:18}}>
      <div className="t-meta" style={{marginBottom:8}}>Pasul {step}/{total}</div>
      <div className="h-page" style={{marginBottom:6}}>{title}</div>
      {sub && <p className="t-muted" style={{lineHeight:1.5}}>{sub}</p>}
    </div>
  );
}

// =================================================================
// CREATE EVENT WIZARD
// =================================================================
function CreateEventScreen({ onBack, onCreated }) {
  const [step, setStep] = React.useState(0);
  const total = 5;
  const next = () => step < total - 1 ? setStep(step + 1) : onCreated();
  const prev = () => step === 0 ? onBack() : setStep(step - 1);

  return (
    <div className="screen fade-in">
      <TopBar onBack={prev} title="Eveniment nou" sub={`Pasul ${step+1} / ${total}`}/>
      <div className="screen-scroll" style={{padding:'0 20px 24px'}}>
        <StepBar steps={[0,1,2,3,4]} current={step}/>

        {step === 0 && <CEStepDetails/>}
        {step === 1 && <CEStepTickets/>}
        {step === 2 && <CEStepArtists/>}
        {step === 3 && <CEStepImage/>}
        {step === 4 && <CEStepReview/>}

        <button className="btn primary" style={{marginTop:24}} onClick={next}>
          {step === total - 1 ? 'Publică eveniment' : 'Continuă'}
        </button>
        {step < total - 1 && (
          <button onClick={onBack} style={{width:'100%', background:'transparent', border:'none', color:'#71717A', fontFamily:'var(--font-primary)', fontWeight:600, fontSize:12, padding:'14px 0', cursor:'pointer', marginTop:4}}>Renunță</button>
        )}
      </div>
    </div>
  );
}

function CEStepDetails() {
  return (
    <>
      <StepLabel step={1} total={5} title="Detalii eveniment" sub="Numele și data sunt afișate clienților. Le poți modifica mai târziu."/>
      <div style={{display:'flex', flexDirection:'column', gap:14}}>
        <div><label className="label">Numele evenimentului *</label><input className="input" placeholder="Ex: Beach, Please! Festival"/></div>
        <div>
          <label className="label">Dată și oră start *</label>
          <div style={{display:'flex', gap:8}}>
            <input className="input" placeholder="13 dec 2025"/>
            <input className="input" placeholder="16:00" style={{maxWidth:100}}/>
          </div>
        </div>
        <div>
          <label className="label">Dată și oră final</label>
          <div style={{display:'flex', gap:8}}>
            <input className="input" placeholder="14 dec 2025"/>
            <input className="input" placeholder="04:00" style={{maxWidth:100}}/>
          </div>
        </div>
        <div><label className="label">Locație *</label><input className="input" placeholder="Costinești, RO"/></div>
        <div>
          <label className="label">Categorie</label>
          <select className="input" style={{appearance:'none', backgroundImage:'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2371717A\' stroke-width=\'2.5\'><path d=\'m6 9 6 6 6-6\'/></svg>")', backgroundRepeat:'no-repeat', backgroundPosition:'right 14px center', paddingRight:36}}>
            <option>Festival</option>
            <option>Concert</option>
            <option>Party / Club</option>
            <option>Conferință</option>
            <option>Stand-Up</option>
          </select>
        </div>
        <div><label className="label">Descriere</label>
          <textarea className="input" rows={4} placeholder="Spune-le clienților ce să se aștepte..." style={{resize:'none', fontFamily:'var(--font-secondary)', lineHeight:1.5}}/>
        </div>
      </div>
    </>
  );
}

function CEStepTickets() {
  const [types, setTypes] = React.useState([
    { name: 'Early-Bird', price: 180, qty: 40 },
    { name: 'Standard', price: 240, qty: 100 },
  ]);
  const remove = (i) => setTypes(types.filter((_, idx) => idx !== i));
  const add = () => setTypes([...types, { name: '', price: 0, qty: 0 }]);

  return (
    <>
      <StepLabel step={2} total={5} title="Tipuri de bilete" sub="Configurează cel puțin un tip de bilet pentru a-ți publica evenimentul."/>
      <div style={{display:'flex', flexDirection:'column', gap:10}}>
        {types.map((t, i) => (
          <div key={i} className="card elevated" style={{padding:14}}>
            <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12}}>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>Tip de bilet #{i+1}</div>
              <button onClick={()=>remove(i)} style={{background:'transparent', border:'none', color:'#71717A', cursor:'pointer'}}><Icon name="trash" size={14}/></button>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
              <div style={{gridColumn:'1 / -1'}}><label className="label">Nume</label><input className="input" defaultValue={t.name} placeholder="VIP"/></div>
              <div><label className="label">Preț (RON)</label><input className="input" defaultValue={t.price} placeholder="0 = gratuit"/></div>
              <div><label className="label">Cantitate</label><input className="input" defaultValue={t.qty} placeholder="0"/></div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={add} style={{width:'100%', marginTop:12, background:'#131316', border:'1px dashed #3F3F46', borderRadius:14, padding:14, display:'flex', alignItems:'center', justifyContent:'center', gap:8, color:'#A1A1AA', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:12, cursor:'pointer'}}>
        <Icon name="plus" size={14}/> Adaugă tip de bilet
      </button>
    </>
  );
}

function CEStepArtists() {
  const [artists, setArtists] = React.useState([
    { name: 'Azteca', role: 'DJ' },
    { name: 'Antonio DJ', role: 'DJ' },
  ]);
  const remove = (i) => setArtists(artists.filter((_, idx) => idx !== i));
  const add = () => setArtists([...artists, { name: '', role: '' }]);

  return (
    <>
      <StepLabel step={3} total={5} title="Artiști / Line-up" sub="Adaugă artiștii din line-up. Apar pe pagina evenimentului și în confirmarea biletului."/>
      <div style={{display:'flex', flexDirection:'column', gap:10}}>
        {artists.map((a, i) => (
          <div key={i} className="card elevated" style={{padding:14}}>
            <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12}}>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>Artist #{i+1}</div>
              <button onClick={()=>remove(i)} style={{background:'transparent', border:'none', color:'#71717A', cursor:'pointer'}}><Icon name="trash" size={14}/></button>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
              <div><label className="label">Nume *</label><input className="input" defaultValue={a.name} placeholder="Azteca"/></div>
              <div>
                <label className="label">Rol</label>
                <select className="input" style={{appearance:'none'}} defaultValue={a.role}>
                  <option>DJ</option>
                  <option>Headliner</option>
                  <option>Support act</option>
                  <option>MC / Host</option>
                  <option>Band</option>
                  <option>Speaker</option>
                </select>
              </div>
              <div style={{gridColumn:'1 / -1'}}>
                <label className="label">Instagram (opțional)</label>
                <input className="input" placeholder="@azteca"/>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={add} style={{width:'100%', marginTop:12, background:'#131316', border:'1px dashed #3F3F46', borderRadius:14, padding:14, display:'flex', alignItems:'center', justifyContent:'center', gap:8, color:'#A1A1AA', fontFamily:'var(--font-primary)', fontWeight:700, fontSize:12, cursor:'pointer'}}>
        <Icon name="plus" size={14}/> Adaugă artist
      </button>
    </>
  );
}

function CEStepImage() {
  return (
    <>
      <StepLabel step={4} total={5} title="Poster eveniment" sub="JPG sau PNG, recomandat 1080×1350 px (raport 4:5)."/>
      <div style={{aspectRatio:'4/5', border:'2px dashed #3F3F46', borderRadius:16, background:'#131316', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:10, cursor:'pointer'}}>
        <div style={{width:48, height:48, borderRadius:12, background:'rgba(91,30,220,0.15)', display:'flex', alignItems:'center', justifyContent:'center'}}>
          <Icon name="download" size={20} color="#A77BFF"/>
        </div>
        <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:14, color:'#fff', letterSpacing:'-0.01em'}}>Trage o imagine aici</div>
        <div className="t-muted" style={{fontSize:11}}>sau apasă pentru a alege</div>
      </div>
    </>
  );
}

function CEStepReview() {
  return (
    <>
      <StepLabel step={5} total={5} title="Verifică și publică" sub="Asigură-te că totul este în regulă. Poți edita oricând."/>
      <div className="card elevated" style={{marginBottom:14}}>
        <KV k="Nume" v="Beach, Please! Festival"/>
        <KV k="Dată" v="13 dec 2025, 16:00"/>
        <KV k="Locație" v="Costinești, RO"/>
        <KV k="Categorie" v="Festival"/>
        <KV k="Bilete" v="2 tipuri (140 buc.)"/>
        <KV k="Artiști" v="3 (Azteca, Antonio DJ, DJ 777)"/>
      </div>
      <div className="card" style={{padding:14, background:'rgba(34,197,94,0.06)', border:'1px solid rgba(34,197,94,0.25)'}}>
        <div style={{display:'flex', gap:10}}>
          <Icon name="check" size={18} color="#22C55E"/>
          <div style={{flex:1}}>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>Gata de publicare</div>
            <div className="t-muted" style={{fontSize:11, marginTop:3}}>După publicare, evenimentul va fi vizibil pe 2nite.ro și în aplicație.</div>
          </div>
        </div>
      </div>
    </>
  );
}

// =================================================================
// ORGANIZER ONBOARDING (multi-step register)
// =================================================================
function OrganizerOnboardingScreen({ onBack, onDone }) {
  const [step, setStep] = React.useState(0);
  const steps = ['Date personale','Date firmă','Plăți','Contract'];
  const next = () => step < steps.length - 1 ? setStep(step + 1) : onDone();
  const prev = () => step === 0 ? onBack() : setStep(step - 1);

  return (
    <div className="screen fade-in">
      <TopBar onBack={prev} title="Devino organizator" sub={`Pas ${step+1} / ${steps.length}`}/>
      <div className="screen-scroll" style={{padding:'0 20px 24px'}}>
        {/* Step indicator with labels */}
        <div style={{display:'flex', alignItems:'flex-start', gap:6, padding:'4px 0 22px'}}>
          {steps.map((label, i) => (
            <div key={label} style={{flex:1, textAlign:'center'}}>
              <div style={{width:28, height:28, borderRadius:'50%', background: i <= step ? '#5B1EDC' : '#27272A', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 6px', transition:'background 200ms'}}>
                {i < step ? <Icon name="check" size={14} color="#fff" strokeWidth={3}/> : <span style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:11, color: i <= step ? '#fff' : '#71717A'}}>{i+1}</span>}
              </div>
              <div style={{fontFamily:'var(--font-secondary)', fontSize:9, color: i <= step ? '#fff' : '#52525B', fontWeight:600, lineHeight:1.3, letterSpacing:0.2}}>{label}</div>
            </div>
          ))}
        </div>

        {step === 0 && <OOStepPersonal/>}
        {step === 1 && <OOStepCompany/>}
        {step === 2 && <OOStepPayments/>}
        {step === 3 && <OOStepContract/>}

        <button className="btn primary" style={{marginTop:24}} onClick={next}>
          {step === steps.length - 1 ? 'Semnez și finalizez' : 'Continuă'}
        </button>
      </div>
    </div>
  );
}

function OOStepPersonal() {
  return (
    <>
      <h2 className="h-section" style={{marginBottom:14}}>Date personale</h2>
      <div className="card elevated" style={{padding:16}}>
        <div style={{display:'flex', flexDirection:'column', gap:14}}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
            <div><label className="label">Prenume *</label><input className="input" placeholder="Lois"/></div>
            <div><label className="label">Nume *</label><input className="input" placeholder="Becket"/></div>
          </div>
          <div><label className="label">Email *</label><input className="input" placeholder="hello@2nite.ro"/></div>
          <div><label className="label">Telefon *</label><input className="input" placeholder="+40 723 ..."/></div>
          <div><label className="label">Parolă *</label><input className="input" type="password" placeholder="Min. 8 caractere"/></div>
        </div>
      </div>
    </>
  );
}

function OOStepCompany() {
  return (
    <>
      <h2 className="h-section" style={{marginBottom:14}}>Date companie</h2>
      <div className="card elevated" style={{padding:16, marginBottom:14}}>
        <div style={{display:'flex', flexDirection:'column', gap:14}}>
          <div><label className="label">Nume entitate juridică *</label><input className="input" placeholder="2NITE MEDIA S.R.L."/></div>
          <div>
            <label className="label">Tip entitate *</label>
            <select className="input" style={{appearance:'none', backgroundImage:'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2371717A\' stroke-width=\'2.5\'><path d=\'m6 9 6 6 6-6\'/></svg>")', backgroundRepeat:'no-repeat', backgroundPosition:'right 14px center', paddingRight:36}}>
              <option>Societate cu răspundere limitată (S.R.L.)</option>
              <option>Persoană fizică autorizată (P.F.A.)</option>
              <option>Întreprindere individuală (I.I.)</option>
              <option>Societate pe acțiuni (S.A.)</option>
              <option>ONG / Asociație</option>
            </select>
          </div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
            <div><label className="label">CUI *</label><input className="input" placeholder="RO 43217842"/></div>
            <div><label className="label">Reg. Comerț *</label><input className="input" placeholder="J40/12842/2022"/></div>
          </div>
          <div><label className="label">Sediu social *</label><input className="input" placeholder="Str. Calea Victoriei nr. 21"/></div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
            <div><label className="label">Oraș *</label><input className="input" placeholder="București"/></div>
            <div><label className="label">Cod poștal</label><input className="input" placeholder="010073"/></div>
          </div>
        </div>
      </div>

      <h2 className="h-section" style={{marginBottom:14}}>Reprezentant legal</h2>
      <div className="card elevated" style={{padding:16}}>
        <div style={{display:'flex', flexDirection:'column', gap:14}}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
            <div><label className="label">Prenume *</label><input className="input" placeholder="Lois"/></div>
            <div><label className="label">Nume *</label><input className="input" placeholder="Becket"/></div>
          </div>
          <div><label className="label">CNP *</label><input className="input" placeholder="1850521424212"/></div>
          <div><label className="label">Funcție *</label><input className="input" placeholder="Administrator"/></div>
          <div><label className="label">Adresă domiciliu *</label><input className="input" placeholder="Strada, nr, oraș"/></div>
        </div>
      </div>
    </>
  );
}

function OOStepPayments() {
  return (
    <>
      <h2 className="h-section" style={{marginBottom:14}}>Setare plăți</h2>
      <p className="t-muted" style={{marginBottom:18, lineHeight:1.5}}>2nite folosește Stripe pentru a procesa toate plățile. Banii ajung direct în contul tău bancar, configurat prin Stripe.</p>

      <div className="card elevated" style={{padding:20, marginBottom:14, textAlign:'center'}}>
        <div style={{width:80, height:54, borderRadius:8, background:'#635BFF', display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:14}}>
          <span style={{fontFamily:'var(--font-secondary)', fontWeight:700, fontSize:22, color:'#fff', letterSpacing:'-0.02em'}}>stripe</span>
        </div>
        <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:15, color:'#fff', marginBottom:6}}>Conectează contul Stripe</div>
        <div className="t-muted" style={{fontSize:12, marginBottom:18, lineHeight:1.5}}>Vei fi redirecționat către Stripe pentru a-ți crea sau conecta contul. Acolo vei adăuga și IBAN-ul pentru payout-uri.</div>
        <button className="btn pill" style={{padding:'12px 22px'}}>Conectează cu Stripe</button>
      </div>

      <div className="card" style={{padding:14, background:'rgba(91,30,220,0.08)', border:'1px solid rgba(91,30,220,0.25)'}}>
        <div style={{display:'flex', gap:10}}>
          <Icon name="alert" size={18} color="#A77BFF"/>
          <div style={{flex:1}}>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>De ce Stripe?</div>
            <div className="t-muted" style={{fontSize:11, marginTop:3, lineHeight:1.5}}>Plățile sunt securizate PCI-DSS, payout-urile se procesează automat săptămânal și ai vizibilitate completă asupra fiecărei tranzacții.</div>
          </div>
        </div>
      </div>
    </>
  );
}

function OOStepContract() {
  const [accepted, setAccepted] = React.useState(false);
  return (
    <>
      <h2 className="h-section" style={{marginBottom:14}}>Semnare contract</h2>
      <p className="t-muted" style={{marginBottom:18, lineHeight:1.5}}>Acesta este contractul de colaborare cu 2nite. Citește-l integral, apoi semnează pentru a finaliza.</p>

      <div className="card elevated" style={{padding:14, marginBottom:14}}>
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:12}}>
          <div style={{width:36, height:36, borderRadius:8, background:'rgba(91,30,220,0.18)', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <Icon name="download" size={16} color="#A77BFF"/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>Contract Organizator — 2nite.pdf</div>
            <div className="t-muted" style={{fontSize:11}}>v.2024.1 · 8 pagini</div>
          </div>
          <button className="btn small" style={{padding:'8px 12px'}}>Previzualizează</button>
        </div>

        <div style={{padding:14, background:'#0d0d10', borderRadius:10, fontFamily:'var(--font-secondary)', fontSize:11, color:'#A1A1AA', lineHeight:1.6, maxHeight:160, overflowY:'auto'}}>
          <p style={{marginTop:0}}>Prezentul contract de colaborare se încheie între 2NITE MEDIA S.R.L., în calitate de prestator, și Organizator, în calitate de beneficiar.</p>
          <p>Art. 1. Obiectul contractului: prestatorul oferă platforma 2nite pentru listarea evenimentelor și vânzarea de bilete.</p>
          <p>Art. 2. Comisioane: 2nite percepe un comision de 3% + 1.5 RON / bilet vândut.</p>
          <p style={{marginBottom:0}}>Art. 3. Plata: payout-ul se procesează săptămânal, în contul bancar al organizatorului…</p>
        </div>
      </div>

      <button onClick={()=>setAccepted(!accepted)} style={{width:'100%', display:'flex', alignItems:'flex-start', gap:10, padding:14, background:'#131316', border:`1px solid ${accepted ? '#5B1EDC' : '#1f1f23'}`, borderRadius:12, cursor:'pointer', textAlign:'left'}}>
        <div style={{width:20, height:20, borderRadius:6, background: accepted ? '#5B1EDC' : 'transparent', border:`1.5px solid ${accepted ? '#5B1EDC' : '#3F3F46'}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:1}}>
          {accepted && <Icon name="check" size={12} color="#fff" strokeWidth={3}/>}
        </div>
        <div style={{fontFamily:'var(--font-secondary)', fontSize:12, color:'#D4D4D8', lineHeight:1.5}}>
          Am citit și sunt de acord cu termenii contractului de colaborare cu 2nite și cu <span style={{color:'#A77BFF'}}>Politica de confidențialitate</span>.
        </div>
      </button>
    </>
  );
}

// =================================================================
// INLINE SHEETS (Ticket type, Promo code, Invitation, Notification, Staff, Export)
// =================================================================

function AddTicketTypeSheet({ open, onClose, onSave, editing }) {
  if (!open) return null;
  const isEdit = !!editing;
  return (
    <Sheet open={open} onClose={onClose} title={isEdit ? `Editează „${editing.name}"` : 'Tip de bilet nou'}>
      <div style={{display:'flex', flexDirection:'column', gap:14, paddingBottom:14}}>
        <div><label className="label">Nume *</label><input className="input" placeholder="VIP, Standard, Early-Bird..." defaultValue={editing?.name || ''}/></div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
          <div><label className="label">Preț (RON) *</label><input className="input" placeholder="240" defaultValue={editing?.price || ''}/></div>
          <div><label className="label">Cantitate *</label><input className="input" placeholder="100" defaultValue={editing?.total || ''}/></div>
        </div>
        <div>
          <label className="label">Valabil de la</label>
          <input className="input" placeholder="01/12/2025 00:00"/>
        </div>
        <div>
          <label className="label">Valabil până la</label>
          <input className="input" placeholder="13/12/2025 16:00"/>
        </div>
        <div>
          <label className="label">Descriere (opțional)</label>
          <textarea className="input" rows={3} placeholder="Ce include acest bilet?" style={{resize:'none', fontFamily:'var(--font-secondary)', lineHeight:1.5}}/>
        </div>
        <Toggle lbl="Vânzare activă" sub="Biletul apare la cumpărare" on={editing ? editing.active : true}/>
        <button className="btn primary" onClick={onSave}>{isEdit ? 'Salvează modificările' : 'Salvează'}</button>
        {isEdit && (
          <button onClick={onClose} style={{width:'100%', background:'transparent', border:'1px solid rgba(239,68,68,0.4)', borderRadius:12, padding:'13px 20px', color:'#F87171', fontFamily:'var(--font-primary)', fontWeight:600, fontSize:13, cursor:'pointer'}}>
            <Icon name="trash" size={14}/> Șterge tipul de bilet
          </button>
        )}
      </div>
    </Sheet>
  );
}

function AddPromoCodeSheet({ open, onClose, onSave }) {
  if (!open) return null;
  return (
    <Sheet open={open} onClose={onClose} title="Cod de reducere nou">
      <div style={{display:'flex', flexDirection:'column', gap:14, paddingBottom:14}}>
        <div><label className="label">Cod *</label><input className="input" placeholder="EARLY20" style={{fontFamily:'var(--font-mono)', textTransform:'uppercase'}}/></div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
          <div>
            <label className="label">Tip</label>
            <select className="input" style={{appearance:'none'}}>
              <option>Procent (%)</option>
              <option>Sumă fixă (RON)</option>
            </select>
          </div>
          <div><label className="label">Valoare *</label><input className="input" placeholder="20"/></div>
        </div>
        <div><label className="label">Nr. utilizări maxime</label><input className="input" placeholder="100"/></div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
          <div><label className="label">Valabil de la</label><input className="input" placeholder="01/11/2025"/></div>
          <div><label className="label">Valabil până la</label><input className="input" placeholder="12/12/2025"/></div>
        </div>
        <div>
          <label className="label">Aplicabil pentru</label>
          <select className="input" style={{appearance:'none'}}>
            <option>Toate biletele</option>
            <option>VIP</option>
            <option>Standard</option>
            <option>Early-Bird</option>
          </select>
        </div>
        <button className="btn primary" onClick={onSave}>Salvează cod</button>
      </div>
    </Sheet>
  );
}

function SendInvitationSheet({ open, onClose, onSend }) {
  const [kind, setKind] = React.useState('nominala'); // nominala | nenominala | guestlist
  React.useEffect(() => { if (open) setKind('nominala'); }, [open]);
  if (!open) return null;

  const kinds = [
    { id:'nominala', lbl:'Nominală', sub:'Bilet personalizat trimis pe email' },
    { id:'nenominala', lbl:'Nenominală', sub:'Coduri pe care le distribui cui vrei tu' },
    { id:'guestlist', lbl:'Guestlist', sub:'Doar nume — verificare la intrare' },
  ];

  return (
    <Sheet open={open} onClose={onClose} title="Trimite invitații">
      <div style={{display:'flex', flexDirection:'column', gap:14, paddingBottom:14}}>
        <p className="t-muted" style={{marginTop:0, marginBottom:0}}>Alege tipul de invitație. Toate sunt gratuite pentru destinatari.</p>

        {/* Type selector */}
        <div style={{display:'flex', flexDirection:'column', gap:8}}>
          {kinds.map(k => (
            <button key={k.id} onClick={()=>setKind(k.id)} style={{display:'flex', alignItems:'center', gap:12, padding:12, background: kind === k.id ? 'rgba(91,30,220,0.12)' : '#131316', border:`1px solid ${kind === k.id ? '#5B1EDC' : '#1f1f23'}`, borderRadius:12, cursor:'pointer', textAlign:'left', transition:'all 200ms'}}>
              <div style={{width:20, height:20, borderRadius:'50%', border:`1.5px solid ${kind === k.id ? '#A77BFF' : '#3F3F46'}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                {kind === k.id && <div style={{width:10, height:10, borderRadius:'50%', background:'#A77BFF'}}/>}
              </div>
              <div style={{flex:1, minWidth:0}}>
                <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em'}}>{k.lbl}</div>
                <div className="t-muted" style={{fontSize:11, marginTop:2}}>{k.sub}</div>
              </div>
            </button>
          ))}
        </div>

        <div>
          <label className="label">Tip bilet *</label>
          <select className="input" style={{appearance:'none'}}>
            <option>Invitație — gratuit</option>
            <option>VIP — invitație</option>
            <option>Early-Bird</option>
          </select>
        </div>

        {/* Per-kind fields */}
        {kind === 'nominala' && (
          <>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
              <div><label className="label">Prenume *</label><input className="input" placeholder="Andrei"/></div>
              <div><label className="label">Nume *</label><input className="input" placeholder="Popescu"/></div>
            </div>
            <div><label className="label">Email *</label><input className="input" placeholder="andrei@invitat.ro"/></div>
            <div><label className="label">Cantitate</label><input className="input" placeholder="1" defaultValue="1"/></div>
          </>
        )}
        {kind === 'nenominala' && (
          <>
            <div><label className="label">Cantitate coduri *</label><input className="input" placeholder="10"/></div>
            <div className="card" style={{padding:12, background:'rgba(91,30,220,0.08)', border:'1px solid rgba(91,30,220,0.25)'}}>
              <div style={{display:'flex', gap:10}}>
                <Icon name="alert" size={16} color="#A77BFF"/>
                <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#D4D4D8', lineHeight:1.5, flex:1}}>
                  Vei primi o listă de coduri unice pe care le poți distribui cui vrei. Fiecare cod e valabil pentru un singur acces.
                </div>
              </div>
            </div>
          </>
        )}
        {kind === 'guestlist' && (
          <>
            <div><label className="label">Nume invitat *</label><input className="input" placeholder="Andrei Popescu"/></div>
            <div><label className="label">+1 / însoțitori</label><input className="input" placeholder="0" defaultValue="0"/></div>
            <div className="card" style={{padding:12, background:'rgba(34,197,94,0.08)', border:'1px solid rgba(34,197,94,0.25)'}}>
              <div style={{display:'flex', gap:10}}>
                <Icon name="check" size={16} color="#22C55E"/>
                <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#D4D4D8', lineHeight:1.5, flex:1}}>
                  Numele apare pe lista verificată la intrare. Nu se trimite niciun email — staff-ul îi bifează manual când ajung.
                </div>
              </div>
            </div>
          </>
        )}

        <button className="btn primary" onClick={onSend}>
          {kind === 'nenominala' ? 'Generează coduri' : kind === 'guestlist' ? 'Adaugă pe guestlist' : 'Trimite invitația'}
        </button>

        <div style={{display:'flex', alignItems:'center', gap:12, margin:'8px 0'}}>
          <div style={{flex:1, height:1, background:'#27272A'}}/>
          <span className="t-muted" style={{fontSize:11}}>sau</span>
          <div style={{flex:1, height:1, background:'#27272A'}}/>
        </div>

        <div className="card elevated" style={{padding:14}}>
          <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:10}}>
            <div style={{width:36, height:36, borderRadius:8, background:'rgba(34,197,94,0.15)', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <Icon name="download" size={16} color="#22C55E"/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>Importă din Excel</div>
              <div className="t-muted" style={{fontSize:11, marginTop:2}}>Trimite invitații în masă cu un fișier .xlsx</div>
            </div>
          </div>
          <div style={{padding:'10px 12px', background:'#0d0d10', borderRadius:10, border:'1px dashed #3F3F46', textAlign:'center'}}>
            <div className="t-muted" style={{fontSize:11}}>Apasă pentru a alege fișier</div>
          </div>
        </div>
      </div>
    </Sheet>
  );
}

function SendNotificationSheet({ open, onClose, onSend }) {
  if (!open) return null;
  return (
    <Sheet open={open} onClose={onClose} title="Notificare clienți">
      <div style={{display:'flex', flexDirection:'column', gap:14, paddingBottom:14}}>
        <p className="t-muted" style={{marginTop:0, marginBottom:0}}>Trimite un email tuturor clienților care au cumpărat bilete la acest eveniment.</p>
        <div><label className="label">Subiect *</label><input className="input" placeholder="Schimbări importante despre eveniment"/></div>
        <div>
          <label className="label">Mesaj *</label>
          <textarea className="input" rows={6} placeholder="Salut! Te anunțăm că..." style={{resize:'none', fontFamily:'var(--font-secondary)', lineHeight:1.5}}/>
        </div>
        <div style={{padding:'10px 12px', background:'#0d0d10', borderRadius:10, border:'1px dashed #3F3F46', textAlign:'center'}}>
          <Icon name="camera" size={16} color="#71717A"/>
          <div className="t-muted" style={{fontSize:11, marginTop:4}}>Atașează o imagine (opțional)</div>
        </div>
        <button className="btn primary" onClick={onSend}>Trimite notificare</button>
      </div>
    </Sheet>
  );
}

function AddStaffSheet({ open, onClose, onSend, eventScope }) {
  const [step, setStep] = React.useState(0);
  const [role, setRole] = React.useState(null);
  React.useEffect(() => { if (open) { setStep(0); setRole(null); } }, [open]);
  if (!open) return null;

  const roles = [
    { id:'admin', lbl:'Admin', sub:'Acces complet la organizație și evenimente', icon:'settings' },
    { id:'staff', lbl:'Staff', sub:'Acces la evenimentele asignate', icon:'user' },
    { id:'scanner', lbl:'Scanner', sub:'Poate doar scana bilete la intrare', icon:'qrcode' },
    { id:'finance', lbl:'Finance', sub:'Vede rapoarte financiare și payout-uri', icon:'wallet' },
  ];

  return (
    <Sheet open={open} onClose={onClose} title={step === 0 ? 'Alege rolul' : 'Trimite invitație'}>
      <div style={{display:'flex', flexDirection:'column', gap:12, paddingBottom:14}}>
        {step === 0 && (
          <>
            <p className="t-muted" style={{marginTop:0}}>Selectează rolul pe care îl va avea noul membru al echipei.</p>
            {roles.map(r => (
              <button key={r.id} onClick={()=>{ setRole(r); setStep(1); }} style={{display:'flex', alignItems:'center', gap:12, padding:14, background:'#131316', border:'1px solid #1f1f23', borderRadius:12, cursor:'pointer', textAlign:'left', width:'100%'}}>
                <div style={{width:40, height:40, borderRadius:10, background:'rgba(91,30,220,0.18)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                  <Icon name={r.icon} size={18} color="#A77BFF"/>
                </div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em'}}>{r.lbl}</div>
                  <div className="t-muted" style={{fontSize:11, marginTop:2}}>{r.sub}</div>
                </div>
                <Icon name="chevron" size={14} color="#52525B"/>
              </button>
            ))}
          </>
        )}
        {step === 1 && (
          <>
            <div style={{display:'flex', alignItems:'center', gap:10, padding:'10px 12px', background:'#1f1f23', borderRadius:10}}>
              <div style={{width:32, height:32, borderRadius:8, background:'rgba(91,30,220,0.18)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                <Icon name={role.icon} size={14} color="#A77BFF"/>
              </div>
              <div style={{flex:1, minWidth:0}}>
                <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'#71717A', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:700}}>Rol</div>
                <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff'}}>{role.lbl}</div>
              </div>
              <button onClick={()=>setStep(0)} style={{background:'transparent', border:'none', color:'#A77BFF', fontFamily:'var(--font-primary)', fontWeight:600, fontSize:11, cursor:'pointer'}}>Schimbă</button>
            </div>
            <div><label className="label">Email membru *</label><input className="input" placeholder="membru@2nite.ro"/></div>
            {eventScope && (
              <div className="card" style={{padding:12, background:'rgba(91,30,220,0.08)', border:'1px solid rgba(91,30,220,0.25)'}}>
                <div style={{fontFamily:'var(--font-secondary)', fontSize:11, color:'#A77BFF', fontWeight:600}}>Doar pentru evenimentul „{eventScope}"</div>
                <div className="t-muted" style={{fontSize:10, marginTop:3}}>Membrul va avea acces doar la acest eveniment.</div>
              </div>
            )}
            <button className="btn primary" onClick={onSend}>Trimite invitația</button>
          </>
        )}
      </div>
    </Sheet>
  );
}

// =================================================================
// CHOOSE EVENT TO SCAN
// =================================================================
function ChooseScanEventScreen({ events, onClose, onPick }) {
  const [q, setQ] = React.useState('');
  const list = events
    .filter(e => e.status !== 'past')
    .filter(e => q ? e.name.toLowerCase().includes(q.toLowerCase()) : true);
  return (
    <div className="screen fade-in">
      <TopBar onBack={onClose} title="Scanner" sub="Alege evenimentul"/>
      <div className="screen-scroll" style={{padding:'0 20px 24px'}}>
        <h1 className="h-page" style={{marginBottom:6}}>Ce eveniment scanezi?</h1>
        <p className="t-muted" style={{marginBottom:18, lineHeight:1.5}}>Alege evenimentul la care vrei să scanezi bilete. Vei putea schimba oricând.</p>

        <div style={{position:'relative', marginBottom:14}}>
          <input className="input" placeholder="Caută eveniment..." value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:38, fontSize:13}}/>
          <div style={{position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#71717A', pointerEvents:'none'}}><Icon name="search" size={16}/></div>
        </div>

        {list.length === 0 ? (
          <div style={{padding:'40px 0', textAlign:'center'}}>
            <Icon name="calendar" size={36} color="#3F3F46"/>
            <div className="t-muted" style={{marginTop:14, fontSize:13}}>Niciun eveniment activ</div>
          </div>
        ) : (
          <div style={{display:'flex', flexDirection:'column', gap:10}}>
            {list.map(e => {
              const scanPct = Math.round((e.scannedTickets/e.totalTickets) * 100);
              return (
                <button key={e.id} onClick={()=>onPick(e.id)} style={{display:'flex', alignItems:'center', gap:12, padding:12, background:'#131316', border:'1px solid #1f1f23', borderRadius:14, cursor:'pointer', textAlign:'left', width:'100%'}}>
                  <div className="event-poster" style={{backgroundImage:`url(${e.poster})`, width:60, height:'auto', aspectRatio:'4/5', flexShrink:0}}/>
                  <div style={{flex:1, minWidth:0}}>
                    <div style={{fontFamily:'var(--font-primary)', fontWeight:700, fontSize:13, color:'#fff', letterSpacing:'-0.01em', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{e.name}</div>
                    <div className="t-muted" style={{fontSize:11, marginTop:3}}>{e.date}</div>
                    <div style={{display:'flex', alignItems:'center', gap:8, marginTop:8}}>
                      <div className="progress" style={{flex:1, height:4}}>
                        <div className="fill" style={{width: scanPct + '%', background: scanPct === 0 ? '#5B1EDC' : '#22C55E'}}/>
                      </div>
                      <div style={{fontFamily:'var(--font-secondary)', fontSize:10, color:'#A1A1AA', fontWeight:600, whiteSpace:'nowrap'}}>{e.scannedTickets}/{e.totalTickets}</div>
                    </div>
                  </div>
                  <div style={{width:36, height:36, borderRadius:10, background:'rgba(91,30,220,0.18)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                    <Icon name="qrcode" size={16} color="#A77BFF"/>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, {
  CreateEventScreen, OrganizerOnboardingScreen, ChooseScanEventScreen,
  AddTicketTypeSheet, AddPromoCodeSheet,
  SendInvitationSheet, SendNotificationSheet, AddStaffSheet
});
