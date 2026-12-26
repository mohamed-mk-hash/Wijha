import {tagName} from "@/lib/localized";
import {notFound} from "next/navigation";
import {articles} from "@/lib/fr-content";
import {PageHeader} from "@/components/PageHeader";
import {Feed} from "@/components/ClientFeeds";
export default async function Page({params}:{params:Promise<{slug:string}>}){const slug=decodeURIComponent((await params).slug);const list=articles.filter(a=>a.tags.includes(slug));if(!list.length)notFound();return <div className="container inner-page"><PageHeader locale="fr" title={"#"+tagName("fr",slug)} description="Les articles associés à ce sujet."/><Feed items={list}/></div>}
