import React, { useEffect, useMemo, useState } from "react";
import { NavLink, Route, Routes, useNavigate, useLocation } from "react-router-dom";
import {
  BookOpen, Home, Code2, Dumbbell, Database, Info, Shield, Menu, X,
  ChevronRight, Play, CheckCircle2, ExternalLink, LogIn, LogOut, Plus,
  Trash2, Save, GraduationCap, Terminal, LayoutDashboard, LoaderCircle
} from "lucide-react";
import { lessons, examples, questions, databaseSites } from "./data";
import { runSql } from "./sqlEngine";
// Local-only mode: admin session and editable content are stored in this browser.
const LOCAL_ADMIN_KEY = "sqlMyanmarAdmin";
const LOCAL_ADMIN_SESSION = "sqlMyanmarAdminSession";
const LOCAL_CONTENT_KEY = "sqlMyanmarAdminContent";
const LOCAL_LESSONS_KEY = "sqlMyanmarLessons";
const DEFAULT_LESSONS = lessons;
function getLocalLessons() {
  try { return JSON.parse(localStorage.getItem(LOCAL_LESSONS_KEY)) || DEFAULT_LESSONS; }
  catch { return DEFAULT_LESSONS; }
}
function getLocalContent() {
  try { return JSON.parse(localStorage.getItem(LOCAL_CONTENT_KEY)) || []; }
  catch { return []; }
}

const nav = [
  ["/", "မူလစာမျက်နှာ", Home],
  ["/lessons", "သင်ခန်းစာများ", BookOpen],
  ["/training", "လေ့ကျင့်ခန်း", Dumbbell],
  ["/examples", "SQL ဥပမာများ", Code2],
  ["/usage", "SQL အသုံးပြုပုံ", Database],
  ["/websites", "Database Websites", ExternalLink],
  ["/about", "About", Info],
  ["/admin", "Admin", Shield]
];

function Shell({ children, user }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <div className="app-shell">
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand"><div className="brand-icon"><Database size={23}/></div><div><b>SQL Myanmar</b><small>BOOK & LEARNING</small></div></div>
      <div className="nav-label">MAIN MENU</div>
      <nav>{nav.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === "/"} className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><Icon size={18}/><span>{label}</span><ChevronRight className="nav-chevron" size={15}/></NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="mini-card"><GraduationCap size={20}/><b>Learn SQL</b><span>အခြေခံမှ စတင်လေ့လာပါ</span></div><small>SQL Myanmar Book · v1.0</small></div>
    </aside>
    {open && <div className="scrim" onClick={() => setOpen(false)} />}
    <main className="main-area">
      <header className="topbar"><button className="icon-btn mobile-menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button><div className="breadcrumb">SQL Myanmar <span>/</span> Learning Platform</div><div className="top-right"><span className="online-dot"/> {user ? user.email : "Guest Learner"}</div></header>
      <div className="page-content">{children}</div>
      <footer>© 2026 SQL Myanmar Book <span>Learn · Practice · Build</span></footer>
    </main>
  </div>;
}

function PageTitle({eyebrow, title, desc, action}) {
  return <div className="page-title"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>{action}</div>;
}

