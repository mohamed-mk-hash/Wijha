"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export default function EntranceMotion(){
 const pathname=usePathname();
 useEffect(()=>{
  if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("entered");observer.unobserve(entry.target)}
  }),{threshold:.07});
  const elements=document.querySelectorAll(".section, .home-lower, .live-banner");
  elements.forEach(el=>observer.observe(el));
  return()=>observer.disconnect();
 },[pathname]);
 return null;
}
