import {PageHeader} from "@/components/PageHeader";
import {SearchResults} from "@/components/ClientFeeds";
export const metadata={title:"البحث"};
export default async function Page({searchParams}:{searchParams:Promise<{q?:string}>}){const q=(await searchParams).q||"";return <div className="container inner-page"><PageHeader title="البحث" description="استكشف الأخبار والموضوعات."/><SearchResults key={q} initialQuery={q}/></div>}
