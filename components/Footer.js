"use client";
import Link from"next/link";
import{ArrowRight,Twitter,Linkedin,Instagram,Mail,Send}from"lucide-react";
export default function Footer(){
  return(
    <footer>
      {/* CTA */}
      <div style={{background:"var(--panel)",position:"relative",overflow:"hidden",padding:"clamp(64px,9vw,112px) 0"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 55% 80% at 50% 120%,rgba(194,113,79,.18) 0%,transparent 70%)",pointerEvents:"none"}}/>
        {/* animated ring */}
        <div style={{position:"absolute",left:"50%",bottom:"-60px",transform:"translateX(-50%)",width:"600px",height:"300px",border:"1px solid rgba(194,113,79,.08)",borderRadius:"50%",pointerEvents:"none"}}/>
        <div style={{position:"absolute",left:"50%",bottom:"-100px",transform:"translateX(-50%)",width:"900px",height:"400px",border:"1px solid rgba(194,113,79,.05)",borderRadius:"50%",pointerEvents:"none"}}/>
        <div className="W" style={{position:"relative",textAlign:"center"}}>
          <div className="eyebrow" style={{justifyContent:"center",marginBottom:"20px",color:"var(--a)"}}>Your Future Starts Here</div>
          <h2 style={{fontFamily:"'Instrument Serif',serif",fontWeight:400,fontSize:"clamp(2.8rem,6vw,5rem)",color:"var(--panel-t)",lineHeight:1.06,marginBottom:"18px"}}>
            Ready to Get<br/><span style={{color:"var(--a)",fontStyle:"italic"}}>Discovered?</span>
          </h2>
          <p style={{color:"var(--panel-t2)",marginBottom:"36px",fontSize:"1.05rem"}}>Join thousands building their verified skill identity.</p>
          <Link href="/waitlist" className="btn btn-terr btn-lg" style={{boxShadow:"0 8px 32px var(--aglow)"}}>
            Join The Waitlist <ArrowRight size={16}/>
          </Link>
        </div>
      </div>
      {/* Grid */}
      <div style={{background:"var(--bg2)",borderTop:"1px solid var(--b)"}}>
        <div className="W" style={{paddingBlock:"56px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:"40px"}}>
            <div>
              <Link href="/" style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"14px",textDecoration:"none"}}>
                <div style={{width:"32px",height:"32px",borderRadius:"8px",background:"var(--t1)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="2" width="7" height="7" rx="1.5" fill="var(--bg)"/>
                    <rect x="3.5" y="3.5" width="4" height="4" rx=".8" fill="var(--a)"/>
                    <rect x="11" y="2" width="7" height="7" rx="1.5" fill="var(--bg)"/>
                    <rect x="12.5" y="3.5" width="4" height="4" rx=".8" fill="var(--a)"/>
                    <rect x="2" y="11" width="7" height="7" rx="1.5" fill="var(--bg)"/>
                    <rect x="3.5" y="12.5" width="4" height="4" rx=".8" fill="var(--a)"/>
                  </svg>
                </div>
                <div>
                  <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:"15px",color:"var(--t1)"}}>Grow<span style={{color:"var(--a)"}}>QR</span></div>
                  <div className="mono" style={{fontSize:"8px",letterSpacing:".14em",color:"var(--t4)",textTransform:"uppercase"}}>Agentic AI</div>
                </div>
              </Link>
              <p style={{fontSize:"13.5px",color:"var(--t3)",lineHeight:1.75,marginBottom:"18px"}}>Making talent visible, verified, and valuable. The future of workforce intelligence.</p>
              <a href="https://growqr.studio/" target="_blank" rel="noopener noreferrer" style={{fontSize:"13px",color:"var(--a)",fontWeight:700,display:"flex",alignItems:"center",gap:"4px",marginBottom:"18px",textDecoration:"none"}}>
                GrowQR Opportunity Studio <ArrowRight size={11}/>
              </a>
              <div style={{display:"flex",gap:"8px"}}>
                {[[<Twitter size={13}/>,""],[<Linkedin size={13}/>,""],[<Instagram size={13}/>,""],[<Mail size={13}/>,"mailto:support@growqr.ai"]].map(([ic,h],i)=>(
                  <a key={i} href={h} style={{width:"32px",height:"32px",borderRadius:"8px",border:"1px solid var(--bm)",background:"var(--sur2)",color:"var(--t3)",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .18s",textDecoration:"none"}}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--a)";e.currentTarget.style.color="var(--a)";}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bm)";e.currentTarget.style.color="var(--t3)";}}
                  >{ic}</a>
                ))}
              </div>
            </div>
            <div>
              <p className="mono" style={{fontSize:"10px",fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"var(--t4)",marginBottom:"14px"}}>Product</p>
              <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
                {["Individuals","Enterprises","Institutions","Smart Cities"].map(t=>(
                  <Link key={t} href="/" style={{fontSize:"14px",color:"var(--t3)",fontWeight:500,textDecoration:"none",transition:"color .18s"}}
                    onMouseEnter={e=>e.currentTarget.style.color="var(--t1)"}
                    onMouseLeave={e=>e.currentTarget.style.color="var(--t3)"}>{t}</Link>
                ))}
              </div>
            </div>
            <div>
              <p className="mono" style={{fontSize:"10px",fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"var(--t4)",marginBottom:"14px"}}>Company</p>
              <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
                {[["Q-SCORE™","/"],[" About Us","/about"],["Vision","/vision"],["Privacy Policy","/"],[" Contact Us","/contact"]].map(([l,h])=>(
                  <Link key={l} href={h} style={{fontSize:"14px",color:"var(--t3)",fontWeight:500,textDecoration:"none",transition:"color .18s"}}
                    onMouseEnter={e=>e.currentTarget.style.color="var(--t1)"}
                    onMouseLeave={e=>e.currentTarget.style.color="var(--t3)"}>{l}</Link>
                ))}
              </div>
            </div>
            <div>
              <p className="mono" style={{fontSize:"10px",fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"var(--t4)",marginBottom:"14px"}}>Offices</p>
              {[{city:"New Jersey, USA",hq:true,addr:"103 Carnegie Center Drive,\nPrinceton, NJ 08540"},{city:"Noida, India",addr:"Front Entry, 4th Floor, Wesource Building,\nPlot No. 8, Sector-125,\nNoida - 201301"}].map(o=>(
                <div key={o.city} style={{marginBottom:"16px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:"6px",marginBottom:"4px"}}>
                    <div style={{width:"6px",height:"6px",borderRadius:"50%",background:"var(--a)",flexShrink:0}}/>
                    <span style={{fontSize:"13px",fontWeight:700,color:"var(--t2)"}}>{o.city}</span>
                    {o.hq&&<span className="mono" style={{fontSize:"9px",fontWeight:700,padding:"1px 6px",borderRadius:"4px",background:"var(--asoft)",color:"var(--a)",border:"1px solid rgba(194,113,79,.2)"}}>HQ</span>}
                  </div>
                  <p style={{fontSize:"12px",color:"var(--t4)",lineHeight:1.7,paddingLeft:"12px",whiteSpace:"pre-line"}}>{o.addr}</p>
                </div>
              ))}
              <p className="mono" style={{fontSize:"10px",fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"var(--t4)",margin:"12px 0 10px"}}>Stay Updated</p>
              <div style={{display:"flex",gap:"8px"}}>
                <input type="email" placeholder="Your email" className="inp" style={{flex:1,fontSize:"13px",padding:"9px 12px"}}/>
                <button style={{width:"36px",height:"36px",borderRadius:"8px",background:"var(--t1)",color:"var(--bg)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"background .2s"}}
                  onMouseEnter={e=>e.currentTarget.style.background="var(--a)"}
                  onMouseLeave={e=>e.currentTarget.style.background="var(--t1)"}
                ><Send size={13}/></button>
              </div>
            </div>
          </div>
          <div style={{borderTop:"1px solid var(--b)",marginTop:"40px",paddingTop:"20px",display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:"8px"}}>
            <p style={{fontSize:"12px",color:"var(--t4)"}}>© 2025–2026 GrowQR. All rights reserved.</p>
            <p style={{fontSize:"12px",color:"var(--t5)"}}>Built for the future of work.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
