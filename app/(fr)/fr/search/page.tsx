import {PageHeader} from "@/components/PageHeader";
import {SearchResults} from "@/components/ClientFeeds";
export const metadata={title:"Recherche"};
export default async function Page({searchParams}:{searchParams:Promise<{q?:string}>}){const q=(await searchParams).q||"";return <div className="container inner-page"><PageHeader locale="fr" title="Recherche" description="Explorez l’actualité et les sujets qui vous intéressent."/><SearchResults key={q} initialQuery={q}/></div>}
