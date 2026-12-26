import Link from "next/link";
import { ArrowLeft,ArrowUpLeft,Radio } from "lucide-react";
import { articles,categories } from "@/lib/fr-content";
import { HeroCard,ArticleCard } from "@/components/ArticleCard";
import {SectionHeading,Trending,CategorySection,VideoStrip,AdSlot,NewsList} from "@/components/Sections";
export default function Home(){return <div className="container home">
 <div className="home-heading"><div><span className="overline"><i/> L’actualité du jour</span><h1>L’actualité qui mérite <span>votre attention.</span></h1></div><Link href="/fr/latest" className="outline-btn">Suivre l’actualité <ArrowLeft size={18}/></Link></div>
 <section className="hero-grid" aria-label="À la une"><HeroCard locale="fr" article={articles[0]} main/><div className="hero-side"><HeroCard locale="fr" article={articles[1]}/><HeroCard locale="fr" article={articles[2]}/></div></section>
 <div className="home-lower"><section className="section latest-section"><SectionHeading locale="fr" title="Actualités" href="/latest"/><NewsList locale="fr" items={articles.slice(3,9)}/></section><div className="sidebar"><Trending locale="fr"/><AdSlot locale="fr"/></div></div>
 <VideoStrip locale="fr"/>
 <CategorySection locale="fr" slug="national"/><CategorySection locale="fr" slug="regions"/><AdSlot locale="fr" wide/><CategorySection locale="fr" slug="sports"/><CategorySection locale="fr" slug="economy"/><CategorySection locale="fr" slug="world"/><CategorySection locale="fr" slug="culture"/><CategorySection locale="fr" slug="society"/><CategorySection locale="fr" slug="tech"/><CategorySection locale="fr" slug="lifestyle"/>
 <div className="live-banner"><div className="live-banner-icon"><Radio size={44}/></div><div><span className="overline">En direct</span><h2>Au plus près de l’événement.</h2><p>Journaux et reportages vidéo au même endroit.</p></div><Link href="/fr/live" className="primary-btn">Regarder en direct <ArrowUpLeft size={20}/></Link></div>
 </div>}
