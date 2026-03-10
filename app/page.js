"use client";
import{useState,useEffect,useRef}from"react";
import Link from"next/link";
import{ArrowRight,Shield,Globe,Brain,Users,Building2,Landmark,BarChart3,Zap,Star,ChevronDown,TrendingUp,Lock,Layers,Award,Check}from"lucide-react";
import{useReveal}from"@/lib/reveal";

const PARTNERS=["andra","aws","bihar","google","msme","nasscom","norway","nvidia"];
const MATRIX_TAGS=["Q-SCORE™","Live Q-SCORE™","Smart Hiring","Quick Rewards","Skill Pathways","Opportunity","Upskilling","Social Branding","Live Matchmaking","Global Benchmark"];
const Q_DIMS=["Intelligence","Emotion","Adaptability","Creativity","Leadership","Analysis","Focus","Decision","Aptitude","Confidence"];
const WHY=[
  {icon:<Zap size={18}/>,t:"Unified QR",s:"Your identity"},
  {icon:<Brain size={18}/>,t:"Personalized AI",s:"Smart guidance"},
  {icon:<BarChart3 size={18}/>,t:"Q-SCORE™",s:"Readiness metric"},
  {icon:<Shield size={18}/>,t:"Verified Credentials",s:"Tamper-proof"},
  {icon:<Globe size={18}/>,t:"Global Opportunity",s:"Everywhere"},
];
const TABS=[
  {id:"ind",label:"Individuals",icon:<Users size={14}/>,tag:"For Individuals",title:"YOUR GROWTH",steps:[
    {t:"Instant Self-Discovery",d:"See your personalised readiness in seconds."},
    {t:"Verified Matchmaking",d:"Connect with opportunities that match your potential."},
    {t:"Personalised AI Agents",d:"Your AI buddy helps you upskill and boost your Profile."},
    {t:"Infinite Pathways",d:"Unlock tailored opportunities fueling growth."},
  ]},
  {id:"ent",label:"Enterprises",icon:<Building2 size={14}/>,tag:"For Enterprises",title:"UNLOCK CAPABILITIES",steps:[
    {t:"Instant Evaluation",d:"Holistic view of internal skill sets and culture."},
    {t:"Smart Hiring",d:"Autonomous hiring of relevant, verified profiles."},
    {t:"Social Branding",d:"Uplift perception with purposeful teams."},
    {t:"Maximize Growth",d:"Unlock infinite growth with AI-powered profiles."},
  ]},
  {id:"ins",label:"Institutions",icon:<Brain size={14}/>,tag:"For Institutions",title:"EMPOWER STUDENTS",steps:[
    {t:"Industry Preparedness",d:"Curricula aligned with real-world demands."},
    {t:"Personalized Development",d:"AI tailored pathways for relevant journeys."},
    {t:"Ranking Elevation",d:"Boost reputation through superior placements."},
    {t:"Faculty Enhancement",d:"Boost educator performance."},
  ]},
  {id:"cit",label:"Smart Cities",icon:<Landmark size={14}/>,tag:"For Smart Cities",title:"INTELLIGENT GOVERNANCE",steps:[
    {t:"Human Readiness Score",d:"Assessment of citizen capabilities."},
    {t:"Population Assessment",d:"Categorize urban demographics."},
    {t:"Targeted Investments",d:"Deploy need-based strategic industries."},
    {t:"Progress Monitoring",d:"Track advancements across city scales."},
  ]},
];
const TECH=[
  {icon:<Zap size={22}/>,t:"Unified QR",d:"One identity across all platforms"},
  {icon:<BarChart3 size={22}/>,t:"Q-SCORE™",d:"Real-time skill quantification"},
  {icon:<Brain size={22}/>,t:"Personalized AI",d:"Personalized growth assistants"},
  {icon:<Shield size={22}/>,t:"Blockchain",d:"Tamper-proof credential verification"},
  {icon:<Star size={22}/>,t:"Quantum Intel",d:"Next-gen adaptive computing power"},
  {icon:<Globe size={22}/>,t:"Human Intel",d:"Authentic human identity validation"},
];
const FAQS=[
  {q:"What exactly is GrowQR?",a:"GrowQR is the world's first AI-powered Skill Identity & Readiness platform. One lifetime QR Key links you forever to your dynamic Q-Score — a living, verifiable composite of 25+ readiness attributes (IQ, EQ, AQ, SQ, and more)."},
  {q:"How is GrowQR different from Resumes or any other profile?",a:"Unlike static profiles or generic Resumes, your single GrowQR is a permanent, evolving digital identity. It powers real-time Q-Score updates, personalized AI coaching, crypto rewards for upskilling, and trusted matchmaking across individuals, organizations, institutions, and governments."},
  {q:"How do I get my unique GrowQR right now?",a:"The platform is in active development. Join the waitlist at growqr.ai — the earliest members will claim their lifetime QR first when we open private beta in Q1–Q2 2026."},
];
const FAQ_CATS=["Overview","Q-Score","Ecosystem","Audience"];

