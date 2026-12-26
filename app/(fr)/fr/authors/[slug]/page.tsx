import {notFound} from "next/navigation";
import {articles,getAuthor,authors} from "@/lib/fr-content";
import {PageHeader} from "@/components/PageHeader";
import {Feed} from "@/components/ClientFeeds";
export const generateStaticParams=()=>authors.map(a=>({slug:a.slug}));
export default async function Page({params}:{params:Promise<{slug:string}>}){const author=getAuthor((await params).slug);if(!author)notFound();return <div className="container inner-page"><PageHeader locale="fr" title={author.name} description={author.bio}/><Feed items={articles.filter(a=>a.author===author.slug)}/></div>}
