"use client";
import{useState,useEffect,useRef}from"react";
import{MessageSquare,X,Send,ChevronRight,ArrowUp}from"lucide-react";
const FAQS=[
  {e:"❓",q:"What is GrowQR?",a:"GrowQR is the world's first AI-powered Skill Identity & Readiness platform. One lifetime QR Key links you to your dynamic Q-Score™ — a verifiable composite of 25+ readiness attributes (IQ, EQ, AQ, SQ, and more)."},
  {e:"⚡",q:"What is Q-Score™?",a:"Q-Score™ is your single verified readiness metric out of 100. It combines 25+ attributes like IQ, EQ, Adaptability, Creativity, and Leadership — evolving in real-time as you grow."},
  {e:"👥",q:"Who can use GrowQR?",a:"Everyone! Individuals chasing dreams, enterprises building teams, institutions empowering students, and smart cities driving progress. Wherever you are, GrowQR helps you grow!"},
  {e:"🚀",q:"How do I get started?",a:"Join the waitlist to be among the first. You'll claim your unique lifetime QR Key when private beta opens in Q1–Q2 2026!"},
  {e:"💬",q:"Something else?",a:""},
];
export default function Floating(){
  const[st,setSt]=useState(false);
  const[open,setOpen]=useState(false);
  const[mode,setMode]=useState("faq");
  const[msgs,setMsgs]=useState([{r:"b",t:"Hi! I'm the GrowQR Assistant 👋 Ask me anything or pick a question below."}]);
  const[inp,setInp]=useState("");
  const[typing,setTyping]=useState(false);
  const end=useRef(null);
  useEffect(()=>{const fn=()=>setSt(window.scrollY>400);window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn);},[]);
  useEffect(()=>{if(mode==="chat")end.current?.scrollIntoView({behavior:"smooth"});},[msgs,mode]);
  const scrollTop=()=>window.scrollTo({top:0,behavior:"smooth"});
  const pickFaq=(faq)=>{
    if(!faq.a){setMode("chat");return;}
    setMode("chat");
    setMsgs(p=>[...p,{r:"u",t:faq.q},{r:"b",t:faq.a}]);
  };
  const send=()=>{
    if(!inp.trim())return;
    const m=inp.trim();setInp("");
    setMsgs(p=>[...p,{r:"u",t:m}]);setTyping(true);
    setTimeout(()=>{
      const l=m.toLowerCase();
      let r="Great question! GrowQR is launching Q1-Q2 2026. Join the waitlist at growqr.ai to secure your lifetime QR!";
      if(l.includes("score")||l.includes("qscore"))r=FAQS[1].a;
      else if(l.includes("who")||l.includes("use"))r=FAQS[2].a;
      else if(l.includes("start")||l.includes("join")||l.includes("waitlist"))r=FAQS[3].a;
      else if(l.includes("what")||l.includes("growqr"))r=FAQS[0].a;
      else if(l.includes("price")||l.includes("cost")||l.includes("free"))r="GrowQR will offer free and premium tiers. Early waitlist members get exclusive founding benefits!";
      else if(l.includes("when")||l.includes("launch")||l.includes("beta"))r="Private beta opens Q1-Q2 2026. Join the waitlist now to be first in line!";
      setTyping(false);
      setMsgs(p=>[...p,{r:"b",t:r}]);
    },900);
  };
  return(
    <div style={{position:"fixed",bottom:"24px",right:"24px",zIndex:500,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:"10px"}}>
      {st&&(
        <button onClick={scrollTop} title="Back to top" aria-label="Back to top" className="abi" style={{
          width:"42px",height:"42px",borderRadius:"12px",
          background:"var(--sur)",border:"1.5px solid var(--bm)",color:"var(--t3)",
          cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
          boxShadow:"var(--s3)",transition:"all .22s ease",
        }}
        onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--a)";e.currentTarget.style.color="var(--a)";e.currentTarget.style.transform="translateY(-3px)";}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bm)";e.currentTarget.style.color="var(--t3)";e.currentTarget.style.transform="translateY(0)";}}
        ><ArrowUp size={16}/></button>
      )}
      {open&&(
        <div className="chat-panel abi" style={{width:"clamp(300px,90vw,345px)"}}>
          <div className="chat-hd">
            <div className="chat-av">🤖</div>
            <div style={{flex:1}}>
              <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:"15px"}}>GrowQR Assistant</div>
              <div style={{fontSize:"12px",opacity:.55,marginTop:"1px"}}>Typically replies instantly</div>
            </div>
            <div style={{display:"flex",gap:"6px"}}>
              {mode==="chat"&&(
                <button onClick={()=>setMode("faq")} style={{background:"rgba(255,255,255,.1)",border:"none",color:"white",padding:"4px 9px",borderRadius:"6px",cursor:"pointer",fontSize:"11px",fontWeight:700}}>FAQ</button>
              )}
              <button onClick={()=>setOpen(false)} style={{background:"rgba(255,255,255,.1)",border:"none",color:"white",width:"28px",height:"28px",borderRadius:"7px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <X size={14}/>
              </button>
            </div>
          </div>
          {mode==="faq"?(
            <div>
              <div style={{padding:"14px 20px 8px",borderBottom:"1px solid var(--b)"}}>
                <p style={{fontSize:"13px",color:"var(--t3)",fontWeight:500}}>How can I help you?</p>
              </div>
              {FAQS.map((f,i)=>(
                <button key={i} className="faq-row" onClick={()=>pickFaq(f)} style={{width:"100%",textAlign:"left",background:"none",border:"none",cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>
                  <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
                    <div className="faq-ic">{f.e}</div>
                    <span style={{fontSize:"13.5px",fontWeight:600,color:"var(--t2)"}}>{f.q}</span>
                  </div>
                  <ChevronRight size={14} style={{color:"var(--t4)",flexShrink:0}}/>
                </button>
              ))}
              <div style={{padding:"12px"}}>
                <button onClick={()=>setMode("chat")} className="btn btn-dark" style={{width:"100%",justifyContent:"center",borderRadius:"10px",padding:"13px"}}>
                  <MessageSquare size={15}/> Start a Conversation
                </button>
              </div>
            </div>
          ):(
            <>
              <div className="chat-msgs">
                {msgs.map((m,i)=>(
                  <div key={i} className={m.r==="b"?"msg-b":"msg-u"}>{m.t}</div>
                ))}
                {typing&&(
                  <div className="msg-b" style={{display:"flex",gap:"5px",alignItems:"center",padding:"12px 16px"}}>
                    {[0,.2,.4].map((d,i)=>(
                      <span key={i} style={{width:"7px",height:"7px",borderRadius:"50%",background:"var(--t4)",animation:`pulseDot 1s ease-in-out ${d}s infinite`}}/>
                    ))}
                  </div>
                )}
                <div ref={end}/>
              </div>
              <div className="chat-inp-row">
                <input className="chat-inp" placeholder="Type your message…" value={inp}
                  onChange={e=>setInp(e.target.value)}
                  onKeyDown={e=>e.key==="Enter"&&send()}/>
                <button className="chat-send" onClick={send} aria-label="Send"><Send size={15}/></button>
              </div>
            </>
          )}
        </div>
      )}
      <button className="chat-fab" onClick={()=>setOpen(!open)} aria-label="Chat">
        {open?<X size={22}/>:<MessageSquare size={22}/>}
        {!open&&<div className="dot"/>}
      </button>
    </div>
  );
}