function QRSvg(){
  return(
    <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
      <rect x="10" y="10" width="56" height="56" rx="7" fill="var(--t1)"/>
      <rect x="20" y="20" width="36" height="36" rx="4" fill="var(--bg)"/>
      <rect x="29" y="29" width="18" height="18" rx="2.5" fill="var(--a)"/>
      <rect x="94" y="10" width="56" height="56" rx="7" fill="var(--t1)"/>
      <rect x="104" y="20" width="36" height="36" rx="4" fill="var(--bg)"/>
      <rect x="113" y="29" width="18" height="18" rx="2.5" fill="var(--a)"/>
      <rect x="10" y="94" width="56" height="56" rx="7" fill="var(--t1)"/>
      <rect x="20" y="104" width="36" height="36" rx="4" fill="var(--bg)"/>
      <rect x="29" y="113" width="18" height="18" rx="2.5" fill="var(--a)"/>
      {[[94,94],[106,94],[118,94],[130,94],[142,94],[94,106],[118,106],[130,106],[94,118],[106,118],[118,118],[142,118],[94,130],[118,130],[142,130],[106,142],[118,142],[130,142]].map(([x,y],i)=>(
        <rect key={i} x={x} y={y} width="10" height="10" rx="1.5" fill="var(--t1)" opacity={(i%3===0)?".9":".5"}/>
      ))}
    </svg>
  );
}