function HomePage() {
  return <>
    <section className="hero">
      <div className="hero-copy"><div className="hero-pill"><span/> SQL LEARNING PLATFORM</div><h1>SQL ကို <em>မြန်မာဘာသာ</em> ဖြင့်<br/>လွယ်ကူစွာ လေ့လာပါ</h1><p>Database အခြေခံမှ SQL Query များအထိ သင်ခန်းစာ၊ ဥပမာနှင့် လက်တွေ့လေ့ကျင့်ခန်းများဖြင့် လေ့လာနိုင်ပါသည်။</p><div className="hero-actions"><NavLink className="btn btn-primary" to="/lessons">စတင်လေ့လာမည် <ChevronRight size={17}/></NavLink><NavLink className="btn btn-outline" to="/training">လေ့ကျင့်ခန်းလုပ်မည်</NavLink></div><div className="hero-meta"><span><CheckCircle2 size={15}/> Beginner Friendly</span><span><CheckCircle2 size={15}/> 10 Lessons</span><span><CheckCircle2 size={15}/> Hands-on SQL</span></div></div>
      <div className="hero-art"><div className="glow"/><div className="code-window"><div className="window-top"><div><i/><i/><i/></div><span>query.sql</span><Terminal size={15}/></div><pre><code><span className="code-purple">SELECT</span> <span className="code-blue">*</span>{"\\n"}<span className="code-purple">FROM</span> students{"\\n"}<span className="code-purple">WHERE</span> age <span className="code-orange">&gt;=</span> <span className="code-green">18</span>;{"\\n\\n"}<span className="code-comment">-- Learn SQL in Myanmar</span></code></pre><div className="code-result"><span className="result-check"><CheckCircle2 size={13}/></span> Query executed successfully <span>2 rows</span></div></div><div className="float-chip"><Database size={17}/> DATABASE</div></div>
    </section>
    <div className="stats-grid"><Stat icon={BookOpen} value="10" label="သင်ခန်းစာများ"/><Stat icon={Code2} value="20+" label="SQL ဥပမာများ"/><Stat icon={Dumbbell} value="5" label="လေ့ကျင့်ခန်းများ"/><Stat icon={Database} value="100%" label="Browser Practice" /></div>
    <section className="section-block"><div className="section-heading"><div><div className="eyebrow">LEARNING PATH</div><h2>သင်ယူမှု လမ်းကြောင်း</h2><p>အဆင့်လိုက် လေ့လာပြီး လက်တွေ့စမ်းသပ်ပါ။</p></div><NavLink to="/lessons" className="text-link">သင်ခန်းစာအားလုံး <ChevronRight size={16}/></NavLink></div><div className="feature-grid"><Feature icon={BookOpen} number="01" title="Lessons" desc="SQL အခြေခံသင်ခန်းစာ ၁၀ ခုကို အဆင့်လိုက် လေ့လာပါ။" to="/lessons"/><Feature icon={Terminal} number="02" title="SQL Training" desc="Browser ထဲမှာ SQL Query များကို ကိုယ်တိုင်ရေးစမ်းပါ။" to="/training"/><Feature icon={Code2} number="03" title="Examples" desc="အသုံးများသော SQL Command များကို ဥပမာဖြင့် ကြည့်ပါ။" to="/examples"/></div></section>
  </>;
}
function Stat({icon:Icon,value,label}) { return <div className="stat-card"><div className="stat-icon"><Icon size={19}/></div><div><b>{value}</b><span>{label}</span></div></div>; }
function Feature({icon:Icon,number,title,desc,to}) { return <NavLink to={to} className="feature-card"><div className="feature-top"><div className="feature-icon"><Icon size={21}/></div><span>{number}</span></div><h3>{title}</h3><p>{desc}</p><div className="feature-link">စတင်ရန် <ChevronRight size={15}/></div></NavLink>; }

