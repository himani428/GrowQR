"use client";
import{Lightbulb,Brain,Globe,Target,Users,Shield,Zap}from"lucide-react";
import{useReveal}from"@/lib/reveal";
const S=[{n:"25+",l:"Skill Dimensions",s:"Comprehensive assessment"},{n:"5+",l:"Countries",s:"Global credential network"},{n:"100k+",l:"Users Pipeline",s:"Active talent network"},{n:"10+",l:"Enterprises",s:"Instant updates"}];
const T=[
  {tag:"Founders",title:"Visionary Leadership",icon:<Lightbulb size={22}/>,desc:"Industry veterans from Fortune 500 enterprises and leading EdTech platforms, united by a vision to democratize talent verification."},
  {tag:"Technology Team",title:"AI & Engineering",icon:<Brain size={22}/>,desc:"PhDs and engineers from top tech enterprises building the next generation of skill intelligence systems."},
  {tag:"Partners",title:"Global Operations",icon:<Globe size={22}/>,desc:"Connecting institutions, enterprises, and governments across 5+ countries to build a unified talent ecosystem."},
];
const V=[
  {t:"Transparency",d:"Every Q-Score is explainable, auditable, and built on verifiable data — no black boxes.",icon:<Target size={18}/>,dk:true},
  {t:"Inclusivity",d:"Talent exists everywhere. We build for every geography, every background, every aspiration.",icon:<Users size={18}/>,dk:false},
  {t:"Innovation",d:"We combine Agentic AI, blockchain, and quantum intelligence to stay ahead of the curve.",icon:<Zap size={18}/>,dk:false},
  {t:"Impact",d:"We measure success by the number of lives transformed and opportunities unlocked.",icon:<Shield size={18}/>,dk:true},
];
export default function AboutPage(){
  useReveal();
  return(
    <div style={{paddingTop:"64px"}}>
      <section className="section" style={{background:"var(--bg)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(var(--b) 1.5px,transparent 1.5px)",backgroundSize:"32px 32px",opacity:.7,pointerEvents:"none"}}/>
        <div className="W" style={{position:"relative",textAlign:"center"}}>
          <div className="eyebrow afu" style={{justifyContent:"center",marginBottom:"18px"}}>About GrowQR</div>
          <h1 className="d-xl afu" style={{animationDelay:".08s",marginBottom:"22px",fontStyle:"italic"}}>Making Talent<br/><span className="ta">Visible & Verified</span></h1>
          <p className="afu" style={{fontSize:"clamp(1rem,1.4vw,1.2rem)",color:"var(--t3)",maxWidth:"580px",margin:"0 auto",lineHeight:1.8,animationDelay:".15s"}}>
            We're building the world's first unified skill identity platform — where your abilities are verified, portable, and recognized everywhere.
          </p>
        </div>
      </section>
      <section className="section-sm" style={{background:"var(--sur2)",borderBlock:"1px solid var(--b)"}}>
        <div className="W">
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:"20px"}}>
            {S.map((s,i)=>(
              <div key={s.l} className={`rv d${i+1}`} style={{textAlign:"center",padding:"20px"}}>
                <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"2.6rem",color:"var(--a)",lineHeight:1,marginBottom:"6px"}}>{s.n}</div>
                <div style={{fontWeight:700,fontSize:"14px",color:"var(--t1)",marginBottom:"3px"}}>{s.l}</div>
                <div style={{fontSize:"12px",color:"var(--t4)"}}>{s.s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{background:"var(--bg2)"}}>
        <div className="W">
          <div className="rv" style={{textAlign:"center",marginBottom:"clamp(36px,5vw,56px)"}}>
            <div className="eyebrow" style={{justifyContent:"center",marginBottom:"16px"}}>Our Team</div>
            <h2 className="d-lg" style={{fontStyle:"italic"}}>The People <span className="ta">Behind</span></h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"18px"}}>
            {T.map((m,i)=>(
              <div key={m.title} className={`card card-glow rv d${i+1}`} style={{padding:"32px"}}>
                <div style={{width:"48px",height:"48px",borderRadius:"12px",background:"var(--asoft)",border:"1px solid rgba(194,113,79,.15)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--a)",marginBottom:"20px"}}>{m.icon}</div>
                <div className="mono" style={{fontSize:"10px",fontWeight:600,letterSpacing:".12em",color:"var(--a)",textTransform:"uppercase",marginBottom:"8px"}}>{m.tag}</div>
                <h3 style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"1.4rem",color:"var(--t1)",marginBottom:"12px"}}>{m.title}</h3>
                <p style={{fontSize:"14.5px",color:"var(--t3)",lineHeight:1.75}}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{background:"var(--sur)"}}>
        <div className="W">
          <div className="rv" style={{textAlign:"center",marginBottom:"clamp(36px,5vw,56px)"}}>
            <div className="eyebrow" style={{justifyContent:"center",marginBottom:"16px"}}>What Drives Us</div>
            <h2 className="d-lg" style={{fontStyle:"italic"}}>Our Core <span className="ta">Values</span></h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"16px"}}>
            {V.map((v,i)=>(
              <div key={v.t} className={`rv d${i+1}`} style={{padding:"36px",borderRadius:"18px",background:v.dk?"var(--panel)":"var(--sur2)",border:`1px solid ${v.dk?"rgba(255,255,255,.05)":"var(--b)"}`,transition:"transform .3s ease,box-shadow .3s ease"}}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="var(--s4)";}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
                <div style={{width:"42px",height:"42px",borderRadius:"11px",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"18px",background:"var(--asoft)",border:"1px solid rgba(194,113,79,.2)",color:"var(--a)"}}>{v.icon}</div>
                <h3 style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"1.4rem",color:v.dk?"var(--panel-t)":"var(--t1)",marginBottom:"10px"}}>{v.t}</h3>
                <p style={{fontSize:"14.5px",color:v.dk?"var(--panel-t2)":"var(--t3)",lineHeight:1.75}}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
