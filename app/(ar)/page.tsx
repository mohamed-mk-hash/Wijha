import Link from "next/link";
import { ArrowLeft,ArrowUpLeft,Radio } from "lucide-react";
import { articles,categories } from "@/lib/content";
import { HeroCard,ArticleCard } from "@/components/ArticleCard";
import {SectionHeading,Trending,CategorySection,VideoStrip,AdSlot,NewsList} from "@/components/Sections";
export default function Home(){return <div className="container home">
 <div className="home-heading"><div><span className="overline"><i/> المشهد اليوم</span><h1>أخبار تستحق <span>المعرفة.</span></h1></div><Link href="/latest" className="outline-btn">تابع آخر الأخبار <ArrowLeft size={18}/></Link></div>
 <section className="hero-grid" aria-label="أبرز الأخبار"><HeroCard article={articles[0]} main/><div className="hero-side"><HeroCard article={articles[1]}/><HeroCard article={articles[2]}/></div></section>
 <div className="home-lower"><section className="section latest-section"><SectionHeading title="آخر الأخبار" href="/latest"/><NewsList items={articles.slice(3,9)}/></section><div className="sidebar"><Trending/><AdSlot/></div></div>
 <VideoStrip/>
 <CategorySection slug="national"/><CategorySection slug="regions"/><AdSlot wide/><CategorySection slug="sports"/><CategorySection slug="economy"/><CategorySection slug="world"/><CategorySection slug="culture"/><CategorySection slug="society"/><CategorySection slug="tech"/><CategorySection slug="lifestyle"/>
 <div className="live-banner"><div className="live-banner-icon"><Radio size={44}/></div><div><span className="overline">البث المباشر</span><h2>كن قريبًا من الحدث.</h2><p>النشرات والتغطيات المرئية في مكان واحد.</p></div><Link href="/live" className="primary-btn">صفحة البث <ArrowUpLeft size={20}/></Link></div>
 </div>}
