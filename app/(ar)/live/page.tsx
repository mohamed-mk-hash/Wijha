import Link from "next/link";
import {Radio,ArrowLeft} from "lucide-react";
import {PageHeader} from "@/components/PageHeader";
import {VideoStrip} from "@/components/Sections";
import YouTubePlayer from "@/components/YouTubePlayer";
export const metadata={title:"البث المباشر"};
export default function Page(){return <div className="container inner-page"><PageHeader title="البث المباشر" description="تابع التغطية الإخبارية المباشرة."/><div className="live-layout"><div className="live-stream-card"><YouTubePlayer poster="/images/editorial-8.webp" fallbackHref="https://www.youtube.com/channel/UCdTyuXgmJkG_O8_75eqej-w/live" id="93g513Uth98" title="فرانس 24 عربي – البث المباشر" source="France 24 Arabic"/><h2>فرانس 24 عربي — مباشر</h2><p>البث من القناة الرسمية على YouTube.</p></div><aside className="schedule"><h2><Radio size={21}/> متابعة الأخبار</h2><p>تغطية مباشرة من قناة فرانس 24 بالعربية.</p><div><Link href="/latest" className="text-link">آخر الأخبار <ArrowLeft size={16}/></Link></div><div><Link href="/videos" className="text-link">التقارير المصوّرة <ArrowLeft size={16}/></Link></div><div><a className="text-link" href="https://www.youtube.com/channel/UCdTyuXgmJkG_O8_75eqej-w/live" target="_blank" rel="noopener noreferrer">القناة الرسمية على YouTube <ArrowLeft size={16}/></a></div></aside></div><VideoStrip/></div>}
