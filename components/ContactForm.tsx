"use client";
import {type Locale,tr,localizedHref} from "@/lib/i18n";
import {usePortal} from "./Providers";
import {useState} from "react";
import {Send,CircleAlert} from "lucide-react";
export default function ContactForm({advertise=false}:{advertise?:boolean}){
 const {locale}=usePortal();
 const [unavailable,setUnavailable]=useState(false);
 return <form className="contact-form" onSubmit={e=>{e.preventDefault();setUnavailable(true)}}>
  <label>{tr(locale,"الاسم الكامل","Nom complet")}<input required name="name" placeholder={tr(locale,'اسمك','Votre nom')}/></label>
  <label>{tr(locale,"البريد الإلكتروني","Adresse e-mail")}<input required type="email" name="email" placeholder="name@example.com" dir="ltr"/></label>
  {advertise&&<label>{tr(locale,"اسم المؤسسة","Nom de l’entreprise")}<input name="company" required placeholder={tr(locale,'المؤسسة أو العلامة التجارية','Entreprise ou marque')}/></label>}
  <label>{tr(locale,"الموضوع","Objet")}<input required name="subject" placeholder={advertise?tr(locale,'نوع الحملة الإعلانية','Type de campagne'):tr(locale,'موضوع الرسالة','Objet du message')}/></label>
  <label>{tr(locale,"الرسالة","Message")}<textarea required name="message" rows={6} placeholder={tr(locale,'اكتب رسالتك هنا...','Écrivez votre message…')}/></label>
  <button className="primary-btn" type="submit"><Send size={18}/> {tr(locale,"إرسال الرسالة","Envoyer le message")}</button>
  {unavailable&&<div className="form-error" role="status"><CircleAlert size={20}/> {tr(locale,"خدمة استقبال الرسائل غير متاحة حاليًا. يرجى المحاولة في وقت لاحق.","Le service de messagerie n’est pas encore disponible. Veuillez réessayer ultérieurement.")}</div>}
 </form>
}
