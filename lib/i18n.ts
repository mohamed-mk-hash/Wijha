export type Locale = "ar" | "fr";
export const tr=(locale:Locale,ar:string,fr:string)=>locale==="fr"?fr:ar;
export const localizedHref=(locale:Locale,path:string)=>locale==="fr"?"/fr"+(path==="/"?"":path):path;
export const otherLanguage=(path:string)=>path==="/fr"?"/":path.startsWith("/fr/")?path.slice(3):"/fr"+(path==="/"?"":path);
