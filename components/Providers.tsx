"use client";
import type {Locale} from "@/lib/i18n";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
type Context = { locale:Locale; dark: boolean; toggleTheme:()=>void; saved:string[]; toggleSaved:(slug:string)=>void; hydrated:boolean };
const AppContext = createContext<Context>({locale:"ar",dark:false,toggleTheme:()=>{},saved:[],toggleSaved:()=>{},hydrated:false});
export function Providers({children,locale="ar"}:{children:ReactNode;locale?:Locale}){
  const [dark,setDark]=useState(false), [saved,setSaved]=useState<string[]>([]),[hydrated,setHydrated]=useState(false);
  useEffect(()=>{
    try{
      setDark(localStorage.getItem("wijha-theme")==="dark");
      const stored=JSON.parse(localStorage.getItem("wijha-saved")||"[]");
      if(Array.isArray(stored))setSaved(stored.filter((x:unknown)=>typeof x==="string"));
    }catch{}
    setHydrated(true);
  },[]);
  useEffect(()=>{
    if(!hydrated)return;
    document.documentElement.dataset.theme=dark?"dark":"light";
    try{localStorage.setItem("wijha-theme",dark?"dark":"light");localStorage.setItem("wijha-saved",JSON.stringify(saved));}catch{}
  },[dark,saved,hydrated]);
  return <AppContext.Provider value={{locale,dark,toggleTheme:()=>setDark(d=>!d),saved,toggleSaved:slug=>setSaved(list=>list.includes(slug)?list.filter(x=>x!==slug):[...list,slug]),hydrated}}>{children}</AppContext.Provider>
}
export const usePortal=()=>useContext(AppContext);
