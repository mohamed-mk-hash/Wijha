import {articles} from "@/lib/content";
import {PageHeader} from "@/components/PageHeader";
import {Feed} from "@/components/ClientFeeds";
export const metadata={title:"آخر الأخبار"};
export default function Page(){return <div className="container inner-page"><PageHeader title="آخر الأخبار" description="تصفّح أحدث المقالات حسب القسم، أو ترتيب الأكثر قراءة."/><Feed items={articles} filter/></div>}
