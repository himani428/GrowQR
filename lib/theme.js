"use client";
import{createContext,useContext,useEffect,useState}from"react";
const C=createContext({theme:"light",toggle:()=>{}});
export function ThemeProvider({children}){
  const[t,s]=useState("light");
  useEffect(()=>{
    const sv=localStorage.getItem("gq-t");
    const sys=window.matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";
    const v=sv||sys;s(v);document.documentElement.classList.toggle("dark",v==="dark");
  },[]);
  const toggle=()=>{const n=t==="light"?"dark":"light";s(n);document.documentElement.classList.toggle("dark",n==="dark");localStorage.setItem("gq-t",n);};
  return<C.Provider value={{theme:t,toggle}}>{children}</C.Provider>;
}
export const useTheme=()=>useContext(C);
