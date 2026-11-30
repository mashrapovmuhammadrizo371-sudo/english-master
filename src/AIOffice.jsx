import { useState } from 'react';
import { Bot, BrainCircuit, Code2, FileText, Headphones, Languages, LockKeyhole, Mic2, Palette, Search, ShieldCheck, Sparkles, Users, Workflow } from 'lucide-react';
import './ai-office.css';

const agents = [
  { id:'boss', name:'Boss AI', role:'Jamoa boshqaruvchisi', task:'Vazifalarni rejalashtirish va natijalarni tekshirish', icon:BrainCircuit },
  { id:'teacher', name:'Teacher AI', role:'CEFR metodisti', task:'A1–C2 darslari va o‘quv materiallari', icon:Languages },
  { id:'writing', name:'Writing AI', role:'Writing mutaxassisi', task:'Essay va yozma ishlarni baholash', icon:FileText },
  { id:'speaking', name:'Speaking AI', role:'Speaking mutaxassisi', task:'Speaking mashqlari va feedback', icon:Mic2 },
  { id:'reading', name:'Reading AI', role:'Reading mutaxassisi', task:'Matnlar va tushunish savollari', icon:Search },
  { id:'listening', name:'Listening AI', role:'Listening mutaxassisi', task:'Audio topshiriqlar va transkriptlar', icon:Headphones },
  { id:'developer', name:'Developer AI', role:'Dasturiy ta’minot muhandisi', task:'Kod tahlili va taklif etilgan o‘zgarishlar', icon:Code2 },
  { id:'designer', name:'Designer AI', role:'UI/UX dizayner', task:'Interfeys va dizayn takliflari', icon:Palette },
];

export default function AIOffice() {
  const [task,setTask] = useState('');
  const [showArchitecture,setShowArchitecture] = useState(false);

  return (
    <div className="ap-office">
      <div className="ap-welcome ap-office-welcome">
        <div><span className="ap-eyebrow">ENGLISH MASTER · PRIVATE WORKSPACE</span><h1>AI Agents Office</h1><p>Faqat Super Admin uchun mo‘ljallangan AI jamoa boshqaruv markazi.</p></div>
        <div className="ap-office-secure"><ShieldCheck size={16}/> SUPER ADMIN ONLY</div>
      </div>

      <section className="ap-office-status">
        <div className="ap-office-status-icon"><LockKeyhole size={21}/></div>
        <div><b>Backend ulanishi hali sozlanmagan</b><p>Bu branchda ofis interfeysi va integratsiya poydevori tayyorlanmoqda. AI agentlar hozircha ishga tushirilmagan va hech qanday topshiriq bajarilmaydi.</p></div>
        <span className="ap-office-status-pill">SETUP REQUIRED</span>
      </section>

      <div className="ap-office-section-head"><div><h2>AI xodimlar</h2><p>ENGLISH MASTER uchun rejalashtirilgan agentlar</p></div><span className="ap-muted-tag">8 AGENTS · PLANNED</span></div>
      <div className="ap-office-grid">
        {agents.map(agent=>{const Icon=agent.icon;return <article className="ap-office-agent" key={agent.id}><div className="ap-office-agent-top"><span className="ap-office-agent-icon"><Icon size={19}/></span><span className="ap-office-idle">SOZLANMAGAN</span></div><h3>{agent.name}</h3><b>{agent.role}</b><p>{agent.task}</p></article>;})}
      </div>

      <section className="ap-panel ap-office-task">
        <div className="ap-panel-head"><div><h2><Sparkles size={18}/> Boss AI ga topshiriq</h2><p>Backend va agentlar ulanmaguncha topshiriqlar yuborish o‘chiq.</p></div><span className="ap-muted-tag">OFFLINE</span></div>
        <textarea value={task} onChange={e=>setTask(e.target.value)} maxLength={2000} rows={3} placeholder="Masalan: B1 daraja uchun 10 ta Writing topshirig‘i tayyorla…" disabled />
        <div className="ap-office-task-foot"><small>Topshiriq bajarilishi yoqilmagan.</small><button className="ap-primary-btn" type="button" disabled><Workflow size={16}/> Backend ulanmaguncha o‘chiq</button></div>
      </section>

      <section className="ap-panel ap-office-architecture">
        <button type="button" className="ap-office-architecture-toggle" onClick={()=>setShowArchitecture(v=>!v)}><span><Bot size={18}/> Integratsiya arxitekturasi</span><span>{showArchitecture?'−':'+'}</span></button>
        {showArchitecture&&<div className="ap-office-architecture-body"><p><b>Admin UI:</b> React + Vite, mavjud Super Admin sessiyasi.</p><p><b>Gateway:</b> Cloudflare Worker — sessiyani tekshiradi va AI Office API so‘rovlarini uzatadi.</p><p><b>Agent runtime:</b> alohida FastAPI xizmati — agent orkestratsiyasi, navbat, model adapterlari va audit jurnali.</p><p><b>Saqlash:</b> D1 yoki PostgreSQL — vazifalar, natijalar, agent sozlamalari va audit yozuvlari.</p><p><b>Xavfsizlik:</b> API kalitlari faqat server secrets ichida; kodga yozish va saytga avtomatik deploy qilish faqat alohida tasdiq bilan.</p></div>}
      </section>
    </div>
  );
}