function LessonsPage() {
  const courseLessons = (() => { try { return JSON.parse(localStorage.getItem("sqlMyanmarLessons")) || lessons; } catch { return lessons; } })();
  return <><PageTitle eyebrow="COURSE CURRICULUM" title="SQL သင်ခန်းစာများ" desc="အခြေခံမှစ၍ SQL Command များကို အဆင့်လိုက် လေ့လာပါ။"/><div className="lesson-layout"><div className="lesson-list">{courseLessons.map(l=><NavLink to={`/lessons/${l.id}`} className="lesson-row" key={l.id}><div className="lesson-num">{String(l.id).padStart(2,"0")}</div><div className="lesson-info"><b>{l.title}</b><span>{l.subtitle}</span></div><span className="lesson-tag">LESSON {l.id}</span><ChevronRight size={17}/></NavLink>)}</div><aside className="side-note"><div className="side-note-icon"><GraduationCap/></div><h3>သင်ယူမှု အကြံပြုချက်</h3><p>သင်ခန်းစာတစ်ခုစီကို ဖတ်ပြီး Training မှာ SQL Query ကို ကိုယ်တိုင်ရေးစမ်းကြည့်ပါ။</p><NavLink to="/training" className="btn btn-primary btn-full">Training သို့သွားရန်</NavLink></aside></div></>;
}
function LessonDetail() {
  const { pathname } = useLocation();
  const id = Number(pathname.split("/").pop());
  const lesson = (() => { try { return (JSON.parse(localStorage.getItem("sqlMyanmarLessons")) || lessons).find(x=>x.id===id); } catch { return lessons.find(x=>x.id===id); } })();
  const [done,setDone] = useState(() => JSON.parse(localStorage.getItem("sqlDone") || "[]"));
  if (!lesson) return <Empty title="သင်ခန်းစာ မတွေ့ပါ" />;
  const mark = () => { const next = [...new Set([...done,id])]; setDone(next); localStorage.setItem("sqlDone",JSON.stringify(next)); };
  return <><PageTitle eyebrow={`LESSON ${String(id).padStart(2,"0")} / 10`} title={lesson.title} desc={lesson.subtitle}/><div className="content-card lesson-detail"><div className="lesson-progress"><span>သင်ခန်းစာ {id} / 10</span><span>{Math.round(done.length/10*100)}% ပြီးစီး</span></div><div className="progress-track"><i style={{width:`${done.length*10}%`}}/></div><h2>သင်ခန်းစာ ရှင်းလင်းချက်</h2><p className="reading">{lesson.body}</p><h3>SQL Code Example</h3><CodeBox code={lesson.code}/><div className="info-callout"><Info size={18}/><span>{lesson.explain}</span></div><div className="detail-actions"><button className="btn btn-primary" onClick={mark}><CheckCircle2 size={16}/> {done.includes(id) ? "ပြီးစီးပြီး" : "ပြီးစီးကြောင်း မှတ်သားမည်"}</button><NavLink className="btn btn-outline" to={id===10?"/training":`/lessons/${id+1}`}>နောက်သင်ခန်းစာ <ChevronRight size={16}/></NavLink></div></div></>;
}
function CodeBox({code}) { return <div className="code-box"><div className="code-box-head"><span><i/> SQL</span><button onClick={()=>navigator.clipboard?.writeText(code)}>Copy code</button></div><pre>{code}</pre></div>; }

