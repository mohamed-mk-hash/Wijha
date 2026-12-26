"use client";
import {useState,useEffect,useRef} from "react";
export default function VideoThumbnail({id}:{id:string}){
 const [loaded,setLoaded]=useState(false);const image=useRef<HTMLImageElement>(null);
 useEffect(()=>{setLoaded(!!image.current?.complete&&!!image.current?.naturalWidth)},[id]);
 return <img ref={image} className="video-thumbnail" loading="lazy" src={"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg"} alt="" style={{opacity:loaded?1:0}} onLoad={e=>setLoaded(e.currentTarget.naturalWidth>0)} onError={()=>setLoaded(false)}/>
}
