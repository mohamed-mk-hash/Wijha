import {PageHeader} from "@/components/PageHeader";
import {Feed} from "@/components/ClientFeeds";
import {articles} from "@/lib/fr-content";
import {redirect} from "next/navigation";
export const metadata={title:"Vidéo",description:"Une sélection de vidéos et reportages."};
export default async function Page({searchParams}:{searchParams:Promise<{video?:string}>}){const {video}=await searchParams;const items=articles.filter(a=>a.youtubeId);const selected=items.find(a=>a.youtubeId===video);if(selected)redirect("/fr/article/"+selected.slug);return <div className="container inner-page"><PageHeader locale="fr" title="WIJHA en vidéo" description="Découvrez des reportages et documentaires issus de toutes les rubriques."/><Feed items={items} filter video/></div>}