export default function Home(){
  useReveal();
  const[tab,setTab]=useState(0);
  const[faq,setFaq]=useState(null);
  const[faqCat,setFaqCat]=useState(0);
  const[count,setCount]=useState(0);
  const[highlightIdx,setHighlightIdx]=useState(0);
  // animate count-up for Q-score
  useEffect(()=>{
    let n=0;const id=setInterval(()=>{n+=2;setCount(n);if(n>=85)clearInterval(id);},20);
    return()=>clearInterval(id);
  },[]);
  // cycle highlight on matrix tags
  useEffect(()=>{
    const id=setInterval(()=>setHighlightIdx(p=>(p+1)%MATRIX_TAGS.length),1800);
    return()=>clearInterval(id);
  },[]);

  return(
    <div style={{paddingTop:"64px"}}>

{/* ════════════ HERO ════════════ */}
<section style={{minHeight:"100vh",display:"flex",alignItems:"center",position:"relative",overflow:"hidden",background:"var(--bg)",paddingBlock:"72px 60px"}}>
  {/* Orbs */}
  <div style={{position:"absolute",width:"800px",height:"800px",borderRadius:"50%",top:"-300px",right:"-200px",background:"radial-gradient(circle,rgba(194,113,79,.07) 0%,transparent 70%)",pointerEvents:"none"}}/>
  <div style={{position:"absolute",width:"600px",height:"600px",borderRadius:"50%",bottom:"-200px",left:"-100px",background:"radial-gradient(circle,rgba(194,113,79,.04) 0%,transparent 70%)",pointerEvents:"none"}}/>
  {/* Subtle dots grid */}
  <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(var(--b) 1.5px,transparent 1.5px)",backgroundSize:"32px 32px",pointerEvents:"none",opacity:.7}}/>

  <div className="W" style={{width:"100%",position:"relative"}}>
    <div style={{display:"grid",gridTemplateColumns:"1.1fr .9fr",gap:"clamp(40px,5vw,80px)",alignItems:"center"}} className="hero-g">
      {/* Left */}
      <div>
        <div className="eyebrow afu" style={{marginBottom:"24px",animationDelay:".05s"}}>The Future of Readiness</div>
        <h1 className="d-xl afu" style={{animationDelay:".12s",marginBottom:"24px",fontStyle:"italic"}}>
          One QR.<br/><span className="ta">Infinite</span><br/>Possibilities.
        </h1>
        <p className="afu" style={{fontSize:"clamp(1rem,1.4vw,1.15rem)",color:"var(--t3)",lineHeight:1.8,maxWidth:"460px",marginBottom:"36px",animationDelay:".2s"}}>
          The world's first AI-powered Skill Identity platform. Your verified, portable skill identity — recognised everywhere.
        </p>
        <div className="afu" style={{display:"flex",flexWrap:"wrap",gap:"12px",marginBottom:"52px",animationDelay:".27s"}}>
          <Link href="/waitlist" className="btn btn-dark btn-lg">Get Early Access <ArrowRight size={16}/></Link>
          <Link href="/vision" className="btn btn-ghost btn-lg">Our Vision</Link>
        </div>
        {/* Stats */}
        <div className="afu" style={{display:"flex",flexWrap:"wrap",gap:"clamp(20px,3vw,40px)",paddingTop:"28px",borderTop:"1px solid var(--b)",animationDelay:".34s"}}>
          {[{n:"25+",l:"Skill Dimensions"},{n:"5+",l:"Countries"},{n:"100k+",l:"Users Pipeline"},{n:"10+",l:"Enterprises"}].map(s=>(
            <div key={s.l}>
              <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"2rem",color:"var(--a)",lineHeight:1}}>{s.n}</div>
              <div style={{fontSize:"12px",color:"var(--t4)",marginTop:"4px",fontWeight:600}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Right: animated skill card */}
      <div className="asi" style={{animationDelay:".2s",position:"relative"}}>
        <div className="card afloatR" style={{padding:"28px 28px 22px",borderRadius:"24px",boxShadow:"var(--s5)",maxWidth:"400px",marginInline:"auto",position:"relative"}}>
          {/* Shimmer top border */}
          <div style={{position:"absolute",top:0,left:"10%",right:"10%",height:"1px",background:`linear-gradient(90deg,transparent,var(--a),transparent)`}}/>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"24px"}}>
            <div>
              <div className="mono" style={{fontSize:"10px",color:"var(--t4)",letterSpacing:".1em",textTransform:"uppercase",marginBottom:"4px"}}>Skill Identity</div>
              <div style={{fontFamily:"'Instrument Serif',serif",fontSize:"22px",color:"var(--t1)",fontStyle:"italic"}}>Alex Johnson</div>
            </div>
            <div style={{background:"var(--panel)",borderRadius:"14px",padding:"10px 16px",textAlign:"center",boxShadow:"var(--s3)",minWidth:"80px"}}>
              <div className="mono" style={{fontSize:"9px",color:"var(--a)",letterSpacing:".08em",textTransform:"uppercase"}}>Q-Score™</div>
              <div style={{fontFamily:"'Instrument Serif',serif",fontSize:"2.6rem",color:"var(--panel-t)",lineHeight:1,fontStyle:"italic"}}>{count}</div>
              <div style={{fontSize:"10px",color:"var(--panel-t2)",marginTop:"2px"}}>/100</div>
            </div>
          </div>
          <div style={{background:"var(--bg3)",borderRadius:"16px",padding:"20px",marginBottom:"20px",display:"flex",justifyContent:"center",border:"1px solid var(--b)"}}>
            <QRSvg/>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:"7px"}}>
            {["React","ML/AI","Leadership","Design","Strategy"].map((sk,i)=>(
              <span key={sk} style={{padding:"5px 14px",borderRadius:"99px",fontSize:"12px",fontWeight:700,background:i===0?"var(--t1)":"var(--sur2)",color:i===0?"var(--bg)":"var(--t3)",border:`1px solid ${i===0?"transparent":"var(--bm)"}`}}>{sk}</span>
            ))}
          </div>
        </div>
        {/* floating badges */}
        <div className="afloat" style={{position:"absolute",top:"5%",left:"-60px",background:"var(--sur)",border:"1px solid var(--bm)",borderRadius:"14px",padding:"12px 16px",display:"flex",alignItems:"center",gap:"12px",boxShadow:"var(--s3)",animationDelay:"1s"}} data-hide-sm>
          <div style={{width:"34px",height:"34px",borderRadius:"9px",background:"var(--asoft)",display:"flex",alignItems:"center",justifyContent:"center"}}><Shield size={16} style={{color:"var(--a)"}}/></div>
          <div><div style={{fontSize:"12px",fontWeight:700,color:"var(--t1)"}}>Verified</div><div style={{fontSize:"10px",color:"var(--t4)"}}>Blockchain secured</div></div>
        </div>
        <div className="afloat" style={{position:"absolute",bottom:"10%",right:"-52px",background:"var(--sur)",border:"1px solid var(--bm)",borderRadius:"14px",padding:"12px 16px",display:"flex",alignItems:"center",gap:"12px",boxShadow:"var(--s3)",animationDelay:"2.5s"}} data-hide-sm>
          <div style={{width:"34px",height:"34px",borderRadius:"9px",background:"var(--asoft)",display:"flex",alignItems:"center",justifyContent:"center"}}><TrendingUp size={16} style={{color:"var(--a)"}}/></div>
          <div><div style={{fontSize:"12px",fontWeight:700,color:"var(--t1)"}}>+12 pts</div><div style={{fontSize:"10px",color:"var(--t4)"}}>This week</div></div>
        </div>
      </div>
    </div>
    <div style={{textAlign:"center",marginTop:"56px",color:"var(--t4)",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px"}}>
      <span style={{fontSize:"11px",fontFamily:"'IBM Plex Mono',monospace",letterSpacing:".14em",textTransform:"uppercase"}}>Scroll to explore</span>
      <ChevronDown size={16} style={{animation:"float 2s ease-in-out infinite"}}/>
    </div>
  </div>
</section>

{/* ════════════ GROWTH MATRIX ════════════ */}
<section className="section" style={{background:"var(--bg2)"}}>
  <div className="W">
    <div className="rv" style={{textAlign:"center",marginBottom:"clamp(40px,6vw,64px)"}}>
      <div className="eyebrow" style={{justifyContent:"center",marginBottom:"16px"}}>Growth Matrix</div>
      <h2 className="d-lg">Powerful Values Unlocked<br/>with <span className="ta" style={{fontStyle:"italic"}}>One QR</span></h2>
      <p style={{color:"var(--t3)",marginTop:"14px",maxWidth:"480px",marginInline:"auto",fontSize:"1.05rem",lineHeight:1.75}}>An AI-driven proof-of-skill platform for individuals, enterprises, institutions, and smart cities.</p>
    </div>
    <div className="rv d1" style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"10px"}}>
      {MATRIX_TAGS.map((tag,i)=>(
        <div key={tag} className={`mtag${highlightIdx===i?" hi":""}`} style={{transitionDelay:`${i*.03}s`}}>{tag}</div>
      ))}
    </div>
  </div>
