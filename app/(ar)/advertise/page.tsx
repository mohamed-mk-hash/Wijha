import {PageHeader} from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import {Monitor,Smartphone,ChartNoAxesCombined} from "lucide-react";
export const metadata={title:"الإعلان معنا"};
export default function Page(){return <div className="container inner-page"><PageHeader title="الإعلان معنا" description="اكتشف فرص الإعلان والشراكة مع وِجهة."/><div className="service-grid">{[{icon:Monitor,t:"إعلانات العرض",p:"مساحات مخصصة داخل الرئيسية وصفحات الأقسام."},{icon:Smartphone,t:"إعلانات متجاوبة",p:"تصميم يتكيف مع الشاشات والأجهزة المختلفة."},{icon:ChartNoAxesCombined,t:"حملات رقمية",p:"خيارات متنوعة لعرض حملتك ضمن المحتوى الإخباري."}].map(({icon:Icon,t,p})=><div key={t}><Icon size={32}/><h2>{t}</h2><p>{p}</p></div>)}</div><div className="contact-layout"><ContactForm advertise/><div className="info-panel"><h2>تحدث معنا عن حملتك.</h2><p>أخبرنا بأهداف حملتك ونوع الإعلان والمساحة التي تناسب مؤسستك.</p></div></div></div>}
