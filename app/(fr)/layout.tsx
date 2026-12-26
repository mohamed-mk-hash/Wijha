import type { Metadata } from "next";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {Providers} from "@/components/Providers";
import EntranceMotion from "@/components/EntranceMotion";
export const metadata:Metadata={title:{default:"WIJHA — Un regard plus clair. Un horizon plus large.",template:"%s | WIJHA"},description:"Média numérique d’identité algérienne.",applicationName:"WIJHA",robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr" dir="ltr" suppressHydrationWarning><body><Providers locale="fr"><a className="skip-link" href="#main-content">Aller au contenu</a><Header/><main id="main-content">{children}</main><Footer locale="fr"/><EntranceMotion/></Providers></body></html>}
