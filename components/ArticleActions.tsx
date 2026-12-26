"use client";
import {Bookmark,Share2,Copy,Check,Type,Printer,Facebook,Linkedin,Send,MessageCircle,Mail} from "lucide-react";
import {useState} from "react";
import {usePortal} from "./Providers";
import {tr} from "@/lib/i18n";
export default function ArticleActions({slug,title}:{slug:string;title:string}){
 const {saved,toggleSaved,locale}=usePortal(),[copied,setCopied]=useState(false),[large,setLarge]=useState(false);
 async function copy(){try{await navigator.clipboard.writeText(window.location.href);setCopied(true);setTimeout(()=>setCopied(false),2000)}catch{setCopied(false)}}
 async function share(){if(navigator.share){try{await navigator.share({title,url:window.location.href})}catch{}}else await copy()}
 function font(){setLarge(v=>{document.querySelector(".article-body")?.classList.toggle("large-prose",!v);return !v;})}
 return <div className="detail-tools"><div className="article-actions"><button onClick={()=>toggleSaved(slug)} className={saved.includes(slug)?"selected":""}><Bookmark size={19} fill={saved.includes(slug)?"currentColor":"none"}/>{saved.includes(slug)?tr(locale,"محفوظ","Enregistré"):tr(locale,"حفظ","Enregistrer")}</button><button onClick={share}><Share2 size={18}/>{tr(locale,"مشاركة","Partager")}</button><button onClick={copy}>{copied?<Check size={18}/>:<Copy size={18}/>} {copied?tr(locale,"تم النسخ","Lien copié"):tr(locale,"نسخ الرابط","Copier le lien")}</button><button onClick={font} className={large?"selected":""}><Type size={18}/>{tr(locale,"حجم النص","Taille du texte")}</button><button onClick={()=>window.print()}><Printer size={18}/>{tr(locale,"طباعة","Imprimer")}</button></div></div>
}

export function SocialShare({title}:{title:string}){
 const {locale}=usePortal();
 const networks=[
 {name:"Facebook",icon:Facebook,color:"#1877f2",url:(u:string,t:string)=>"https://www.facebook.com/sharer/sharer.php?u="+u},
 {name:"WhatsApp",icon:MessageCircle,color:"#168b4d",url:(u:string,t:string)=>"https://wa.me/?text="+t+"%20"+u},
 {name:"X",icon:null,color:"#333333",url:(u:string,t:string)=>"https://twitter.com/intent/tweet?text="+t+"&url="+u},
 {name:"Telegram",icon:Send,color:"#229ed9",url:(u:string,t:string)=>"https://t.me/share/url?url="+u+"&text="+t},
 {name:"LinkedIn",icon:Linkedin,color:"#0a66c2",url:(u:string,t:string)=>"https://www.linkedin.com/sharing/share-offsite/?url="+u},
 {name:tr(locale,"البريد الإلكتروني","E-mail"),icon:Mail,color:"#687079",url:(u:string,t:string)=>"mailto:?subject="+t+"&body="+u}
 ];
 return <div className="social-share" aria-label={tr(locale,"شارك عبر","Partager sur")}><span>{tr(locale,"شارك عبر","Partager sur")}</span>{networks.map(({name,icon:Icon,color,url})=><button key={name} title={name} aria-label={tr(locale,"مشاركة عبر ","Partager sur ")+name} style={{"--share-color":color} as React.CSSProperties} onClick={()=>{const target=url(encodeURIComponent(window.location.href),encodeURIComponent(title));if(target.startsWith("mailto:"))window.location.href=target;else window.open(target,"_blank","noopener,noreferrer");}}>{Icon?<Icon size={18}/>:<strong>𝕏</strong>}</button>)}</div>
}
