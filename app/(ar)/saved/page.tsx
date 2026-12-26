import {PageHeader} from "@/components/PageHeader";
import {SavedFeed} from "@/components/ClientFeeds";
export const metadata={title:"أخباري المحفوظة"};
export default function Page(){return <div className="container inner-page"><PageHeader title="أخباري المحفوظة"/><SavedFeed/></div>}
