"use client";
import{useState}from"react";
import{ArrowRight,Shield,CheckCircle,User,Building2,Zap,Globe,Users}from"lucide-react";
const C=["United States","India","United Kingdom","Canada","Australia","Germany","France","Singapore","UAE","Japan","Brazil","South Africa","Nigeria","Indonesia","Malaysia","Mexico","Other"];
const P=[{icon:<Zap size={15}/>,t:"First access to Q-Score™ beta"},{icon:<Globe size={15}/>,t:"Lifetime QR identity reserved"},{icon:<Users size={15}/>,t:"Founding community member"}];
export default function WaitlistPage(){
  const[role,setRole]=useState("individual");
  const[submitted,setSubmitted]=useState(false);
  const[loading,setLoading]=useState(false);
  const[form,setForm]=useState({name:"",contact:"",email:"",country:"",orgName:"",poc:"",workEmail:"",website:""});
  const submit=(e)=>{e.preventDefault();setLoading(true);setTimeout(()=>{setLoading(false);setSubmitted(true);},1100);};
  if(submitted)return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)",paddingTop:"64px",paddingInline:"20px"}}>
      <div style={{textAlign:"center",maxWidth:"440px"}}>
        <div style={{width:"80px",height:"80px",borderRadius:"20px",background:"var(--a)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px",boxShadow:"0 12px 40px var(--aglow)",animation:"scaleIn .5s cubic-bezier(.34,1.56,.64,1) forwards"}}><CheckCircle size={36} color="white"/></div>
        <h1 style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontWeight:400,fontSize:"2.4rem",color:"var(--t1)",marginBottom:"14px"}}>You're on the list!</h1>
        <p style={{color:"var(--t3)",fontSize:"1.05rem",lineHeight:1.75,marginBottom:"28px"}}>We'll notify you when GrowQR opens private beta in Q1–Q2 2026.</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:"10px",justifyContent:"center"}}>
          {["Q-SCORE™ Ready","Lifetime QR Reserved","Early Access"].map(t=>(
            <span key={t} style={{padding:"7px 16px",borderRadius:"99px",background:"var(--asoft)",border:"1px solid rgba(194,113,79,.2)",color:"var(--a)",fontSize:"13px",fontWeight:700}}>✓ {t}</span>
          ))}
        </div>
      </div>
    </div>
  );
  return(
    <div style={{minHeight:"100vh",background:"var(--bg)",paddingTop:"64px",paddingBlock:"64px 60px",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(var(--b) 1.5px,transparent 1.5px)",backgroundSize:"32px 32px",opacity:.7,pointerEvents:"none"}}/>
      <div className="W" style={{position:"relative",maxWidth:"1040px"}}>
        <div style={{display:"grid",gridTemplateColumns:"2fr 3fr",gap:"clamp(36px,5vw,64px)",alignItems:"start"}} className="wg">
          <div>
            <div className="badge badge-a afu" style={{marginBottom:"20px"}}>
              <span style={{width:"6px",height:"6px",borderRadius:"50%",background:"var(--a)",animation:"pulseDot 2s ease-in-out infinite"}}/>Limited Access
            </div>
            <h1 className="d-lg afu" style={{animationDelay:".08s",marginBottom:"16px",fontStyle:"italic"}}>Join the GrowQR <span className="ta">Waitlist</span></h1>
            <p className="afu" style={{color:"var(--t3)",lineHeight:1.8,marginBottom:"28px",fontSize:"15px",animationDelay:".15s"}}>Turn your skills into a measurable Q-Score. Be among the first to claim your lifetime QR identity.</p>
            <div className="afu" style={{display:"flex",flexDirection:"column",gap:"12px",marginBottom:"32px",animationDelay:".2s"}}>
              {P.map((p,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:"12px"}}>
                  <div style={{width:"36px",height:"36px",borderRadius:"10px",background:"var(--asoft)",border:"1px solid rgba(194,113,79,.15)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--a)",flexShrink:0}}>{p.icon}</div>
                  <p style={{fontSize:"14px",fontWeight:600,color:"var(--t2)"}}>{p.t}</p>
                </div>
              ))}
            </div>
            <div className="card afu" style={{padding:"20px",animationDelay:".25s"}}>
              <p className="mono" style={{fontSize:"10px",fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"var(--t4)",marginBottom:"14px"}}>Growing Ecosystem</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"10px"}}>
                {[{n:"100k+",l:"Pipeline"},{n:"5+",l:"Countries"},{n:"10+",l:"Enterprises"}].map(s=>(
                  <div key={s.l} style={{textAlign:"center"}}>
                    <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"1.5rem",color:"var(--a)",lineHeight:1}}>{s.n}</div>
                    <div style={{fontSize:"11px",color:"var(--t4)",marginTop:"3px"}}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="card asi" style={{borderRadius:"22px",overflow:"hidden",boxShadow:"var(--s5)",animationDelay:".1s"}}>
            <div style={{padding:"18px 24px",background:"var(--sur2)",borderBottom:"1px solid var(--b)",display:"flex",alignItems:"center",gap:"10px"}}>
              <div style={{width:"8px",height:"8px",borderRadius:"50%",background:"var(--a)"}}/>
              <div>
                <p style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:"15px",color:"var(--t1)"}}>Join the GrowQR Waitlist</p>
                <p style={{fontSize:"12px",color:"var(--t4)"}}>Turn your skills into a measurable Q-Score</p>
              </div>
            </div>
            <div style={{padding:"clamp(20px,3vw,32px)"}}>
              <div style={{display:"flex",padding:"5px",borderRadius:"12px",background:"var(--sur3)",marginBottom:"22px"}}>
                {[{id:"individual",l:"Individuals",icon:<User size={14}/>},{id:"organisation",l:"Organisation",icon:<Building2 size={14}/>}].map(r=>(
                  <button key={r.id} type="button" onClick={()=>setRole(r.id)} style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:"7px",padding:"10px",borderRadius:"9px",fontSize:"13.5px",fontWeight:700,fontFamily:"'Outfit',sans-serif",border:"none",cursor:"pointer",background:role===r.id?"var(--sur)":"transparent",color:role===r.id?"var(--t1)":"var(--t4)",boxShadow:role===r.id?"var(--s1)":"none",transition:"all .18s"}}>{r.icon}{r.l}</button>
                ))}
              </div>
              <form onSubmit={submit} style={{display:"flex",flexDirection:"column",gap:"14px"}}>
                {role==="individual"?(
                  <>
                    <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Name <span style={{color:"var(--a)"}}>*</span></label><input required type="text" placeholder="Your full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="inp"/></div>
                    <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Contact No.</label><input type="tel" placeholder="+1 234 567 8900" value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} className="inp"/></div>
                    <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Email ID <span style={{color:"var(--a)"}}>*</span></label><input required type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="inp"/></div>
                    <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Country <span style={{color:"var(--a)"}}>*</span></label><select required value={form.country} onChange={e=>setForm({...form,country:e.target.value})} className="inp"><option value="">Select your country…</option>{C.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
                  </>
                ):(
                  <>
                    <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Organisation Name <span style={{color:"var(--a)"}}>*</span></label><input required type="text" placeholder="Your company name" value={form.orgName} onChange={e=>setForm({...form,orgName:e.target.value})} className="inp"/></div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
                      <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Point of Contact <span style={{color:"var(--a)"}}>*</span></label><input required type="text" placeholder="Contact name" value={form.poc} onChange={e=>setForm({...form,poc:e.target.value})} className="inp"/></div>
                      <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Contact No.</label><input type="tel" placeholder="+1 234…" value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} className="inp"/></div>
                    </div>
                    <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Work Email <span style={{color:"var(--a)"}}>*</span></label><input required type="email" placeholder="contact@company.com" value={form.workEmail} onChange={e=>setForm({...form,workEmail:e.target.value})} className="inp"/></div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
                      <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Country <span style={{color:"var(--a)"}}>*</span></label><select required value={form.country} onChange={e=>setForm({...form,country:e.target.value})} className="inp"><option value="">Select…</option>{C.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
                      <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"7px"}}>Website</label><input type="url" placeholder="https://…" value={form.website} onChange={e=>setForm({...form,website:e.target.value})} className="inp"/></div>
                    </div>
                  </>
                )}
                <button type="submit" disabled={loading} className="btn btn-dark" style={{width:"100%",justifyContent:"center",padding:"14px",borderRadius:"12px",fontSize:"15px",marginTop:"4px",opacity:loading?.8:1}}>
                  {loading?<><span style={{width:"16px",height:"16px",border:"2px solid rgba(255,255,255,.2)",borderTopColor:"var(--bg)",borderRadius:"50%",display:"inline-block",animation:"spin .8s linear infinite"}}/> Processing…</>:<>Join the Waitlist <ArrowRight size={15}/></>}
                </button>
                <p style={{textAlign:"center",fontSize:"12px",color:"var(--t4)",display:"flex",alignItems:"center",justifyContent:"center",gap:"6px"}}><Shield size={11}/> Your information is secure. We respect your privacy.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.wg{grid-template-columns:1fr!important;}}`}</style>
    </div>
  );
}
