"use client";
import{useEffect}from"react";
export function useReveal(){
  useEffect(()=>{
    const els=document.querySelectorAll(".rv,.rv-s,.rv-l,.rv-r");
    if(!els.length)return;
    const io=new IntersectionObserver(
      e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);}}),
      {threshold:.07,rootMargin:"0px 0px -30px 0px"}
    );
    els.forEach(el=>io.observe(el));
    return()=>io.disconnect();
  },[]);
}
