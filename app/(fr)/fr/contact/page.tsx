import {PageHeader} from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import {Mail,MessageCircle} from "lucide-react";
export const metadata={title:"Contact"};
export default function Page(){return <div className="container inner-page"><PageHeader locale="fr" title="Contact" description="Vos remarques et suggestions sont les bienvenues."/ ><div className="contact-layout"><ContactForm/><div className="info-panel"><Mail size={38}/><h2>Nous sommes à votre écoute.</h2><p>Partagez vos remarques, suggestions et questions sur le contenu ou les services du site.</p><div><MessageCircle size={20}/> Suggestions, corrections et questions</div></div></div></div>}
