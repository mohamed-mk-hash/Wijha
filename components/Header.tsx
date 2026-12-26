"use client";
import {type Locale,tr,localizedHref} from "@/lib/i18n";
import {content} from "@/lib/localized";
import {otherLanguage} from "@/lib/i18n";
import { useEffect,useState,useRef } from "react";
import Link from "next/link";
import {usePathname,useRouter} from "next/navigation";
import {Search,Menu,X,Moon,Sun,Bookmark,Radio,ArrowUpLeft,ChevronLeft,Newspaper,Clock} from "lucide-react";
import { navigation } from "@/lib/site";

import Logo from "./Logo";
import {usePortal} from "./Providers";
export default function Header(){
  const path=usePathname(),router=useRouter(),{dark,toggleTheme,saved,locale}=usePortal();
  const {articles}=content(locale);
  const nav=navigation.map((n,i)=>({...n,href:localizedHref(locale,n.href),label:locale==="fr"?["Accueil","Actualités","Algérie","Régions","Monde","Économie","Sport","Culture & arts","Société","Technologie","Art de vivre","Vidéo"][i]:n.label}));
  function changeLanguage(){window.location.href=otherLanguage(path)+window.location.search}
  const [menu,setMenu]=useState(false),[search,setSearch]=useState(false),[query,setQuery]=useState("");
  const [date,setDate]=useState("");
  useEffect(()=>{const update=()=>setDate(new Intl.DateTimeFormat(locale==="fr"?"fr-FR":"ar-DZ",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"Africa/Algiers"}).format(new Date()));update();const timer=setInterval(update,60000);return()=>clearInterval(timer)},[locale]);
  const searchInput=useRef<HTMLInputElement>(null);
  useEffect(()=>{setMenu(false);setSearch(false)},[path]);
  useEffect(()=>{if(search)searchInput.current?.focus();const close=(e:KeyboardEvent)=>{if(e.key==="Escape"){setSearch(false);setMenu(false)}};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[search]);
  function submit(e:React.FormEvent){e.preventDefault();if(query.trim()){router.push(localizedHref(locale,"/search")+"?q="+encodeURIComponent(query.trim()));setSearch(false);setMenu(false);}}
  return <>
    <div className="utility">
      <div className="container utility-inner"><div className="utility-links"><span><Clock size={13}/> {date}</span><Link href={localizedHref(locale,"/editions")}><Newspaper size={14}/>{tr(locale,'النسخة الرقمية','Édition numérique')}</Link></div>
      <div className="utility-links"><Link href={localizedHref(locale,"/advertise")}>{tr(locale,"الإعلان معنا","Publicité")} <ArrowUpLeft size={12}/></Link></div></div>
    </div>
    <header className="site-header">
      <div className="container brand-row">
        <button className="icon-button menu-button" aria-label={tr(locale,'القائمة','Menu')} onClick={()=>setMenu(v=>!v)} aria-expanded={menu}>{menu?<X/>:<Menu/>}</button>
        <Logo locale={locale}/>
        <p className="brand-slogan">{tr(locale,"صورة أوضح. أفق أوسع.","Un regard plus clair. Un horizon plus large.")}</p>
        <div className="header-actions"><button className="language-switch" onClick={changeLanguage} aria-label={tr(locale,"النسخة الفرنسية","Version arabe")} lang={locale==="ar"?"fr":"ar"}>{tr(locale,"FR","عربي")}</button>
          <Link href={localizedHref(locale,"/live")} className="live-btn"><span className="live-dot"/><Radio size={18}/><span>{tr(locale,'البث المباشر','En direct')}</span></Link>
          <button className="icon-button" aria-label={tr(locale,'البحث','Recherche')} onClick={()=>setSearch(v=>!v)}><Search size={21}/></button>
          <Link className="icon-button bookmark-header" href={localizedHref(locale,"/saved")} aria-label={tr(locale,'المحفوظات','Favoris')}><Bookmark size={21}/>{saved.length>0&&<i>{saved.length}</i>}</Link>
          <button className="icon-button" aria-label={dark?tr(locale,'الوضع النهاري','Mode clair'):tr(locale,'الوضع الليلي','Mode sombre')} onClick={toggleTheme}>{dark?<Sun size={21}/>:<Moon size={21}/>}</button>
        </div>
      </div>
      <nav className="nav-strip" aria-label={tr(locale,'التنقل الرئيسي','Navigation principale')}><div className="container nav-inner">{nav.map(n=><Link key={n.href} href={n.href} className={(path===n.href?"active":"")}>{n.label}</Link>)}</div></nav>
      {search&&<div className="search-panel"><form className="container search-form" onSubmit={submit}><Search size={24}/><input ref={searchInput} value={query} onChange={e=>setQuery(e.target.value)} placeholder={tr(locale,'ابحث عن خبر، موضوع أو كلمة...','Rechercher une actualité, un sujet…')} aria-label={tr(locale,'كلمة البحث','Terme de recherche')}/><button className="primary-btn" type="submit">{tr(locale,'بحث','Rechercher')}</button><button className="icon-button" aria-label={tr(locale,'إغلاق البحث','Fermer la recherche')} type="button" onClick={()=>setSearch(false)}><X/></button></form></div>}
      {menu&&<div className="mobile-menu"><div className="container"><div className="mobile-grid">{nav.map(n=><Link key={n.href} href={n.href} onClick={()=>setMenu(false)}>{n.label}<ChevronLeft size={16}/></Link>)}</div><div className="mobile-aux"><Link href={localizedHref(locale,"/live")} onClick={()=>setMenu(false)}>{tr(locale,'البث المباشر','En direct')}</Link><Link href={localizedHref(locale,"/saved")} onClick={()=>setMenu(false)}>{tr(locale,'المحفوظات','Favoris')}</Link><Link href={localizedHref(locale,"/editions")} onClick={()=>setMenu(false)}>{tr(locale,'النسخة الرقمية','Édition numérique')}</Link><Link href={localizedHref(locale,"/about")} onClick={()=>setMenu(false)}>{tr(locale,'من نحن','À propos')}</Link></div></div></div>}
    </header>
    <div className="breaking-bar"><div className="container breaking-inner"><Link href={localizedHref(locale,"/latest")} className="breaking-label"><span className="live-dot"/> {tr(locale,"آخر المستجدات","Dernières infos")}</Link><div className="ticker-window"><div className="ticker-track">{[0,1].map(copy=><div className="ticker-group" key={copy} aria-hidden={copy===1?true:undefined}>{articles.slice(0,10).map(a=><Link href={localizedHref(locale,"/article/"+a.slug)} key={a.slug} tabIndex={copy===1?-1:undefined}><span/>{a.title}</Link>)}</div>)}</div></div><Link className="breaking-arrow" href={localizedHref(locale,"/latest")} aria-label={tr(locale,'جميع الأخبار','Toutes les actualités')}><ChevronLeft size={20}/></Link></div></div>
  </>
}