</section>

{/* ════════════ WHY GROWQR ════════════ */}
<section className="section" style={{background:"var(--sur)"}}>
  <div className="W">
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"clamp(40px,6vw,80px)",alignItems:"center",marginBottom:"clamp(48px,7vw,80px)"}} className="hero-g">
      <div className="rv-l">
        <div className="eyebrow" style={{marginBottom:"18px"}}>Why GrowQR</div>
        <h2 className="d-lg" style={{marginBottom:"16px"}}>To Bring A Change,<br/>We Built <span className="ta" style={{fontStyle:"italic"}}>GrowQR</span></h2>
        <p style={{color:"var(--t3)",fontSize:"1.05rem",lineHeight:1.8}}>An AI-driven proof-of-skill platform for individuals, enterprises, institutions, and smart cities. All powered by a unique QR.</p>
      </div>
      <div className="rv-r">
        <div style={{background:"var(--panel)",borderRadius:"24px",padding:"40px",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 70% 60% at 50% 110%,rgba(194,113,79,.15) 0%,transparent 70%)",pointerEvents:"none"}}/>
          <div style={{position:"relative",textAlign:"center"}}>
            <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"clamp(2.5rem,6vw,3.8rem)",color:"var(--panel-t)",marginBottom:"8px"}}>GrowQR</div>
            <div className="mono" style={{fontSize:"10px",letterSpacing:".18em",color:"rgba(255,255,255,.3)",textTransform:"uppercase",marginBottom:"28px"}}>Agentic AI</div>
            <div style={{display:"flex",justifyContent:"center",gap:"10px",flexWrap:"wrap",marginBottom:"24px"}}>
              {["IQ","EQ","AQ","SQ","CQ"].map(q=>(
                <div key={q} style={{padding:"8px 16px",borderRadius:"10px",background:"rgba(194,113,79,.12)",border:"1px solid rgba(194,113,79,.25)",fontFamily:"'IBM Plex Mono',monospace",fontSize:"14px",fontWeight:700,color:"var(--a2)"}}>{q}</div>
              ))}
            </div>
            <div style={{background:"rgba(194,113,79,.08)",border:"1px solid rgba(194,113,79,.15)",borderRadius:"16px",padding:"16px 24px",display:"inline-block"}}>
              <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"3rem",color:"var(--a)",lineHeight:1}}>85</div>
              <div className="mono" style={{fontSize:"10px",color:"rgba(255,255,255,.3)",letterSpacing:".1em",textTransform:"uppercase",marginTop:"4px"}}>Q-Score™ / 100</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:"14px"}}>
      {WHY.map((w,i)=>(
        <div key={w.t} className={`card card-glow rv d${i+1}`} style={{padding:"24px",textAlign:"center"}}>
          <div style={{width:"46px",height:"46px",borderRadius:"13px",background:"var(--asoft)",border:"1px solid rgba(194,113,79,.15)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--a)",margin:"0 auto 14px"}}>{w.icon}</div>
          <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:"14px",color:"var(--t1)",marginBottom:"4px"}}>{w.t}</div>
          <div style={{fontSize:"12px",color:"var(--t4)"}}>{w.s}</div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ════════════ PARTNERS ════════════ */}
