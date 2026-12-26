// YouTube IFrame API. No API key and no downloading or rehosting of video.
type PlayerEvent = {data:number;target:YouTubeInstance};
export type YouTubeInstance = {destroy:()=>void};
type YouTubeApi={
  Player:new (element:HTMLIFrameElement,options:{events:{
    onReady:(event:PlayerEvent)=>void;
    onError:(event:PlayerEvent)=>void;
  }})=>YouTubeInstance;
};
type YouTubeWindow=Window & {YT?:YouTubeApi;onYouTubeIframeAPIReady?:()=>void};
let pending:Promise<YouTubeApi>|undefined;

export function loadYouTubeApi():Promise<YouTubeApi>{
 const w=window as YouTubeWindow;
 if(typeof w.YT?.Player==="function")return Promise.resolve(w.YT);
 if(pending)return pending;
 pending=new Promise<YouTubeApi>((resolve,reject)=>{
  const prior=w.onYouTubeIframeAPIReady;
  const script=document.createElement("script");
  script.src="https://www.youtube.com/iframe_api";
  script.async=true;
  let completed=false;
  const cleanup=()=>{clearTimeout(timeout);clearInterval(poll);script.removeEventListener("error",fail);if(w.onYouTubeIframeAPIReady===ready)w.onYouTubeIframeAPIReady=prior;};
  const finish=()=>{if(completed||typeof w.YT?.Player!=="function")return;completed=true;cleanup();resolve(w.YT);};
  const ready=()=>{try{prior?.()}finally{finish()}};
  const fail=()=>{if(completed)return;completed=true;cleanup();script.remove();reject(new Error("YouTube API unavailable"));};
  const timeout=window.setTimeout(fail,10000);
  const poll=window.setInterval(finish,100);
  w.onYouTubeIframeAPIReady=ready;
  script.addEventListener("error",fail,{once:true});
  document.head.appendChild(script);
 }).catch(error=>{pending=undefined;throw error});
 return pending;
}
