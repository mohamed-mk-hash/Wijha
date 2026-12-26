import {PageHeader} from "@/components/PageHeader";
import {Feed} from "@/components/ClientFeeds";
import {articles} from "@/lib/content";
import {redirect} from "next/navigation";
export const metadata={title:"فيديو",description:"مختارات من الفيديوهات والتقارير."};
export default async function Page({searchParams}:{searchParams:Promise<{video?:string}>}){const {video}=await searchParams;const items=articles.filter(a=>a.youtubeId);const selected=items.find(a=>a.youtubeId===video);if(selected)redirect("/article/"+selected.slug);return <div className="container inner-page"><PageHeader title="وِجهة بالفيديو" description="تابع التقارير والأفلام الوثائقية من مختلف الأقسام."/><Feed items={items} filter video/></div>}
