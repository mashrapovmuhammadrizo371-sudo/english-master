import { useEffect, useState } from 'react';
import { BrainCircuit, Code2, FileText, Headphones, Languages, LockKeyhole, Mic2, Palette, RefreshCw, Search, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import './ai-office.css';

const agents = [
  { id:'boss', name:'Boss AI', role:'Jamoa boshqaruvchisi', task:'Vazifani rejalashtirish va yakuniy tavsiya', icon:BrainCircuit },
  { id:'teacher', name:'Teacher AI', role:'CEFR metodisti', task:'A1–C2 darslari va o‘quv materiallari', icon:Languages },
  { id:'writing', name:'Writing AI', role:'Writing mutaxassisi', task:'Essay va yozma ishlar uchun topshiriq va feedback', icon:FileText },
  { id:'speaking', name:'Speaking AI', role:'Speaking mutaxassisi', task:'Speaking mashqlari va baholash rubrikasi', icon:Mic2 },
  { id:'reading', name:'Reading AI', role:'Reading mutaxassisi', task:'Matnlar va tushunish savollari', icon:Search },
  { id:'listening', name:'Listening AI', role:'Listening mutaxassisi', task:'Audio skriptlar va savollar', icon:Headphones },
  { id:'developer', name:'Developer AI', role:'Dasturiy ta’minot muhandisi', task:'Kod tahlili va taklif etilgan patchlar', icon:Code2 },
  { id:'designer', name:'Designer AI', role:'UI/UX dizayner', task:'Interfeys va dizayn takliflari', icon:Palette },
];

export default function AIOffice({ api }) {
  const [agentId,setAgentId] = useState('boss');
  const [task,setTask] = useState('');
  const [tasks,setTasks] = useState([]);
  const [status,setStatus] = useState(null);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');

  const refresh = async () => {
    setError('');
    try {
      const health = await api('ai-office/status');
      setStatus(health);
      try {
        const history = await api('ai-office/tasks');
        setTasks(history.tasks || []);
      } catch (err) {
        setError(err.message || 'Topshiriqlar tarixini yuklab bo‘lmadi.');
      }
    } catch (err) { setError(err.message || 'AI Office ma’lumotlarini yuklab bo‘lmadi.'); }
  };
  useEffect(()=>{ refresh(); },[]);

  const submitTask = async (event) => {
    event.preventDefault();
    if (!task.trim() || busy) return;
    setBusy(true); setError(''); setNotice('');
    try {
      const result = await api('ai-office/tasks',{method:'POST',body:JSON.stringify({agent_id:agentId,task:task.trim()})});
      setTasks(current=>[result.task,...current.filter(item=>item.id!==result.task.id)].slice(0,30));
      setTask('');
      setNotice('Topshiriq bajarildi va D1 bazasiga saqlandi.');
    } catch (err) { setError(err.message || 'Topshiriq bajarilmadi.'); }
    finally { setBusy(false); }
  };

  return (
    <div className="ap-office">
      <div className="ap-welcome ap-office-welcome">
        <div><span className="ap-eyebrow">ENGLISH MASTER · PRIVATE WORKSPACE</span><h1>AI Agents Office</h1><p>Faqat server tasdiqlagan Super Admin uchun AI jamoa markazi.</p></div>
        <div className="ap-office-secure"><ShieldCheck size={16}/> SUPER ADMIN ONLY</div>
      </div>

      <section className="ap-office-status">
        <div className="ap-office-status-icon"><LockKeyhole size={21}/></div>
        <div><b>{status?.enabled ? 'AI Office tayyor' : 'AI Office sozlamalari tekshirilmoqda'}</b><p>{status?.enabled ? 'Gemini AI va D1 saqlash tizimi ulangan. Agentlar topshiriqlarni serverda bajaradi.' : status?.storageReady===false ? 'Avval 0002_ai_agents_office.sql migration faylini english-master-db D1 bazasiga qo‘llash kerak.' : status?.providerReady===false ? 'Cloudflare Pages Functions muhitida GEMINI_API_KEY secretini sozlash kerak.' : 'Server bilan aloqa tekshirilmoqda.'}</p></div>
        <span className="ap-office-status-pill">{status?.enabled?'ONLINE':'SETUP REQUIRED'}</span>
        <button className="ap-office-refresh" type="button" onClick={refresh} aria-label="Holatni yangilash"><RefreshCw size={16}/></button>
      </section>

      {error&&<div className="ap-office-error" role="alert">{error}</div>}
      {notice&&<div className="ap-notice">{notice}</div>}

      <div className="ap-office-section-head"><div><h2>AI xodimlar</h2><p>Har bir agent alohida vazifa yo‘riqnomasi bilan ishlaydi.</p></div><span className="ap-muted-tag">8 AGENTS</span></div>
      <div className="ap-office-grid">
        {agents.map(agent=>{const Icon=agent.icon;return <button type="button" className={agentId===agent.id?'ap-office-agent selected':'ap-office-agent'} key={agent.id} onClick={()=>setAgentId(agent.id)}><div className="ap-office-agent-top"><span className="ap-office-agent-icon"><Icon size={19}/></span><span className="ap-office-idle">{agentId===agent.id?'TANLANGAN':'AI AGENT'}</span></div><h3>{agent.name}</h3><b>{agent.role}</b><p>{agent.task}</p></button>;})}
      </div>

      <form className="ap-panel ap-office-task" onSubmit={submitTask}>
        <div className="ap-panel-head"><div><h2><Sparkles size={18}/> {agents.find(a=>a.id===agentId)?.name} ga topshiriq</h2><p>Topshiriq serverda bajariladi. AI kod yoki saytga avtomatik o‘zgartirish kiritmaydi.</p></div><span className="ap-muted-tag">{status?.enabled?'READY':'OFFLINE'}</span></div>
        <textarea value={task} onChange={e=>setTask(e.target.value)} maxLength={4000} rows={4} placeholder="Masalan: B1 daraja uchun 10 ta Writing topshirig‘i va baholash mezonini tayyorla…" disabled={!status?.enabled||busy}/>
        <div className="ap-office-task-foot"><small>Limit: 10 daqiqada 5 ta topshiriq. Natijalar D1 bazasida saqlanadi.</small><button className="ap-primary-btn" type="submit" disabled={!status?.enabled||busy||!task.trim()}><Workflow size={16}/>{busy?'Bajarilmoqda…':'Topshiriqni bajarish'}</button></div>
      </form>

      <section className="ap-panel ap-office-history">
        <div className="ap-panel-head"><div><h2>Topshiriqlar tarixi</h2><p>Oxirgi 30 ta topshiriq va AI natijalari</p></div><span className="ap-muted-tag">{tasks.length} TA</span></div>
        {tasks.length ? tasks.map(item=><article className="ap-office-result" key={item.id}><div className="ap-office-result-head"><b>{item.agent_name}</b><span className="ap-office-idle">{item.status}</span></div><p className="ap-office-original">{item.task}</p>{item.result_text&&<div className="ap-office-result-text">{item.result_text}</div>}{item.error_text&&<p className="ap-office-error">{item.error_text}</p>}<small>{item.created_at}</small></article>) : <p className="ap-muted">Hozircha bajarilgan topshiriqlar yo‘q.</p>}
      </section>

      <section className="ap-panel ap-office-architecture">
        <div className="ap-office-architecture-toggle"><span><BrainCircuit size={18}/> Ishlash tartibi va xavfsizlik</span></div>
        <div className="ap-office-architecture-body"><p><b>Server authorization:</b> har bir API so‘rovida mavjud admin sessiyasi tekshiriladi va faqat <code>super_admin</code> roli qabul qilinadi.</p><p><b>AI runtime:</b> Gemini API serverdan chaqiriladi; model kaliti brauzerga yuborilmaydi.</p><p><b>Saqlash:</b> vazifalar va audit hodisalari D1 bazasida saqlanadi.</p><p><b>Himoya:</b> 4 000 belgilik limit, 10 daqiqada 5 ta topshiriq, agent tool-lari va deploy ruxsati yo‘q.</p><p><b>Model:</b> barcha agent rollari hozircha bitta modeldan foydalanadi; ular alohida yo‘riqnomalar bilan ishlaydi.</p></div>
      </section>
    </div>
  );
}
