import Link from "next/link";
import {notFound} from "next/navigation";
import {Clock,Eye,User,CalendarDays} from "lucide-react";
import {tagSlug,imagePaths} from "@/lib/content";
import {content,tagName} from "@/lib/localized";
import {type Locale,tr,localizedHref} from "@/lib/i18n";
import {Breadcrumb} from "@/components/PageHeader";
import {CategoryLabel,Photo,ArticleCard} from "@/components/ArticleCard";
import ArticleActions,{SocialShare} from "@/components/ArticleActions";
import {Trending,AdSlot,SectionHeading} from "@/components/Sections";
import YouTubePlayer from "@/components/YouTubePlayer";
export default async function ArticleDetail({params,locale}:{params:Promise<{slug:string}>;locale:Locale}){
 const {getArticle,getAuthor,getCategory,formatDate,formatTime,getRelated}=content(locale);
 const article=getArticle((await params).slug);if(!article)notFound();const cat=getCategory(article.category)!,author=getAuthor(article.author)!;
 const l=(p:string)=>localizedHref(locale,p);
 return <div className="container inner-page article-page"><Breadcrumb locale={locale} items={article.youtubeId?[{label:tr(locale,"فيديو","Vidéo"),href:"/videos"},{label:cat.name,href:"/category/"+cat.slug},{label:tr(locale,"التفاصيل","Détails")}]:[{label:cat.name,href:"/category/"+cat.slug},{label:tr(locale,"المقال","Article")}]}/><div className="two-col article-layout"><article className="article-main"><div className="article-head"><Link href={l("/category/"+cat.slug)}><CategoryLabel locale={locale} slug={cat.slug}/></Link><h1>{article.title}</h1><p className="article-dek">{article.excerpt}</p><div className="byline"><Link href={l("/authors/"+author.slug)}><span className="author-avatar"><User size={19}/></span><strong>{author.name}</strong></Link><span><CalendarDays size={16}/>{formatDate(article.publishedAt)}</span><span><Clock size={16}/>{formatTime(article.publishedAt)} · {article.readTime} {tr(locale,"دقائق","min")}</span><span><Eye size={17}/>{article.views.toLocaleString(locale==="fr"?"fr-FR":"ar-DZ")}</span></div></div><ArticleActions slug={article.slug} title={article.title}/>{article.youtubeId?<YouTubePlayer id={article.youtubeId} title={article.title} source={article.videoSource!} alternative={article.videoAlternative} poster={imagePaths[article.image]} locale={locale}/>:<figure className="article-figure"><Photo locale={locale} article={article}/><figcaption>{tr(locale,"صورة تعبيرية مولّدة بالذكاء الاصطناعي.","Illustration générée par intelligence artificielle.")}</figcaption></figure>}<SocialShare title={article.title}/><div className="article-body">{(article.youtubeId?[article.excerpt,...article.body.slice(1)]:article.body).map((p,i)=><p key={i}>{p}</p>)}</div><div className="tags">{article.tags.map(t=><Link href={l("/tag/"+tagSlug(t))} key={t}>#{tagName(locale,t)}</Link>)}</div><div className="author-block"><span className="author-avatar"><User size={25}/></span><div><Link href={l("/authors/"+author.slug)}>{author.name}</Link><p>{author.bio}</p></div></div></article><aside className="sidebar"><Trending locale={locale}/><AdSlot locale={locale}/></aside></div><section className="section"><SectionHeading locale={locale} title={tr(locale,"أخبار ذات صلة","À lire aussi")}/><div className="card-grid three">{getRelated(article).map(a=><ArticleCard key={a.slug} locale={locale} article={a}/>)}</div></section></div>
}
