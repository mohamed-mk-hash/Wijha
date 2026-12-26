import type { Metadata } from "next";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {Providers} from "@/components/Providers";
import EntranceMotion from "@/components/EntranceMotion";
export const metadata:Metadata={title:{default:"وِجهة — صورة أوضح. أفق أوسع.",template:"%s | وِجهة"},description:"منصة إخبارية رقمية عربية بهوية جزائرية.",applicationName:"وِجهة",robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ar" dir="rtl" suppressHydrationWarning><body><Providers><a className="skip-link" href="#main-content">انتقل إلى المحتوى</a><Header/><main id="main-content">{children}</main><Footer/><EntranceMotion/></Providers></body></html>}
