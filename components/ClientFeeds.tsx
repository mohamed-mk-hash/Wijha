"use client";
import {type Locale,tr,localizedHref} from "@/lib/i18n";
import {content} from "@/lib/localized";

import { useState } from "react";
import { Search,Bookmark,ArrowLeft,Filter } from "lucide-react";
import Link from "next/link";
import {type Article} from "@/lib/content";
import {ArticleCard} from "./ArticleCard";
import {usePortal} from "./Providers";
export function Feed({items,filter=false,video=false}:{items:Article[];filter?:boolean;video?:boolean}){
 const {locale}=usePortal();const {categories}=content(locale);
 const [category,setCategory]=useState("all"),[sort,setSort]=useState("latest"),[limit,setLimit]=useState(12);
 let list=category==="all"?items:items.filter(a=>a.category===category);
 if(sort==="popular")list=[...list].sort((a,b)=>b.views-a.views);
 return <><div className="feed-toolbar"><span>{list.length} {video?tr(locale,"فيديوهات","vidéos"):tr(locale,"مقالات","articles")}</span><div>{filter&&<label><Filter size={16}/><select value={category} onChange={e=>{setCategory(e.target.value);setLimit(12)}} aria-label={tr(locale,'تصفية حسب القسم','Filtrer par rubrique')}><option value="all">{tr(locale,'كل الأقسام','Toutes les rubriques')}</option>{categories.map(c=><option value={c.slug} key={c.slug}>{c.name}</option>)}</select></label>}<select value={sort} onChange={e=>{setSort(e.target.value);setLimit(12)}} aria-label={tr(locale,'ترتيب الأخبار','Trier les actualités')}><option value="latest">{tr(locale,'الأحدث أولًا','Les plus récentes')}</option><option value="popular">{tr(locale,'الأكثر قراءة','Les plus lues')}</option></select></div></div><div className="archive-grid">{list.slice(0,limit).map(a=><ArticleCard locale={locale} key={a.slug} article={a}/>)}</div>{list.length>limit&&<div className="center"><button className="outline-btn" onClick={()=>setLimit(v=>v+12)}>{tr(locale,"عرض المزيد","Voir plus")} <ArrowLeft size={17}/></button></div>}</>
}
export function SearchResults({initialQuery}:{initialQuery:string}){
 const [query,setQuery]=useState(initialQuery),[term,setTerm]=useState(initialQuery);
 const {locale}=usePortal();const list=content(locale).searchArticles(term);
 return <><form className="page-search" onSubmit={e=>{e.preventDefault();setTerm(query);window.history.replaceState(null,"",localizedHref(locale,"/search")+"?q="+encodeURIComponent(query))}}><Search size={24}/><input aria-label={tr(locale,'بحث','Rechercher')} placeholder={tr(locale,'ابحث عن موضوع...','Rechercher un sujet…')} value={query} onChange={e=>setQuery(e.target.value)}/><button className="primary-btn">{tr(locale,'بحث','Rechercher')}</button></form>{term?<>{list.length?<Feed items={list} filter/>:<div className="empty-state"><Search/><h2>{tr(locale,'لا توجد نتائج','Aucun résultat')}</h2><p>{tr(locale,'جرّب كتابة كلمة مختلفة.','Essayez un autre mot-clé.')}</p></div>}</>:<div className="empty-state"><Search/><h2>{tr(locale,'ما الذي تبحث عنه؟','Que recherchez-vous ?')}</h2><p>{tr(locale,'اكتب كلمة أو موضوعًا للعثور على الأخبار.','Saisissez un mot-clé ou un sujet pour trouver des articles.')}</p></div>}</>
}
export function SavedFeed(){
 const {saved,hydrated,locale}=usePortal();const list=content(locale).articles.filter(a=>saved.includes(a.slug));
 if(!hydrated)return <div className="empty-state">{tr(locale,'جارٍ التحميل...','Chargement…')}</div>;
 return list.length?<Feed items={list}/>:<div className="empty-state"><Bookmark/><h2>{tr(locale,'لا توجد مقالات محفوظة بعد','Aucun article enregistré')}</h2><p>{tr(locale,'احفظ أي مقال لتعود إليه لاحقًا، على هذا الجهاز.','Enregistrez un article pour le retrouver plus tard sur cet appareil.')}</p><Link href={localizedHref(locale,"/latest")} className="primary-btn">{tr(locale,"تصفح الأخبار","Parcourir les actualités")} <ArrowLeft size={16}/></Link></div>
}
