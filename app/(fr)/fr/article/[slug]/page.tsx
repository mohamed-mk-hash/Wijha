import {articles,getArticle} from "@/lib/fr-content";
import ArticleDetail from "@/views/ArticleDetail";
type Props={params:Promise<{slug:string}>};
export const generateStaticParams=()=>articles.map(a=>({slug:a.slug}));
export async function generateMetadata({params}:Props){const a=getArticle((await params).slug);return {openGraph:a?{title:a.title,description:a.excerpt,type:"article"}:undefined,title:a?.title||"Article",description:a?.excerpt}}
export default function Page({params}:Props){return <ArticleDetail locale="fr" params={params}/>}
