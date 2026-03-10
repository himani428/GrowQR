"use client";
import Link from"next/link";
import{ArrowRight,CheckCircle,Globe,Target,Rocket,Users}from"lucide-react";
import{useReveal}from"@/lib/reveal";
const GOALS=[
  {i:<CheckCircle size={18}/>,t:"Verify 1 million credentials by 2026"},
  {i:<Users size={18}/>,t:"Partner with 500+ institutions globally"},
  {i:<Target size={18}/>,t:"Enable 1B+ in hiring matches"},
  {i:<Globe size={18}/>,t:"Launch in 100+ countries"},
];
export default function VisionPage(){
  useReveal();
  return(
    <div style={{paddingTop:"64px"}}>
      <section className="section" style={{background:"var(--bg)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(var(--b) 1.5px,transparent 1.5px)",backgroundSize:"32px 32px",opacity:.7,pointerEvents:"none"}}/>
        <div className="W" style={{position:"relative",textAlign:"center"}}>
          <div className="eyebrow afu" style={{justifyContent:"center",marginBottom:"18px"}}>Our Vision</div>
          <h1 className="d-xl afu" style={{animationDelay:".08s",marginBottom:"22px",fontStyle:"italic"}}>A World Where<br/><span className="ta">Talent Has No Borders</span></h1>
          <p className="afu" style={{fontSize:"clamp(1rem,1.4vw,1.2rem)",color:"var(--t3)",maxWidth:"580px",margin:"0 auto 36px",lineHeight:1.8,animationDelay:".15s"}}>
            To enable a world where every skill is recognized, talent is verified and opportunity is unlocked.
          </p>
          <Link href="/waitlist" className="btn btn-dark btn-lg afu" style={{animationDelay:".22s"}}>Join The Waitlist <ArrowRight size={16}/></Link>
        </div>
      </section>
      <section className="section" style={{background:"var(--bg2)"}}>
        <div className="W hg" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"clamp(40px,6vw,80px)",alignItems:"center"}}>
          <div className="rv-l">
            <div style={{background:"var(--panel)",borderRadius:"22px",padding:"44px",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 70% 60% at 50% 110%,rgba(194,113,79,.14) 0%,transparent 70%)",pointerEvents:"none"}}/>
              <div style={{position:"relative",textAlign:"center"}}>
                <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"clamp(2.5rem,6vw,3.8rem)",color:"var(--panel-t)",marginBottom:"8px"}}>GrowQR</div>
                <div className="mono" style={{fontSize:"10px",letterSpacing:".18em",color:"var(--panel-t3)",textTransform:"uppercase",marginBottom:"26px"}}>Agentic AI Platform</div>
                <div style={{display:"flex",justifyContent:"center",gap:"10px",flexWrap:"wrap",marginBottom:"24px"}}>
                  {["IQ","EQ","AQ","SQ","CQ"].map(q=>(
                    <div key={q} style={{padding:"8px 16px",borderRadius:"10px",background:"rgba(194,113,79,.12)",border:"1px solid rgba(194,113,79,.25)",fontFamily:"'IBM Plex Mono',monospace",fontSize:"14px",fontWeight:700,color:"var(--a2)"}}>{q}</div>
                  ))}
                </div>
                <div style={{background:"rgba(194,113,79,.08)",border:"1px solid rgba(194,113,79,.15)",borderRadius:"14px",padding:"16px 24px",display:"inline-block"}}>
                  <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"3rem",color:"var(--a)",lineHeight:1}}>85</div>
                  <div className="mono" style={{fontSize:"10px",color:"rgba(255,255,255,.3)",letterSpacing:".1em",textTransform:"uppercase",marginTop:"4px"}}>Q-Score™ / 100</div>
                </div>
              </div>
            </div>
          </div>
          <div className="rv-r">
            <div className="eyebrow" style={{marginBottom:"18px"}}>What We Believe</div>
            <h2 className="d-md" style={{marginBottom:"18px",fontStyle:"italic"}}>Experience the future of <span className="ta">Verified Readiness</span></h2>
            <p style={{color:"var(--t3)",lineHeight:1.8,fontSize:"15px",marginBottom:"16px"}}>We believe talent is globally distributed but opportunity is not. GrowQR bridges this gap by creating a universal language of skills — one that employers, institutions, and governments trust.</p>
            <p style={{color:"var(--t3)",lineHeight:1.8,fontSize:"15px"}}>Through our Agentic AI platform, we're building the infrastructure for a world where your abilities speak louder than your credentials, and opportunity is truly borderless.</p>
          </div>
        </div>
      </section>
      <section className="section" style={{background:"var(--sur)"}}>
        <div className="W hg" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"clamp(40px,6vw,80px)",alignItems:"start"}}>
          <div className="rv">
            <div className="eyebrow" style={{marginBottom:"18px"}}>2026 Roadmap</div>
            <h2 className="d-md" style={{marginBottom:"16px",fontStyle:"italic"}}>Ambitious <span className="ta">Goals</span></h2>
            <p style={{color:"var(--t3)",fontSize:"15px",lineHeight:1.8}}>We're not just building a product. We're building a movement. Here's what we're committed to achieving.</p>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
            {GOALS.map((g,i)=>(
              <div key={i} className={`card card-glow rv d${i+1}`} style={{padding:"18px 22px",display:"flex",alignItems:"center",gap:"14px"}}>
                <div style={{width:"38px",height:"38px",borderRadius:"10px",background:"var(--asoft)",border:"1px solid rgba(194,113,79,.15)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--a)",flexShrink:0}}>{g.i}</div>
                <p style={{fontWeight:700,fontSize:"15px",color:"var(--t1)"}}>{g.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{background:"var(--panel)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 60% 60% at 50% 50%,rgba(194,113,79,.07) 0%,transparent 70%)",pointerEvents:"none"}}/>
        <div className="W" style={{position:"relative"}}>
          <div className="rv" style={{textAlign:"center",marginBottom:"clamp(36px,5vw,56px)"}}>
            <div className="eyebrow" style={{justifyContent:"center",marginBottom:"16px",color:"var(--a)"}}>Our Impact</div>
            <h2 className="d-lg" style={{color:"var(--panel-t)",fontStyle:"italic"}}>Building a Talent <span style={{color:"var(--a)"}}>Revolution</span></h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"16px"}}>
            {[{n:"25+",l:"Skill Dimensions",s:"Comprehensive assessment"},{n:"5+",l:"Countries",s:"Global credential network"},{n:"100k+",l:"Users Pipeline",s:"Active talent network"},{n:"10+",l:"Enterprises",s:"Instant updates"}].map((s,i)=>(
              <div key={s.l} className={`rv d${i+1}`} style={{padding:"28px 24px",borderRadius:"16px",textAlign:"center",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",transition:"all .3s",cursor:"default"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(194,113,79,.3)";e.currentTarget.style.background="rgba(194,113,79,.07)";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,.07)";e.currentTarget.style.background="rgba(255,255,255,.04)";}}>
                <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"3rem",color:"var(--a)",lineHeight:1,marginBottom:"6px"}}>{s.n}</div>
                <div style={{fontWeight:700,color:"var(--panel-t)",fontSize:"15px",marginBottom:"4px"}}>{s.l}</div>
                <div style={{fontSize:"12px",color:"var(--panel-t3)"}}>{s.s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <style>{`@media(max-width:768px){.hg{grid-template-columns:1fr!important;}}`}</style>
    </div>
  );
}
