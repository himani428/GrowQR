"use client";
import{useState}from"react";
import{Mail,Clock,MapPin,Send,CheckCircle}from"lucide-react";
import{useReveal}from"@/lib/reveal";
const INFO=[
  {icon:<Mail size={18}/>,label:"Email Us",value:"support@growqr.ai",sub:"We respond within 24 hours",href:"mailto:support@growqr.ai"},
  {icon:<Clock size={18}/>,label:"Business Hours",value:"Mon – Fri, 9AM – 6PM EST",sub:"Weekend support available"},
  {icon:<MapPin size={18}/>,label:"US Office",value:"New Jersey, USA",sub:"103 Carnegie Center Drive, Princeton, NJ 08540",badge:"HQ"},
  {icon:<MapPin size={18}/>,label:"India Office",value:"Noida, India",sub:"Front Entry, 4th Floor, Wesource Building, Sector-125"},
];
export default function ContactPage(){
  useReveal();
  const[type,setType]=useState("general");
  const[submitted,setSubmitted]=useState(false);
  const[loading,setLoading]=useState(false);
  const[form,setForm]=useState({name:"",email:"",subject:"",message:""});
  const submit=(e)=>{e.preventDefault();setLoading(true);setTimeout(()=>{setLoading(false);setSubmitted(true);},1100);};
  return(
    <div style={{paddingTop:"64px"}}>
      <section className="section" style={{background:"var(--bg)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(var(--b) 1.5px,transparent 1.5px)",backgroundSize:"32px 32px",opacity:.7,pointerEvents:"none"}}/>
        <div className="W" style={{position:"relative",textAlign:"center"}}>
          <div className="eyebrow afu" style={{justifyContent:"center",marginBottom:"18px"}}>Get in Touch</div>
          <h1 className="d-xl afu" style={{animationDelay:".08s",marginBottom:"18px",fontStyle:"italic"}}>Let's Build <span className="ta">Together</span></h1>
          <p className="afu" style={{fontSize:"1.1rem",color:"var(--t3)",animationDelay:".15s"}}>Have a question? We'd love to hear from you.</p>
        </div>
      </section>
      <section className="section-sm" style={{background:"var(--bg2)",borderBlock:"1px solid var(--b)"}}>
        <div className="W">
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"14px"}}>
            {INFO.map((c,i)=>(
              <div key={i} className={`card card-glow rv d${i+1}`} style={{padding:"22px"}}>
                <div style={{width:"40px",height:"40px",borderRadius:"10px",background:"var(--asoft)",border:"1px solid rgba(194,113,79,.15)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--a)",marginBottom:"14px"}}>{c.icon}</div>
                <div className="mono" style={{fontSize:"9px",fontWeight:600,letterSpacing:".12em",color:"var(--t4)",textTransform:"uppercase",marginBottom:"6px"}}>{c.label}</div>
                <div style={{display:"flex",alignItems:"center",gap:"7px",marginBottom:"5px"}}>
                  <p style={{fontWeight:700,fontSize:"14px",color:"var(--t1)"}}>{c.href?<a href={c.href} style={{color:"var(--a)",textDecoration:"none"}}>{c.value}</a>:c.value}</p>
                  {c.badge&&<span className="mono" style={{fontSize:"9px",fontWeight:700,padding:"1px 6px",borderRadius:"4px",background:"var(--asoft)",color:"var(--a)",border:"1px solid rgba(194,113,79,.2)"}}>{c.badge}</span>}
                </div>
                <p style={{fontSize:"12px",color:"var(--t4)",lineHeight:1.65}}>{c.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{background:"var(--sur)"}}>
        <div className="W" style={{maxWidth:"660px"}}>
          <div className="rv" style={{textAlign:"center",marginBottom:"clamp(32px,5vw,48px)"}}>
            <h2 className="d-md" style={{fontStyle:"italic"}}>Send Us a <span className="ta">Message</span></h2>
            <p style={{color:"var(--t3)",marginTop:"10px"}}>Kindly fill out the form and our team will get back to you shortly.</p>
          </div>
          <div className="card rv" style={{borderRadius:"22px",overflow:"hidden",boxShadow:"var(--s4)"}}>
            {submitted?(
              <div style={{textAlign:"center",padding:"60px 40px"}}>
                <div style={{width:"64px",height:"64px",borderRadius:"16px",background:"var(--a)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px",boxShadow:"0 8px 30px var(--aglow)"}}><CheckCircle size={28} color="white"/></div>
                <h3 style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"1.8rem",color:"var(--t1)",marginBottom:"8px"}}>Message Sent!</h3>
                <p style={{color:"var(--t3)",fontSize:"15px"}}>Thank you for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ):(
              <form onSubmit={submit} style={{padding:"clamp(24px,4vw,40px)"}}>
                <div style={{marginBottom:"22px"}}>
                  <p style={{fontSize:"12px",fontWeight:700,color:"var(--t3)",marginBottom:"10px",textTransform:"uppercase",letterSpacing:".07em"}}>I'm reaching out for:</p>
                  <div style={{display:"flex",gap:"8px",padding:"5px",borderRadius:"12px",background:"var(--sur3)",width:"fit-content"}}>
                    {[{id:"general",l:"🔍 General Enquiry"},{id:"sales",l:"💼 Sales Enquiry"}].map(t=>(
                      <button key={t.id} type="button" onClick={()=>setType(t.id)} style={{padding:"8px 18px",borderRadius:"9px",fontSize:"13px",fontWeight:700,fontFamily:"'Outfit',sans-serif",border:"none",cursor:"pointer",background:type===t.id?"var(--sur)":"transparent",color:type===t.id?"var(--t1)":"var(--t4)",boxShadow:type===t.id?"var(--s1)":"none",transition:"all .18s"}}>{t.l}</button>
                    ))}
                  </div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px",marginBottom:"14px"}}>
                  <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"8px"}}>Your Name <span style={{color:"var(--a)"}}>*</span></label><input required type="text" placeholder="John Doe" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="inp"/></div>
                  <div><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"8px"}}>Email <span style={{color:"var(--a)"}}>*</span></label><input required type="email" placeholder="john@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="inp"/></div>
                </div>
                <div style={{marginBottom:"14px"}}><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"8px"}}>Subject</label><input type="text" placeholder="How can we help?" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} className="inp"/></div>
                <div style={{marginBottom:"22px"}}><label style={{display:"block",fontSize:"11px",fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:"var(--t3)",marginBottom:"8px"}}>Your Message <span style={{color:"var(--a)"}}>*</span></label><textarea required rows={5} placeholder="Tell us more about your inquiry…" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="inp" style={{resize:"none"}}/></div>
                <button type="submit" disabled={loading} className="btn btn-dark" style={{width:"100%",justifyContent:"center",padding:"14px",borderRadius:"12px",fontSize:"15px",opacity:loading?.8:1}}>
                  {loading?<><span style={{width:"16px",height:"16px",border:"2px solid rgba(255,255,255,.2)",borderTopColor:"var(--bg)",borderRadius:"50%",display:"inline-block",animation:"spin .8s linear infinite"}}/> Sending…</>:<><Send size={15}/> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
