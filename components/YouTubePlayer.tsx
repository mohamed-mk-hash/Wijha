"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import {ArrowUpRight,Play,Youtube,LoaderCircle} from "lucide-react";
import {type Locale,tr} from "@/lib/i18n";
import {loadYouTubeApi,type YouTubeInstance} from "@/lib/youtube-client";
import VideoThumbnail from "./VideoThumbnail";

type Video={id:string;source:string};
type Failure="video"|"connection";
type Props=Video & {title:string;locale?:Locale;alternative?:Video;poster?:string;fallbackHref?:string};
function watchUrl(id:string){return "https://www.youtube.com/watch?v="+encodeURIComponent(id)}

function Poster({video,poster}:{video:Video;poster?:string}){
 return <><span className="youtube-poster-image" style={poster?{backgroundImage:'url("'+poster+'")'}:undefined}><VideoThumbnail key={video.id} id={video.id}/></span><span className="youtube-poster-shade"/></>
}

// React owns the host; the external API owns the iframe inserted into it.
function PlayerAttempt({video,title,locale,poster,onFailure}:{video:Video;title:string;locale:Locale;poster?:string;onFailure:(reason:Failure)=>void}){
 const host=useRef<HTMLDivElement>(null);
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  const node=host.current;
  if(!node)return;
  let disposed=false,failed=false,player:YouTubeInstance|undefined,frame:HTMLIFrameElement|undefined,uncover:number|undefined;
  const fail=(reason:Failure)=>{
   if(disposed||failed)return;
   failed=true;window.clearTimeout(timeout);window.clearTimeout(uncover);
   if(frame)frame.style.visibility="hidden";
   onFailure(reason);
  };
  const timeout=window.setTimeout(()=>fail("connection"),15000);
  loadYouTubeApi().then(api=>{
   if(disposed||failed)return;
   frame=document.createElement("iframe");
   const query=new URLSearchParams({enablejsapi:"1",origin:window.location.origin,autoplay:"1",rel:"0",playsinline:"1",hl:locale});
   frame.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(video.id)+"?"+query.toString();
   frame.title=title;
   frame.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
   frame.allowFullscreen=true;
   frame.referrerPolicy="strict-origin-when-cross-origin";
   frame.style.visibility="hidden";
   node.appendChild(frame);
   player=new api.Player(frame,{events:{
    onReady:()=>{
     if(disposed||failed)return;
     window.clearTimeout(timeout);
     // Give immediate availability errors a chance to arrive before revealing the player.
     uncover=window.setTimeout(()=>{if(disposed||failed)return;if(frame)frame.style.visibility="visible";setReady(true)},400);
    },
    onError:event=>fail(event.data===153?"connection":"video")
   }});
  }).catch(()=>fail("connection"));
  return ()=>{
   disposed=true;window.clearTimeout(timeout);window.clearTimeout(uncover);
   try{player?.destroy()}catch{}
   node.replaceChildren();
  };
 },[video.id,title,locale,onFailure]);
 return <><div className="youtube-embed-host" ref={host} aria-busy={!ready}/>{!ready&&<div className="youtube-loading" role="status"><Poster video={video} poster={poster}/><span className="youtube-loading-label"><LoaderCircle size={24} className="youtube-spinner"/>{tr(locale,"جارٍ تحميل الفيديو…","Chargement de la vidéo…")}</span></div>}</>
}

function ManagedPlayer({id,title,source,locale="ar",alternative,poster,fallbackHref}:Props){
 const [phase,setPhase]=useState<"poster"|"playing"|"external">("poster");
 const [index,setIndex]=useState(0);
 const current=index===1&&alternative?alternative:{id,source};
 const onFailure=useCallback((reason:Failure)=>{
  if(reason==="video"&&index===0&&alternative&&alternative.id!==id){setIndex(1);return}
  setPhase("external");
 },[index,alternative,id]);
 const directUrl=phase==="external"&&fallbackHref?fallbackHref:watchUrl(current.id);
 return <div className="youtube-block" data-video-id={current.id} data-player-phase={phase}>
  <div className="youtube-frame">
   {phase==="poster"&&<button type="button" className="youtube-poster" aria-label={tr(locale,"تشغيل الفيديو: ","Lire la vidéo : ")+title} onClick={()=>setPhase("playing")}><Poster video={current} poster={poster}/><span className="yt-start-badge"><Play fill="currentColor" size={29}/></span><span className="youtube-poster-caption"><Youtube size={17}/>{tr(locale,"شاهد الفيديو","Voir la vidéo")}</span></button>}
   {phase==="playing"&&<PlayerAttempt key={current.id} video={current} title={title} locale={locale} poster={poster} onFailure={onFailure}/>}
   {phase==="external"&&<a className="youtube-poster youtube-external" href={directUrl} target="_blank" rel="noopener noreferrer"><Poster video={current} poster={poster}/><span className="youtube-external-content"><Youtube size={30}/>{tr(locale,"شاهد الفيديو على YouTube","Regarder la vidéo sur YouTube")}<ArrowUpRight size={18}/></span></a>}
  </div>
  <div className="youtube-credit"><span><Youtube size={17}/>{tr(locale,"المصدر: ","Source : ")}{current.source}</span><a href={directUrl} target="_blank" rel="noopener noreferrer" className="text-link">{tr(locale,"المشاهدة على YouTube","Regarder sur YouTube")}<ArrowUpRight size={17}/></a></div>
 </div>
}

// A change of article resets playback and any fallback from the previous article.
export default function YouTubePlayer(props:Props){return <ManagedPlayer key={props.id+":"+props.locale} {...props}/>}
