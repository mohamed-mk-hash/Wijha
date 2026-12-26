import {PageHeader} from "@/components/PageHeader";
import {Compass,Eye,Globe2} from "lucide-react";
import Logo from "@/components/Logo";
export const metadata={title:"من نحن"};
export default function Page(){return <div className="container inner-page"><PageHeader title="من نحن"/><div className="about-panel"><Logo/><h2>صورة أوضح. أفق أوسع.</h2><p>وِجهة منصة إعلامية رقمية بهوية جزائرية، تهتم بالقضايا الوطنية والدولية، وتجمع بين الأخبار والموضوعات الثقافية والرياضية والاقتصادية والتكنولوجية.</p><p>نسعى إلى تقديم قراءة سهلة وواضحة للمشهد من زوايا متعددة، وإتاحة المعرفة في مكان واحد عبر مختلف الأجهزة.</p></div><div className="service-grid">{[{icon:Compass,t:"اكتشاف",p:"الوصول السريع إلى الموضوعات والأقسام."},{icon:Eye,t:"وضوح",p:"محتوى منظم وقراءة مريحة."},{icon:Globe2,t:"اتساع",p:"موضوعات محلية وعالمية في مكان واحد."}].map(({icon:Icon,t,p})=><div key={t}><Icon size={32}/><h2>{t}</h2><p>{p}</p></div>)}</div></div>}
