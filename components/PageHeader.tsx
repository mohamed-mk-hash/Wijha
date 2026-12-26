import {type Locale,tr,localizedHref} from "@/lib/i18n";
import Link from "next/link";
import {ChevronLeft} from "lucide-react";
export function Breadcrumb({items,locale="ar"}:{items:{label:string;href?:string}[];locale?:Locale}){return <nav className="breadcrumb" aria-label={tr(locale,'مسار الصفحة','Fil d’Ariane')}><Link href={localizedHref(locale,"/")}>{tr(locale,'الرئيسية','Accueil')}</Link>{items.map((x,i)=><span key={i}><ChevronLeft size={14}/>{x.href?<Link href={localizedHref(locale,x.href)}>{x.label}</Link>:<span>{x.label}</span>}</span>)}</nav>}
export function PageHeader({title,description,items,locale="ar"}:{title:string;description?:string;items?:{label:string;href?:string}[];locale?:Locale}){return <div className="page-heading"><Breadcrumb locale={locale} items={items||[{label:title}]}/><h1>{title}<span>.</span></h1>{description&&<p>{description}</p>}</div>}
