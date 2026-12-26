import * as ar from "./content";
import * as fr from "./fr-content";
import type {Locale} from "./i18n";
export const content=(locale:Locale)=>locale==="fr"?fr:ar;
export function tagName(locale:Locale,tag:string){return locale==="fr"?fr.tags[tag]||tag:tag}