function TrainingPage() {
  const [sql,setSql] = useState("SELECT * FROM students;");
  const [output,setOutput] = useState(null);
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  const execute = async () => { setBusy(true); setError(""); setOutput(null); try { setOutput(await runSql(sql)); } catch(e) { setError(e.message || "SQL Error"); } finally { setBusy(false); } };
  const [answers,setAnswers] = useState({});
  const [submitted,setSubmitted] = useState(false);
  const score = questions.filter((q,i)=>answers[i]===q.answer).length;
  return <><PageTitle eyebrow="PRACTICE LAB" title="SQL လေ့ကျင့်ခန်း" desc="SQL Query ကို ကိုယ်တိုင်ရေးသားပြီး Browser ထဲမှာ စမ်းသပ်ပါ။"/><div className="training-grid"><section className="content-card editor-card"><div className="card-heading"><div><div className="eyebrow">SQL PLAYGROUND</div><h2><Terminal size={20}/> Query Editor</h2></div><span className="live-badge"><i/> READY</span></div><p className="muted">စမ်းသပ်ရန် students Table တွင် နမူနာ Data ၃ ခု ထည့်ပေးထားပါသည်။</p><textarea className="sql-editor" spellCheck="false" value={sql} onChange={e=>setSql(e.target.value)} aria-label="SQL query editor"/><div className="editor-actions"><button className="btn btn-primary" onClick={execute} disabled={busy}><Play size={16}/>{busy?"လုပ်ဆောင်နေသည်":"Run Query"}</button><button className="btn btn-outline" onClick={()=>{setSql("SELECT * FROM students;");setOutput(null);setError("");}}>Reset</button></div><div className="output-panel"><div className="output-head"><span>OUTPUT</span>{output && <span>{output.length ? `${output[0].values.length} rows` : "Command executed"}</span>}</div>{error && <div className="error-msg">{error}</div>}{!output && !error && <div className="empty-output">Query Result ကို ဤနေရာတွင် ပြသပါမည်။</div>}{output?.map((r,i)=><div className="table-wrap" key={i}><table><thead><tr>{r.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{r.values.map((row,j)=><tr key={j}>{row.map((v,k)=><td key={k}>{String(v ?? "NULL")}</td>)}</tr>)}</tbody></table>{r.values.length===0&&<div className="empty-output">Result မရှိပါ။</div>}</div>)}</div></section><aside className="content-card schema-card"><div className="eyebrow">DATABASE SCHEMA</div><h3><Database size={18}/> students</h3>{[["id","INTEGER · PRIMARY KEY"],["name","TEXT"],["age","INTEGER"],["city","TEXT"]].map(([a,b])=><div className="schema-row" key={a}><b>{a}</b><span>{b}</span></div>)}<div className="schema-hint">အောက်ပါ Query များကို စမ်းကြည့်ပါ။</div>{["SELECT * FROM students;","SELECT name, age FROM students WHERE age >= 18;","SELECT * FROM students ORDER BY age DESC;"].map(q=><button className="sample-query" key={q} onClick={()=>setSql(q)}>{q}</button>)}</aside></div><section className="content-card quiz-card"><div className="eyebrow">KNOWLEDGE CHECK</div><h2>SQL အခြေခံ မေးခွန်းများ</h2>{questions.map((q,i)=><div className="question" key={i}><b>{i+1}. {q.q}</b><div className="choices">{q.choices.map(c=><button key={c} className={`choice ${answers[i]===c?"selected":""}`} onClick={()=>{setAnswers({...answers,[i]:c});setSubmitted(false);}}>{c}</button>)}</div>{submitted&&<div className={answers[i]===q.answer?"correct":"wrong"}>{answers[i]===q.answer?"မှန်ကန်ပါသည်။":"အဖြေမှန်: "+q.answer} — {q.why}</div>}</div>)}<button className="btn btn-primary" onClick={()=>setSubmitted(true)}>အဖြေစစ်ဆေးမည်</button>{submitted&&<b className="score-text">ရမှတ် {score} / {questions.length}</b>}</section></>;
}

function ExamplesPage() { return <><PageTitle eyebrow="SQL REFERENCE" title="SQL ဥပမာများ" desc="နေ့စဉ်အသုံးများသော SQL Query များကို လေ့လာပါ။"/><div className="example-grid">{examples.map((e,i)=><div className="content-card example-card" key={e.title}><div className="example-number">{String(i+1).padStart(2,"0")}</div><h3>{e.title}</h3><CodeBox code={e.code}/><NavLink to="/training" className="text-link">Training မှာ စမ်းရန် <ChevronRight size={15}/></NavLink></div>)}</div></>; }

function UsagePage() { const items=[["School Management","ကျောင်းသား၊ ဆရာ၊ အတန်းနှင့် အမှတ်စာရင်းများကို စီမံခန့်ခွဲရန်။","GraduationCap"],["E-commerce Website","ကုန်ပစ္စည်း၊ အော်ဒါ၊ ဖောက်သည်နှင့် ငွေပေးချေမှု Data များ သိမ်းဆည်းရန်။","ShoppingBag"],["Banking System","အကောင့်နှင့် ငွေလွှဲမှတ်တမ်းများကို စနစ်တကျ စီမံရန်။","Landmark"],["Hospital Management","လူနာ၊ ဆရာဝန်၊ ချိန်းဆိုမှုနှင့် ဆေးမှတ်တမ်းများ စီမံရန်။","Hospital"],["Inventory System","ကုန်ပစ္စည်းလက်ကျန်နှင့် အဝင်အထွက်စာရင်းများ စီမံရန်။","Boxes"]]; return <><PageTitle eyebrow="REAL WORLD APPLICATIONS" title="SQL ကို ဘယ်နေရာတွေမှာ သုံးသလဲ" desc="Database လိုအပ်သော Software နှင့် Website များတွင် SQL ကို တွေ့ရသည်။"/><div className="usage-grid">{items.map((x,i)=><div className="content-card usage-card" key={x[0]}><div className="usage-icon"><Database/></div><span>USE CASE 0{i+1}</span><h3>{x[0]}</h3><p>{x[1]}</p></div>)}</div></>; }

function WebsitesPage() { return <><PageTitle eyebrow="EXTERNAL RESOURCES" title="Database Websites" desc="SQL နှင့် Database ဆိုင်ရာ တရားဝင် Documentation များကို လေ့လာပါ။"/><div className="website-list">{databaseSites.map((s,i)=><a className="website-row" href={s.url} target="_blank" rel="noreferrer" key={s.name}><div className="website-icon"><Database/></div><div><b>{s.name}</b><span>{s.desc}</span></div><ExternalLink size={18}/></a>)}</div></>; }

function AboutPage() { return <><PageTitle eyebrow="ABOUT THE PROJECT" title="SQL Myanmar Book အကြောင်း" desc="မြန်မာဘာသာဖြင့် SQL ကို လွယ်ကူစွာ လေ့လာနိုင်ရန် ရည်ရွယ်ထားသော Learning Platform ဖြစ်ပါသည်။"/><div className="content-card about-card"><div className="about-logo"><Database size={38}/></div><h2>SQL Myanmar Book</h2><p>ဤ Webapp သည် SQL နှင့် Relational Database အခြေခံများကို မြန်မာဘာသာဖြင့် လေ့လာနိုင်ရန် ဖန်တီးထားပါသည်။ သင်ခန်းစာများ၊ Code Examples၊ Interactive SQL Training နှင့် Quiz များ ပါဝင်သည်။</p><div className="about-points"><span><CheckCircle2/> Beginner Friendly</span><span><CheckCircle2/> Responsive Design</span><span><CheckCircle2/> Browser SQL Practice</span><span><CheckCircle2/> Firebase Ready</span></div></div></>; }

function AdminPage() {
  const [configured, setConfigured] = useState(() => !!localStorage.getItem(LOCAL_ADMIN_KEY));
  const [logged, setLogged] = useState(() => localStorage.getItem(LOCAL_ADMIN_SESSION) === "yes");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("lessons");
  const [course, setCourse] = useState(() => getLocalLessons());
  const [content, setContent] = useState(() => getLocalContent());
  const [id, setId] = useState(1);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [body, setBody] = useState("");
  const [code, setCode] = useState("");
  const [extraTitle, setExtraTitle] = useState("");
  const [extraBody, setExtraBody] = useState("");
  const [notice, setNotice] = useState("");

  const saveCourse = next => { setCourse(next); localStorage.setItem(LOCAL_LESSONS_KEY, JSON.stringify(next)); };
  const saveContent = next => { setContent(next); localStorage.setItem(LOCAL_CONTENT_KEY, JSON.stringify(next)); };
  const setup = e => {
    e.preventDefault();
    if (pin.trim().length < 6) { setError("PIN အနည်းဆုံး ၆ လုံး ထည့်ပါ။"); return; }
    localStorage.setItem(LOCAL_ADMIN_KEY, pin);
    localStorage.setItem(LOCAL_ADMIN_SESSION, "yes");
    setConfigured(true); setLogged(true); setError("");
  };
  const login = e => {
    e.preventDefault();
    if (pin === localStorage.getItem(LOCAL_ADMIN_KEY)) {
      localStorage.setItem(LOCAL_ADMIN_SESSION, "yes"); setLogged(true); setError("");
    } else setError("PIN မှားယွင်းနေပါသည်။");
  };
  const logout = () => { localStorage.removeItem(LOCAL_ADMIN_SESSION); setLogged(false); setPin(""); };
  const loadLesson = n => {
    const l = course.find(x => x.id === Number(n)) || DEFAULT_LESSONS.find(x => x.id === Number(n));
    setId(Number(n)); setTitle(l?.title || ""); setSubtitle(l?.subtitle || "");
    setBody(l?.body || ""); setCode(l?.code || "");
  };
  const saveLesson = e => {
    e.preventDefault();
    const nextLesson = { id: Number(id), title, subtitle, body, code, explain: "Admin မှ ပြင်ဆင်ထားသော သင်ခန်းစာ။" };
    saveCourse([...course.filter(x => x.id !== Number(id)), nextLesson].sort((a,b)=>a.id-b.id));
    setNotice("သင်ခန်းစာကို သိမ်းဆည်းပြီးပါပြီ။");
  };
  const addContent = e => {
    e.preventDefault();
    saveContent([{ id: String(Date.now()), title: extraTitle, body: extraBody }, ...content]);
    setExtraTitle(""); setExtraBody(""); setNotice("Content အသစ် ထည့်ပြီးပါပြီ။");
  };
  const backup = () => {
    const blob = new Blob([JSON.stringify({lessons:course,content}, null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = "sql-myanmar-backup.json"; a.click(); URL.revokeObjectURL(url);
  };
  if (!configured || !logged) return <>
    <PageTitle eyebrow="LOCAL ADMIN ACCESS" title={!configured ? "Admin PIN သတ်မှတ်ရန်" : "Admin Login"} desc="Admin စီမံခန့်ခွဲမှုအတွက် Local PIN အသုံးပြုပါ။"/>
    <form className="content-card login-card" onSubmit={!configured ? setup : login}>
      <div className="login-icon"><Shield/></div><h2>{!configured ? "First-time Admin Setup" : "Local Admin Login"}</h2>
      <p>{!configured ? "ပထမဆုံးအကြိမ် Admin PIN သတ်မှတ်ပါ။" : "ဤ Browser တွင် သတ်မှတ်ထားသော PIN ဖြင့် ဝင်ပါ။"}</p>
      <label>Admin PIN (အနည်းဆုံး ၆ လုံး)</label>
      <input type="password" value={pin} onChange={e=>setPin(e.target.value)} minLength={6} required placeholder="Admin PIN"/>
      {error && <div className="error-msg">{error}</div>}
      <button className="btn btn-primary btn-full" type="submit"><LogIn size={16}/>{!configured ? "PIN သတ်မှတ်မည်" : "Login"}</button>
      <div className="warning-box">Local Admin သည် လုံခြုံသော Server Authentication မဟုတ်ပါ။ PIN နှင့် Data များကို ဤ Browser ထဲတွင်သာ သိမ်းဆည်းထားပြီး Developer Tools အသုံးပြုသူက ပြင်ဆင်နိုင်ပါသည်။</div>
    </form>
  </>;
  return <>
    <PageTitle eyebrow="LOCAL CONTROL CENTER" title="Admin Dashboard" desc="Lessons နှင့် Content များကို ဤစက်ထဲတွင် စီမံပါ။" action={<button className="btn btn-outline" onClick={logout}><LogOut size={16}/> Logout</button>}/>
    <div className="admin-stats"><Stat icon={BookOpen} value={course.length} label="Lessons"/><Stat icon={Database} value={content.length} label="Custom Content"/></div>
    <div className="admin-tabs">
      <button className={tab==="lessons"?"active":""} onClick={()=>{setTab("lessons");loadLesson(id);}}>Lessons</button>
      <button className={tab==="content"?"active":""} onClick={()=>setTab("content")}>Content</button>
      <button className={tab==="backup"?"active":""} onClick={()=>setTab("backup")}>Backup / Settings</button>
    </div>
    {notice && <div className="info-callout admin-notice"><CheckCircle2 size={17}/>{notice}</div>}
    {tab==="lessons" && <div className="admin-grid">
      <div className="content-card admin-manage-list"><div className="eyebrow">COURSE MANAGEMENT</div><h2>Lesson 1–10</h2>
        {course.map(l=><div className="admin-record" key={l.id}><div><b>Lesson {l.id}: {l.title}</b><span>{l.subtitle}</span></div><button className="btn btn-outline btn-small" onClick={()=>loadLesson(l.id)}>Edit</button></div>)}
        <button className="btn btn-outline" onClick={()=>{if(confirm("မူလ Lessons များသို့ ပြန်ထားမလား?")){saveCourse(DEFAULT_LESSONS);loadLesson(1);setNotice("Default Lessons ပြန်ထားပြီးပါပြီ။");}}}>Reset Default Lessons</button>
      </div>
      <form className="content-card" onSubmit={saveLesson}><div className="eyebrow">LESSON EDITOR</div><h2><Save size={19}/> သင်ခန်းစာ ပြင်ဆင်ရန်</h2>
        <label>Lesson Number</label><select value={id} onChange={e=>loadLesson(e.target.value)}>{Array.from({length:10},(_,i)=><option value={i+1} key={i}>Lesson {i+1}</option>)}</select>
        <label>Title</label><input value={title} onChange={e=>setTitle(e.target.value)} required/>
        <label>Subtitle</label><input value={subtitle} onChange={e=>setSubtitle(e.target.value)} required/>
        <label>Explanation</label><textarea className="admin-textarea" value={body} onChange={e=>setBody(e.target.value)} required/>
        <label>SQL Code</label><textarea className="admin-textarea" value={code} onChange={e=>setCode(e.target.value)} required/>
        <button className="btn btn-primary" type="submit"><Save size={16}/> Save Lesson</button>
      </form>
    </div>}
    {tab==="content" && <div className="admin-grid">
      <form className="content-card" onSubmit={addContent}><div className="eyebrow">CONTENT MANAGEMENT</div><h2><Plus size={20}/> Content အသစ်ထည့်ရန်</h2><label>Title</label><input value={extraTitle} onChange={e=>setExtraTitle(e.target.value)} required/><label>Body</label><textarea className="admin-textarea" value={extraBody} onChange={e=>setExtraBody(e.target.value)} required/><button className="btn btn-primary" type="submit"><Save size={16}/> Save Content</button></form>
      <div className="content-card"><div className="eyebrow">SAVED CONTENT</div><h2>Content List</h2>{content.length===0?<p className="muted">Content မရှိသေးပါ။</p>:content.map(c=><div className="admin-record" key={c.id}><div><b>{c.title}</b><span>{c.body}</span></div><button className="icon-btn danger" onClick={()=>{if(confirm("ဖျက်မလား?"))saveContent(content.filter(x=>x.id!==c.id));}}><Trash2 size={16}/></button></div>)}</div>
    </div>}
    {tab==="backup" && <div className="content-card settings-card"><div className="eyebrow">LOCAL DATA</div><h2>Backup & Restore</h2><p className="muted">သင်ခန်းစာများနှင့် Custom Content များကို JSON ဖိုင်အဖြစ် Backup ပြုလုပ်နိုင်သည်။</p><div className="detail-actions"><button className="btn btn-primary" onClick={backup}><Save size={16}/> Backup Download</button><label className="btn btn-outline file-label">Restore Backup<input hidden type="file" accept="application/json" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;try{const d=JSON.parse(await f.text());if(Array.isArray(d.lessons))saveCourse(d.lessons);if(Array.isArray(d.content))saveContent(d.content);setNotice("Backup Restore အောင်မြင်ပါသည်။");}catch{setNotice("Backup ဖိုင် မမှန်ကန်ပါ။");}}}/></label><button className="btn btn-outline" onClick={()=>{if(confirm("Admin PIN ကို reset လုပ်မလား?")){localStorage.removeItem(LOCAL_ADMIN_KEY);localStorage.removeItem(LOCAL_ADMIN_SESSION);setConfigured(false);setLogged(false);}}}>Reset Admin PIN</button></div><div className="warning-box">Browser data ရှင်းလင်းပါက Local Storage ထဲရှိ Data များ ပျောက်နိုင်သည်။ Data များသည် အခြား Device များနှင့် အလိုအလျောက် Sync မဖြစ်ပါ။</div></div>}
  </>;
}
function Empty({title}) { return <div className="content-card empty-page"><Database size={28}/><h2>{title}</h2><NavLink to="/lessons" className="btn btn-primary">သင်ခန်းစာများသို့</NavLink></div>; }

export default function App() {
  const user = localStorage.getItem(LOCAL_ADMIN_SESSION) === "yes" ? { email: "Local Admin" } : null;
  return <Shell user={user}><Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/lessons" element={<LessonsPage/>}/>
    <Route path="/lessons/:id" element={<LessonDetail/>}/>
    <Route path="/training" element={<TrainingPage/>}/>
    <Route path="/examples" element={<ExamplesPage/>}/>
    <Route path="/usage" element={<UsagePage/>}/>
    <Route path="/websites" element={<WebsitesPage/>}/>
    <Route path="/about" element={<AboutPage/>}/>
    <Route path="/admin" element={<AdminPage/>}/>
    <Route path="*" element={<Empty title="စာမျက်နှာ မတွေ့ပါ"/>}/>
  </Routes></Shell>;
}
