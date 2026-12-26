import {articles} from "@/lib/fr-content";
import {PageHeader} from "@/components/PageHeader";
import {Feed} from "@/components/ClientFeeds";
export const metadata={title:"Actualités"};
export default function Page(){return <div className="container inner-page"><PageHeader locale="fr" title="Actualités" description="Parcourez les derniers articles par rubrique ou classez-les par popularité."/><Feed items={articles} filter/></div>}
