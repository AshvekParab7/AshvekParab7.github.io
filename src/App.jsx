import React,{useState,useEffect,useRef} from "react";
import {Trophy,Rocket,Medal,GraduationCap,Play,FileText,Copy,ChevronRight,ArrowUpRight,Github,Linkedin,Share2,Check,Code2,Layers,BrainCircuit,Cpu} from "lucide-react";
import {projectsData} from "./data/projects.js";
const RESUME=import.meta.env.BASE_URL+"Ashvek_Parab_Resume.pdf";
const MAIL="Ashvekparab2006@gmail.com", GH="https://github.com/AshvekParab7", LI="https://www.linkedin.com/in/ashvek-parab";

const card="rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md";
const btn="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition duration-150 ";
const pri=btn+"bg-orange-500 text-black hover:bg-orange-400", sec=btn+"border border-white/10 hover:bg-white/10";
const Chip=({t})=><span className="font-mono text-xs rounded-md border border-white/10 px-2 py-1 text-zinc-300">{t}</span>;
const Ext=({href,label,children,className})=><a href={href} target="_blank" rel="noreferrer" aria-label={label} className={className}>{children}</a>;
const H=({children})=><h2 className="text-2xl font-bold tracking-tight mb-5">{children}</h2>;

function App(){
 const find=s=>projectsData.find(p=>p.slug===s);
 const fromUrl=()=>{try{return find(new URLSearchParams(window.location.search).get("project"))||find(window.location.hash.slice(1))}catch(e){}};
 const [slug,setSlug]=useState(()=>(fromUrl()||projectsData[0]).slug);
 const [cat,setCat]=useState("All");
 const [toast,setToast]=useState("");
 const timer=useRef();
 const say=m=>{setToast(m);clearTimeout(timer.current);timer.current=setTimeout(()=>setToast(""),2500)};
 const toStudio=()=>document.getElementById("studio").scrollIntoView({behavior:"smooth"});
 useEffect(()=>{
  const go=()=>{const p=fromUrl();if(p){setSlug(p.slug);setCat("All");setTimeout(toStudio,150)}};
  go();addEventListener("hashchange",go);return()=>removeEventListener("hashchange",go)},[]);
 const pick=s=>{setSlug(s);try{window.history.replaceState(null,"","?project="+s+"#studio")}catch(e){}};
 const filter=c=>{setCat(c);const l=projectsData.filter(p=>c==="All"||p.cats.includes(c));if(!l.some(p=>p.slug===slug))pick(l[0].slug)};
 const copy=async(text,msg)=>{
  try{await navigator.clipboard.writeText(text);say(msg);return}catch(e){}
  try{const t=document.createElement("textarea");t.value=text;document.body.appendChild(t);t.select();const ok=document.execCommand("copy");t.remove();if(ok){say(msg);return}}catch(e){}
  say("Copy blocked: "+text)};
 const resume=(c,children)=><a href={RESUME} target="_blank" rel="noreferrer" className={c}>{children}</a>;
 const list=projectsData.filter(p=>cat==="All"||p.cats.includes(cat));
 const p=find(slug);
 const jump=id=>document.getElementById(id).scrollIntoView({behavior:"smooth"});
 const nav=[["studio","Demo Studio"],["experience","Experience"],["achievements","Achievements"],["skills","Skills"]];
 const socials=<React.Fragment><Ext href={GH} label="GitHub" className="p-2 text-zinc-400 hover:text-white"><Github size={18}/></Ext><Ext href={LI} label="LinkedIn" className="p-2 text-zinc-400 hover:text-white"><Linkedin size={18}/></Ext></React.Fragment>;

 return <React.Fragment>
 <header className="sticky top-0 z-20 border-b border-white/10 bg-[#09090B]/80 backdrop-blur-md">
  <div className="wrap flex flex-wrap items-center justify-between py-3 gap-y-2">
   <b className="tracking-tight">ASHVEK<span className="text-orange-500">.</span></b>
   <nav className="order-3 md:order-none w-full md:w-auto flex gap-5 overflow-x-auto text-sm text-zinc-400">{nav.map(([i,t])=><button key={i} onClick={()=>jump(i)} className="whitespace-nowrap hover:text-white">{t}</button>)}</nav>
   <div className="flex items-center gap-1">{socials}{resume(pri,"Resume PDF")}</div>
  </div>
 </header>
 <main className="wrap">
  <section className="py-14 md:py-20">
   <p className="inline-flex items-center gap-2 text-sm text-zinc-300 rounded-full border border-white/10 px-3 py-1"><span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"/>Open for Engineering Internships</p>
   <h1 className="mt-5 text-5xl md:text-7xl font-extrabold tracking-tighter">Ashvek Parab</h1>
   <p className="mt-4 max-w-2xl text-xl md:text-2xl text-zinc-300">Building production AI systems, full-stack products, and autonomous IoT hardware.</p>
   <p className="mt-3 text-zinc-500">Computer Engineering (9.8+ CGPA), Morjim, Goa, India</p>
   <div className="mt-7 flex flex-wrap gap-3">
    <button onClick={toStudio} className={pri}><Play size={15}/>Launch Demo Studio</button>
    {resume(sec,<React.Fragment><FileText size={15}/>View Resume</React.Fragment>)}
    <button onClick={()=>copy(MAIL,"Email copied")} className={sec}><Copy size={15}/>Copy Email</button>
   </div>
   <div className={card+" mt-12 grid grid-cols-2 lg:grid-cols-4"}>
    {[[Trophy,"IBM SkillsBuild AI Hackathon","National Finalist and 2nd Place Regional"],[Rocket,"NASA Space Apps Challenge","Global Nominee"],[Medal,"4× 1st Place Hackathon Winner","Across AI, IoT and SIH Hardware"],[GraduationCap,"9.8+ CGPA","B.E. Computer Engineering"]].map(([I,t,d])=>
     <div key={t} className="p-4 md:p-5"><I size={18} className="text-orange-500"/><p className="mt-3 font-semibold text-sm md:text-base">{t}</p><p className="text-xs text-zinc-400 mt-1">{d}</p></div>)}
   </div>
  </section>

  <section id="studio" className="scroll-mt-28 md:scroll-mt-20 py-8">
   <H>Demo Studio</H>
   <div className="flex flex-wrap items-center gap-2 mb-4">
    {["All","AI / ML","Full-Stack","IoT & Hardware"].map(c=><button key={c} aria-pressed={cat===c} onClick={()=>filter(c)} className={btn+(cat===c?"bg-white text-black":"border border-white/10 text-zinc-400 hover:text-white")}>{c}</button>)}
    <span className="ml-auto font-mono text-xs text-zinc-500">{list.length} projects</span>
   </div>
   <div className="grid lg:grid-cols-[3fr_7fr] gap-4">
    <div className="min-w-0 flex lg:flex-col gap-2 overflow-x-auto pb-2">
     {list.map(q=><button key={q.slug} aria-current={q.slug===slug} onClick={()=>pick(q.slug)} className="relative shrink-0 w-56 lg:w-full text-left rounded-xl border border-white/10 px-4 py-3 hover:bg-white/[0.04]">
      <span className={"absolute inset-0 rounded-xl border transition-colors duration-200 "+(q.slug===slug?"border-orange-500 bg-orange-500/10":"border-transparent")}/>
      <span className="relative flex justify-between gap-2"><b className="text-sm truncate">{q.name}</b><span title={q.award} className="mt-1.5 w-2 h-2 shrink-0 rounded-full bg-orange-500"/></span>
      <span className="relative block text-xs text-zinc-500">{q.sub}</span></button>)}
    </div>
    <article key={slug} className={card+" fade min-w-0 overflow-hidden"}>
     <div className="sm:aspect-video border-b border-white/10">
      {p.videoUrl?<video className="w-full h-full bg-black" controls playsInline preload="metadata" src={p.videoUrl} poster={p.posterUrl||undefined}/>:
      <div className="grid-bg h-full min-h-[240px] flex flex-col items-center justify-center gap-5 p-5 text-center">
       <p className="text-3xl md:text-4xl font-extrabold tracking-tight">{p.name}</p>
       {p.flow.length>0&&<div className="flex flex-wrap justify-center items-center gap-2">{p.flow.map((f,i)=><React.Fragment key={f}>{i>0&&<ChevronRight size={14} className="text-orange-500"/>}<span className="font-mono text-xs rounded-lg border border-white/15 bg-[#111114] px-3 py-2">{f}</span></React.Fragment>)}</div>}
       <p className="text-sm text-zinc-400">{p.liveUrl?"Try the live app or read the code on GitHub.":p.githubUrl?"Explore the code on GitHub.":p.award}</p>
      </div>}
     </div>
     <div className="p-5 md:p-6 space-y-5">
      <div className="flex flex-wrap items-center gap-3">
       <h3 className="text-xl font-bold">{p.name}</h3>
       <span className="text-xs rounded-full bg-orange-500/10 text-orange-400 px-3 py-1">{p.award}</span>
       <div className="flex flex-wrap gap-2 md:ml-auto">
        {p.liveUrl&&<Ext href={p.liveUrl} className={pri}>Live Demo<ArrowUpRight size={15}/></Ext>}
        {p.githubUrl&&<Ext href={p.githubUrl} className={sec}><Github size={15}/>GitHub</Ext>}
        <button className={sec} onClick={()=>copy(window.location.origin+window.location.pathname+"?project="+p.slug+"#studio","Link copied!")}><Share2 size={15}/>Share Project</button>
       </div>
      </div>
      {p.overview&&<p className="text-zinc-300 max-w-2xl">{p.overview}</p>}
      {p.highlights.length>0&&<div><h4 className="font-semibold text-sm mb-2">Core engineering highlights</h4><ul className="space-y-2">{p.highlights.map(h=><li key={h} className="flex gap-2 text-sm text-zinc-400"><Check size={16} className="shrink-0 text-orange-500"/>{h}</li>)}</ul></div>}
      <div className="flex flex-wrap gap-2">{p.stack.map(t=><Chip key={t} t={t}/>)}</div>
     </div>
    </article>
   </div>
  </section>

  <div className="grid md:grid-cols-2 gap-8 py-14">
   <section id="experience" className="scroll-mt-28"><H>Experience</H>
    <div className={card+" p-6"}><h3 className="font-semibold">Freelance Full-Stack Developer</h3><p className="text-sm text-orange-400 mt-1">Sheshank Transport Business, Remote / Goa</p>
     <p className="mt-4 text-sm text-zinc-400">Built and deployed a production vehicle catalog and customer inquiry platform with React, Tailwind CSS, Supabase and Vercel.</p>
     <p className="mt-3 text-sm text-zinc-400">Developed a secure admin portal for real-time inventory management, replacing manual catalog updates and streamlining client operations.</p></div>
    <div className={card+" p-6 mt-4"}><h3 className="font-semibold">B.E. in Computer Engineering</h3><p className="text-sm text-zinc-400 mt-1">Agnel Institute of Engineering and Management, Assagao, Goa. 2024 to 2028. CGPA 9.8+ / 10.</p></div>
   </section>
   <section id="achievements" className="scroll-mt-28"><H>Honors and hackathons</H>
    <ol className="border-l border-white/10">{[["National Finalist, Bangalore","IBM SkillsBuild AI Hackathon 2026, UDAAN"],["2nd Place Regional, Pune","IBM SkillsBuild AI Hackathon 2026, RISE"],["Global Nominee, Panaji","NASA Space Apps Challenge 2026, ECHO"],["2nd Place and college incubation","St. Xavier’s Startup Pitch 2026, SEROS"],["1st Place","Techyothon ’26, SEROS"],["1st Place","Hackwarz 2K26, MindGuard"],["1st Place","Solo Open Innovation 2026, FloodVision"],["1st Place","SIH 2026 Hardware Internal Round, GreenLoop"],["3rd Place","SIH 2026 Software Internal Round, Sahyog Work"]].map(([a,b])=>
     <li key={b+a} className="relative pl-5 pb-4"><span className="absolute -left-1 top-2 w-2 h-2 rounded-full bg-orange-500"/><p className="text-sm font-semibold">{a}</p><p className="text-sm text-zinc-500">{b}</p></li>)}</ol>
   </section>
  </div>

  <section id="skills" className="scroll-mt-28 py-6"><H>Tech stack</H>
   <div className="grid md:grid-cols-2 gap-3">{[[Code2,"Languages","Python,C++,TypeScript,JavaScript,SQL,Java,C"],[Layers,"Web and mobile frameworks","React,React Native (Expo),Django,Django REST Framework,Node.js,Tailwind CSS,Three.js,Vite"],[BrainCircuit,"AI, ML and computer vision","Gemini API,OpenAI API,LangChain,RAG,YOLOv8,OpenCV,scikit-learn,Pandas,NumPy,Ollama"],[Cpu,"Cloud, databases and IoT hardware","PostgreSQL,Supabase,Firebase,MongoDB,MySQL,Vercel,ESP32,Arduino,Git,GitHub"]].map(([I,t,s])=>
    <div key={t} className={card+" p-5"}><h3 className="flex items-center gap-2 font-semibold mb-4"><I size={17} className="text-orange-500"/>{t}</h3><div className="flex flex-wrap gap-2">{s.split(",").map(x=><Chip key={x} t={x}/>)}</div></div>)}</div>
  </section>

  <footer className="mt-16 border-t border-white/10 py-14 text-center">
   <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Building something ambitious? Let’s talk.</h2>
   <button onClick={()=>copy(MAIL,"Email copied")} className={pri+" mt-6 max-w-full break-all"}><Copy size={15}/>{MAIL}</button>
   <p className="mt-4 text-sm text-zinc-500">Morjim, Goa, India</p>
   <div className="mt-3 flex justify-center items-center gap-2">{socials}{resume(sec,"Resume PDF")}</div>
  </footer>
 </main>
 <div role="status" className="fixed inset-x-0 bottom-6 z-30 flex justify-center px-4 pointer-events-none">{toast&&<div className="fade rounded-full bg-white text-black text-sm px-4 py-2">{toast}</div>}</div>
 </React.Fragment>
}
export default App;
