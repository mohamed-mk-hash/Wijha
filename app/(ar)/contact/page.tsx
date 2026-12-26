import {PageHeader} from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import {Mail,MessageCircle} from "lucide-react";
export const metadata={title:"اتصل بنا"};
export default function Page(){return <div className="container inner-page"><PageHeader title="اتصل بنا" description="نرحب بملاحظاتك واقتراحاتك."/ ><div className="contact-layout"><ContactForm/><div className="info-panel"><Mail size={38}/><h2>نحن هنا للاستماع.</h2><p>شاركنا ملاحظاتك واقتراحاتك واستفساراتك المتعلقة بالمحتوى أو بخدمات الموقع.</p><div><MessageCircle size={20}/> اقتراحات، تصحيحات، استفسارات</div></div></div></div>}
