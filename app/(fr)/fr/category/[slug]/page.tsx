import { notFound } from "next/navigation";
import {categories,getCategory,byCategory} from "@/lib/fr-content";
import {PageHeader} from "@/components/PageHeader";
import {Feed} from "@/components/ClientFeeds";
import {HeroCard} from "@/components/ArticleCard";
import {Trending,AdSlot} from "@/components/Sections";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return categories.map(c=>({slug:c.slug}))}
export async function generateMetadata({params}:Props){const c=getCategory((await params).slug);return {title:c?.name||"Rubrique",description:c?.description}}
export default async function CategoryPage({params}:Props){const c=getCategory((await params).slug);if(!c)notFound();const list=byCategory(c.slug);return <div className="container inner-page"><PageHeader locale="fr" title={c.name} description={c.description}/><div className="two-col category-layout"><div><HeroCard locale="fr" article={list[0]} main/><Feed items={list.slice(1)}/></div><div className="sidebar"><Trending locale="fr"/><AdSlot locale="fr"/></div></div></div>}
