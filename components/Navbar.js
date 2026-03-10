"use client";
import{useState,useEffect}from"react";
import Link from"next/link";
import{usePathname}from"next/navigation";
import{Menu,X,Sun,Moon,ArrowRight}from"lucide-react";
import{useTheme}from"@/lib/theme";
const LINKS=[{l:"Vision",h:"/vision"},{l:"About",h:"/about"},{l:"Contact",h:"/contact"}];
export default function Navbar(){
  const[sc,setSc]=useState(false);
  const[mob,setMob]=useState(false);
  const[mt,setMt]=useState(false);
  const{theme,toggle}=useTheme();
  const path=usePathname();
  useEffect(()=>{
    setMt(true);
    const fn=()=>setSc(window.scrollY>12);
    window.addEventListener("scroll",fn,{passive:true});
    return()=>window.removeEventListener("scroll",fn);
  },[]);
  useEffect(()=>{setMob(false);},[path]);
  useEffect(()=>{document.body.style.overflow=mob?"hidden":"";},[mob]);
  return(
    <>
      <header className="nav-shell">
        <div className={`nav-inner${sc?" scrolled":""}`}>
          {/* Logo */}
          <Link href="/" className="nav-logo">
            <div className="nav-logo-box">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="2" width="7" height="7" rx="1.5" fill="var(--bg)"/>
                <rect x="3.5" y="3.5" width="4" height="4" rx=".8" fill="var(--a)"/>
                <rect x="11" y="2" width="7" height="7" rx="1.5" fill="var(--bg)"/>
                <rect x="12.5" y="3.5" width="4" height="4" rx=".8" fill="var(--a)"/>
                <rect x="2" y="11" width="7" height="7" rx="1.5" fill="var(--bg)"/>
                <rect x="3.5" y="12.5" width="4" height="4" rx=".8" fill="var(--a)"/>
                <rect x="12" y="12" width="3" height="3" rx=".6" fill="var(--bg)"/>
                <rect x="16" y="12" width="2.5" height="2.5" rx=".5" fill="var(--bg)" opacity=".7"/>
                <rect x="12" y="16" width="2.5" height="2.5" rx=".5" fill="var(--bg)" opacity=".7"/>
                <rect x="15.5" y="15.5" width="3" height="3" rx=".6" fill="var(--bg)" opacity=".5"/>
              </svg>
            </div>
            <div style={{lineHeight:1}}>
              <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:"16px",color:"var(--t1)",letterSpacing:"-0.01em"}}>Grow<span style={{color:"var(--a)"}}>QR</span></div>
              <div className="mono" style={{fontSize:"8px",letterSpacing:".16em",color:"var(--t4)",textTransform:"uppercase",marginTop:"2px"}}>Agentic AI</div>
            </div>
          </Link>
          {/* Desktop links */}
          <nav className="nav-links hide-mob">
            {LINKS.map(l=>(
              <Link key={l.h} href={l.h} className={`nav-link${path===l.h?" active":""}`}>{l.l}</Link>
            ))}
          </nav>
          {/* Actions */}
          <div className="nav-actions">
            {mt&&(
              <button className="btn-theme" onClick={toggle} title="Toggle theme" aria-label="Toggle theme">
                {theme==="dark"?<Sun size={15}/>:<Moon size={15}/>}
              </button>
            )}
            <Link href="/waitlist" className="btn btn-dark hide-mob" style={{padding:"9px 20px",fontSize:"13px",borderRadius:"9px"}}>
              Early Access <ArrowRight size={13}/>
            </Link>
            <button
              className="btn-theme show-mob"
              onClick={()=>setMob(!mob)}
              aria-label="Menu"
            >
              {mob?<X size={17}/>:<Menu size={17}/>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      {mob&&(
        <div className="mob-drawer">
          {/* Drawer header */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px clamp(20px,4vw,40px)",borderBottom:"1px solid var(--b)"}}>
            <Link href="/" className="nav-logo" onClick={()=>setMob(false)}>
              <div className="nav-logo-box">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="2" y="2" width="7" height="7" rx="1.5" fill="var(--bg)"/>
                  <rect x="3.5" y="3.5" width="4" height="4" rx=".8" fill="var(--a)"/>
                  <rect x="11" y="2" width="7" height="7" rx="1.5" fill="var(--bg)"/>
                  <rect x="12.5" y="3.5" width="4" height="4" rx=".8" fill="var(--a)"/>
                  <rect x="2" y="11" width="7" height="7" rx="1.5" fill="var(--bg)"/>
                  <rect x="3.5" y="12.5" width="4" height="4" rx=".8" fill="var(--bg)"/>
                </svg>
              </div>
              <div style={{lineHeight:1}}>
                <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:"16px",color:"var(--t1)"}}>Grow<span style={{color:"var(--a)"}}>QR</span></div>
              </div>
            </Link>
            <button className="btn-theme" onClick={()=>setMob(false)}><X size={17}/></button>
          </div>
          {/* Links */}
          <div style={{flex:1,padding:"32px clamp(20px,4vw,40px)",display:"flex",flexDirection:"column",gap:"8px"}}>
            {LINKS.map(l=>(
              <Link key={l.h} href={l.h} onClick={()=>setMob(false)} style={{
                display:"flex",alignItems:"center",justifyContent:"space-between",
                padding:"18px 20px",borderRadius:"14px",
                fontSize:"22px",fontFamily:"'Instrument Serif',serif",
                color:path===l.h?"var(--a)":"var(--t1)",
                background:path===l.h?"var(--asoft)":"transparent",
                border:"1px solid var(--b)",
              }}>
                {l.l} <ArrowRight size={18} style={{color:"var(--t4)"}}/>
              </Link>
            ))}
          </div>
          <div style={{padding:"24px clamp(20px,4vw,40px)",borderTop:"1px solid var(--b)"}}>
            <Link href="/waitlist" onClick={()=>setMob(false)} className="btn btn-dark btn-lg" style={{width:"100%",justifyContent:"center"}}>
              Get Early Access <ArrowRight size={16}/>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
