import Link from "next/link";
import {ArrowLeft} from "lucide-react";
export default function NotFound(){return <div className="container inner-page"><div className="empty-state"><span className="not-found-number">404</span><h1>هذه الصفحة غير موجودة</h1><p>ربما تغيّر الرابط أو أصبحت الصفحة غير متاحة.</p><Link href="/" className="primary-btn">العودة للرئيسية <ArrowLeft size={18}/></Link></div></div>}