<section className="section-sm" style={{background:"var(--bg3)",borderBlock:"1px solid var(--b)"}}>
  <div style={{textAlign:"center",marginBottom:"20px"}}>
    <span className="mono" style={{fontSize:"10px",fontWeight:500,letterSpacing:".14em",textTransform:"uppercase",color:"var(--t4)"}}>Our Partners</span>
  </div>
  <div className="mq-outer">
    <div className="mq-inner">
      {[...PARTNERS,...PARTNERS,...PARTNERS].map((p,i)=>(
        <div key={`${p}${i}`} style={{padding:"0 clamp(20px,4vw,52px)",flexShrink:0,display:"flex",alignItems:"center"}}>
          <img src={`https://www.growqr.ai/partner-logos/${p}.png`} alt={p}
            style={{height:"26px",width:"auto",maxWidth:"110px",objectFit:"contain",opacity:.4,filter:"grayscale(100%)",transition:"all .3s"}}
            onMouseEnter={e=>{e.currentTarget.style.opacity=".85";e.currentTarget.style.filter="grayscale(0%)";}}
            onMouseLeave={e=>{e.currentTarget.style.opacity=".4";e.currentTarget.style.filter="grayscale(100%)";}}
          />
        </div>
      ))}
    </div>
  </div>
</section>

