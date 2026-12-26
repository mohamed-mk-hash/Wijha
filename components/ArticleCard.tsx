import {type Locale,tr,localizedHref} from "@/lib/i18n";
import {content} from "@/lib/localized";
import Link from "next/link";
import VideoThumbnail from "./VideoThumbnail";
import {Clock,Play,ArrowUpLeft} from "lucide-react";
import {type Article,imagePaths} from "@/lib/content";
export function CategoryLabel({slug,locale="ar"}:{slug:string;locale?:Locale}){
 const c=content(locale).getCategory(slug);return c?<span className="category-label" style={{"--category":c.color} as React.CSSProperties}><span/>{c.name}</span>:null;
}
export function Photo({article,className="",locale="ar"}:{article:Article;className?:string;locale?:Locale}){
 return <div className={"photo "+className} style={{backgroundImage:`url(${imagePaths[article.image]})`}} role="img" aria-label={article.title}>{article.youtubeId&&<VideoThumbnail id={article.youtubeId}/>}</div>;
}
export function ArticleCard({article,small=false,locale="ar"}:{article:Article;small?:boolean;locale?:Locale}){
 return <article className={"article-card"+(small?" compact-card":"")}>
  <Link href={localizedHref(locale,"/article/"+article.slug)} className="card-image" aria-label={article.title}><Photo locale={locale} article={article}/>{article.video&&<span className="play-badge"><Play size={17} fill="currentColor"/></span>}</Link>
  <div className="card-copy"><CategoryLabel locale={locale} slug={article.category}/><Link href={localizedHref(locale,"/article/"+article.slug)} className="card-title">{article.title}</Link>{!small&&<p>{article.excerpt}</p>}<div className="metadata"><Clock size={14}/>{content(locale).formatTime(article.publishedAt)}<span>·</span>{article.readTime} {tr(locale,"دقائق قراءة","min de lecture")}</div></div>
 </article>
}
export function HeroCard({article,main=false,locale="ar"}:{article:Article;main?:boolean;locale?:Locale}){
 return <Link href={localizedHref(locale,"/article/"+article.slug)} className={"hero-card"+(main?" hero-main":"")}><Photo locale={locale} article={article}/><div className="hero-gradient"/>{article.video&&<span className="play-badge"><Play size={17} fill="currentColor"/></span>}<div className="hero-content"><CategoryLabel locale={locale} slug={article.category}/><h2>{article.title}</h2>{main&&<p>{article.excerpt}</p>}<div className="hero-meta"><span><Clock size={14}/>{content(locale).formatTime(article.publishedAt)} · {article.readTime} {tr(locale,"د قراءة","min de lecture")}</span><span className="hero-arrow"><ArrowUpLeft size={22}/></span></div></div></Link>
}
