import Link from "next/link";
import {ArrowLeft} from "lucide-react";
export default function NotFound(){return <div className="container inner-page"><div className="empty-state"><span className="not-found-number">404</span><h1>Cette page n’existe pas</h1><p>Le lien a peut-être changé ou la page n’est plus disponible.</p><Link href="/fr" className="primary-btn">Retour à l’accueil <ArrowLeft size={18}/></Link></div></div>}