{/* ════════════ Q-SCORE DIMENSIONS ════════════ */}
<section className="section" style={{background:"var(--bg)",position:"relative",overflow:"hidden"}}>
  {/* Dark navy bg in dark mode is handled by --bg variable */}
  <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(var(--bm) 1px,transparent 1px)",backgroundSize:"40px 40px",opacity:.5,pointerEvents:"none"}}/>
  <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 60% 50% at 50% 50%,var(--asoft) 0%,transparent 75%)",pointerEvents:"none"}}/>
  <div className="W" style={{position:"relative"}}>
    <div className="rv" style={{textAlign:"center",marginBottom:"clamp(40px,6vw,64px)"}}>
      <div className="eyebrow" style={{justifyContent:"center",marginBottom:"16px"}}>Intelligence Layer</div>
      <h2 className="d-lg">The Dimensions of <span className="ta" style={{fontStyle:"italic"}}>Q-SCORE™</span></h2>
      <p style={{color:"var(--t3)",fontSize:"1.05rem",marginTop:"12px"}}>25+ signals measuring every dimension of human readiness</p>
    </div>
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"40px"}}>
      {/* Animated score ring */}
      <div className="rv-s" style={{position:"relative",width:"160px",height:"160px"}}>
        <svg viewBox="0 0 160 160" width="160" height="160" style={{transform:"rotate(-90deg)"}}>
          <circle cx="80" cy="80" r="68" fill="none" stroke="var(--sur3)" strokeWidth="10"/>
          <circle cx="80" cy="80" r="68" fill="none" stroke="var(--a)" strokeWidth="10"
            strokeDasharray={`${2*Math.PI*68*0.85} ${2*Math.PI*68}`}
            strokeLinecap="round"
            style={{transition:"stroke-dasharray 1.5s ease",filter:"drop-shadow(0 0 8px var(--aglow))"}}/>
        </svg>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
          <div className="mono" style={{fontSize:"9px",color:"var(--a)",letterSpacing:".1em",textTransform:"uppercase"}}>Q-Score™</div>
          <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"2.8rem",color:"var(--t1)",lineHeight:1}}>85</div>
          <div style={{fontSize:"11px",color:"var(--t4)"}}>/100</div>
        </div>
      </div>
      {/* Dimensions grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:"10px",width:"100%",maxWidth:"860px"}}>
        {Q_DIMS.map((d,i)=>(
          <div key={d} className={`rv d${(i%6)+1}`} style={{
            padding:"13px 18px",borderRadius:"11px",textAlign:"center",
            background:"var(--sur)",border:"1px solid var(--bm)",
            color:"var(--t3)",fontSize:"14px",fontWeight:600,
            cursor:"default",transition:"all .22s ease",
          }}
          onMouseEnter={e=>{e.currentTarget.style.background="var(--a)";e.currentTarget.style.borderColor="var(--a)";e.currentTarget.style.color="#fff";e.currentTarget.style.transform="scale(1.04)";}}
          onMouseLeave={e=>{e.currentTarget.style.background="var(--sur)";e.currentTarget.style.borderColor="var(--bm)";e.currentTarget.style.color="var(--t3)";e.currentTarget.style.transform="scale(1)";}}
          >{d}</div>
        ))}
      </div>
    </div>
  </div>
</section>

{/* ════════════ GROW TOGETHER / SOLUTIONS ════════════ */}
<section className="section" style={{background:"var(--bg2)"}}>
  <div className="W">
    <div className="rv" style={{textAlign:"center",marginBottom:"clamp(36px,5vw,56px)"}}>
      <div className="eyebrow" style={{justifyContent:"center",marginBottom:"16px"}}>Grow Together</div>
      <h2 className="d-lg">Your Skill Growth <span className="ta" style={{fontStyle:"italic"}}>Fuels the Network</span></h2>
      <p style={{color:"var(--t3)",marginTop:"12px",fontSize:"1.05rem"}}>One platform powering every segment of the talent ecosystem.</p>
    </div>
    {/* Tab strip */}
    <div className="rv d1" style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"8px",marginBottom:"28px"}}>
      {TABS.map((t,i)=>(
        <button key={t.id} onClick={()=>setTab(i)} style={{
          display:"flex",alignItems:"center",gap:"7px",padding:"10px 20px",borderRadius:"10px",
          fontSize:"13.5px",fontWeight:700,fontFamily:"'Outfit',sans-serif",
          border:"1.5px solid",cursor:"pointer",transition:"all .18s",
          borderColor:tab===i?"var(--a)":"var(--bm)",
          background:tab===i?"var(--a)":"transparent",
          color:tab===i?"#fff":"var(--t3)",
          boxShadow:tab===i?"0 4px 18px var(--aglow)":"none",
        }}>{t.icon}{t.label}</button>
      ))}
    </div>
    {/* Panel */}
    <div key={tab} className="card afi" style={{borderRadius:"22px",overflow:"hidden",boxShadow:"var(--s4)"}}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr"}} className="sol-g">
        <div style={{padding:"clamp(28px,4vw,52px)"}}>
          <div className="mono" style={{fontSize:"10px",fontWeight:600,letterSpacing:".12em",color:"var(--a)",textTransform:"uppercase",marginBottom:"10px"}}>{TABS[tab].tag}</div>
          <h3 className="d-md" style={{marginBottom:"30px"}}>{TABS[tab].title}</h3>
          <div style={{display:"flex",flexDirection:"column",gap:"20px"}}>
            {TABS[tab].steps.map((s,i)=>(
              <div key={s.t} style={{display:"flex",alignItems:"flex-start",gap:"14px"}}>
                <div className="num">{i+1}</div>
                <div>
                  <div style={{fontWeight:700,fontSize:"15px",color:"var(--t1)",marginBottom:"3px"}}>{s.t}</div>
                  <div style={{fontSize:"13.5px",color:"var(--t3)",lineHeight:1.65}}>{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{background:"var(--sur2)",borderLeft:"1px solid var(--b)",display:"flex",alignItems:"center",justifyContent:"center",padding:"clamp(28px,4vw,52px)"}}>
          <div style={{textAlign:"center"}}>
            <div style={{width:"90px",height:"90px",borderRadius:"22px",background:"var(--panel)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 18px",boxShadow:"var(--s4)"}}>
              <div style={{color:"var(--panel-t)",transform:"scale(1.8)"}}>{TABS[tab].icon}</div>
            </div>
            <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontSize:"1.5rem",color:"var(--t1)",marginBottom:"6px"}}>{TABS[tab].label}</div>
            <div style={{fontSize:"13px",color:"var(--t4)"}}>Powered by GrowQR Agentic AI</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* ════════════ TECH STACK ════════════ */}
