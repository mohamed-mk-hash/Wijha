import { notFound } from "next/navigation";
import { editions,formatDate } from "@/lib/content";
import {PageHeader} from "@/components/PageHeader";
import {Feed} from "@/components/ClientFeeds";
type Props={params:Promise<{date:string}>};
export function generateStaticParams(){return editions.map(({date})=>({date}))}
export async function generateMetadata({params}:Props){const {date}=await params;const match=editions.find(e=>e.date===date);return{title:match?"أرشيف "+formatDate(match.articles[0].publishedAt):"الأرشيف"}}
export default async function Page({params}:Props){const {date}=await params;const edition=editions.find(e=>e.date===date);if(!edition)notFound();const label=formatDate(edition.articles[0].publishedAt);return <div className="container inner-page"><PageHeader title={"أرشيف "+label} description="جميع المقالات المنشورة في هذا اليوم." items={[{label:"النسخة الرقمية",href:"/editions"},{label}]}/><Feed items={edition.articles} filter/></div>}
