import {type Locale,tr,localizedHref} from "@/lib/i18n";
import Link from "next/link";
export default function Logo({footer=false,locale="ar"}:{footer?:boolean;locale?:Locale}){
  return <Link href={localizedHref(locale,"/")} className={"brand"+(footer?" brand-footer":"")} aria-label={tr(locale,"وِجهة - الرئيسية","WIJHA – Accueil")}>
    <span className="brand-icon" aria-hidden="true">
      <svg viewBox="0 0 56 56" width="46" height="46" fill="none"><rect width="56" height="56" rx="15" fill="#0B766A"/><path d="M14 37.5L29 13l13 24.5-13-6.5L14 37.5Z" fill="#CBF455"/><path d="M29 31V13L14 37.5 29 31Z" fill="white"/><circle cx="29" cy="42.5" r="2" fill="#CBF455"/></svg>
    </span><span className="brand-text"><strong>{tr(locale,"وِجهة","WIJHA")}<span>.</span></strong><small>{tr(locale,"WIJHA","ACTUALITÉ")}</small></span>
  </Link>
}