<section className="section" style={{background:"var(--sur)"}}>
  <div className="W">
    <div className="rv" style={{textAlign:"center",marginBottom:"clamp(40px,6vw,64px)"}}>
      <div className="eyebrow" style={{justifyContent:"center",marginBottom:"16px"}}>The Tech Stack</div>
      <h2 className="d-lg">Powered by <span className="ta" style={{fontStyle:"italic"}}>Adaptive Intelligence</span></h2>
      <p style={{color:"var(--t3)",fontSize:"1.05rem",marginTop:"12px"}}>Built for scale, designed for every human.</p>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:"16px"}}>
      {TECH.map((t,i)=>(
        <div key={t.t} className={`card card-glow rv d${i+1}`} style={{padding:"26px",display:"flex",alignItems:"center",gap:"18px"}}>
          <div style={{width:"50px",height:"50px",borderRadius:"14px",background:"var(--asoft)",border:"1px solid rgba(194,113,79,.15)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--a)",flexShrink:0}}>{t.icon}</div>
          <div>
            <div style={{fontFamily:"'Instrument Serif',serif",fontStyle:"italic",fontWeight:400,fontSize:"18px",color:"var(--t1)",marginBottom:"4px"}}>{t.t}</div>
            <div style={{fontSize:"13.5px",color:"var(--t3)",lineHeight:1.6}}>{t.d}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ════════════ FAQ ════════════ */}
<section className="section" style={{background:"var(--bg)"}}>
  <div className="W" style={{maxWidth:"800px"}}>
    <div className="rv" style={{textAlign:"center",marginBottom:"clamp(36px,5vw,56px)"}}>
      <div className="eyebrow" style={{justifyContent:"center",marginBottom:"16px"}}>FAQ</div>
      <h2 className="d-lg">Common Questions about <span className="ta" style={{fontStyle:"italic"}}>GrowQR</span></h2>
    </div>
    {/* Category tabs */}
    <div className="rv d1" style={{display:"flex",justifyContent:"center",gap:"8px",marginBottom:"24px",flexWrap:"wrap"}}>
      {FAQ_CATS.map((c,i)=>(
        <button key={c} onClick={()=>setFaqCat(i)} style={{
          padding:"7px 18px",borderRadius:"99px",fontSize:"13px",fontWeight:700,
          fontFamily:"'Outfit',sans-serif",border:"1.5px solid",cursor:"pointer",transition:"all .18s",
          borderColor:faqCat===i?"var(--a)":"var(--bm)",
          background:faqCat===i?"var(--a)":"transparent",
          color:faqCat===i?"#fff":"var(--t3)",
        }}>{c}</button>
      ))}
    </div>
    <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
      {FAQS.map((f,i)=>(
        <div key={i} className={`card rv d${i+1}`} style={{overflow:"hidden",cursor:"pointer"}} onClick={()=>setFaq(faq===i?null:i)}>
          <div style={{display:"flex",alignItems:"flex-start",gap:"16px",padding:"22px 26px"}}>
            <div className="num" style={{marginTop:"1px"}}>{i+1}</div>
            <div style={{flex:1}}>
              <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:"16px",color:"var(--t1)",marginBottom:faq===i?"12px":0}}>{f.q}</div>
              <div style={{maxHeight:faq===i?"180px":"0",overflow:"hidden",transition:"max-height .4s cubic-bezier(.16,1,.3,1)"}}>
                <p style={{fontSize:"14.5px",color:"var(--t3)",lineHeight:1.75}}>{f.a}</p>
              </div>
            </div>
            <ChevronDown size={17} style={{color:"var(--t4)",flexShrink:0,marginTop:"2px",transform:faq===i?"rotate(180deg)":"rotate(0)",transition:"transform .3s ease"}}/>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

<style>{`
  @media(max-width:768px){
    .hero-g{grid-template-columns:1fr!important;}
    .hero-g>div:last-child{display:none!important;}
    .sol-g{grid-template-columns:1fr!important;}
    .sol-g>div:last-child{display:none!important;}
    [data-hide-sm]{display:none!important;}
  }
`}</style>
    </div>
  );
}
