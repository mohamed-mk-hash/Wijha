import {PageHeader} from "@/components/PageHeader";
import {SavedFeed} from "@/components/ClientFeeds";
export const metadata={title:"Mes favoris"};
export default function Page(){return <div className="container inner-page"><PageHeader locale="fr" title="Mes favoris"/><SavedFeed/></div>}
