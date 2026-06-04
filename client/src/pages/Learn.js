import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const GRADES = [
  { id:"c1",  label:"Class 1–5",  emoji:"🏫", subjects:["Mathematics","English","Environmental Science","Hindi","General Awareness","Art & Craft"] },
  { id:"c6",  label:"Class 6",    emoji:"📗", subjects:["Mathematics","Science","English","Hindi","Social Science","Sanskrit"] },
  { id:"c7",  label:"Class 7",    emoji:"📘", subjects:["Mathematics","Science","English","Hindi","Social Science","Sanskrit/French"] },
  { id:"c8",  label:"Class 8",    emoji:"📙", subjects:["Mathematics","Science","English","Hindi","Social Science","Computer Science"] },
  { id:"c9",  label:"Class 9",    emoji:"📕", subjects:["Mathematics","Physics","Chemistry","Biology","English","Hindi","Social Science","Computer Science"] },
  { id:"c10", label:"Class 10",   emoji:"🏆", subjects:["Mathematics","Physics","Chemistry","Biology","English","Hindi","Social Science","Computer Applications"] },
  { id:"c11", label:"Class 11",   emoji:"🔬", subjects:["Physics","Chemistry","Mathematics","Biology","English","Accountancy","Economics","Business Studies","History","Political Science","Computer Science"] },
  { id:"c12", label:"Class 12",   emoji:"🎓", subjects:["Physics","Chemistry","Mathematics","Biology","English","Accountancy","Economics","Business Studies","History","Computer Science","Physical Education"] },
  { id:"jee", label:"JEE",        emoji:"⚛️", subjects:["Physics","Chemistry","Mathematics","PYQ Analysis","Mock Tests","DPP Practice"] },
  { id:"neet",label:"NEET",       emoji:"⚕️", subjects:["Biology","Physics","Chemistry","Botany","Zoology","PYQ Analysis"] },
  { id:"ib",  label:"IB/IGCSE",   emoji:"🌍", subjects:["IB Mathematics","IB Physics","IB Chemistry","IB Biology","IGCSE English","IB Economics","IB Computer Science"] },
  { id:"found",label:"Foundation",emoji:"🌱", subjects:["Mathematics","Science","Mental Aptitude","Olympiad Prep","Reasoning"] },
];

// Free study materials mapped by class id
const FREE_MATERIALS = {
  c1:   [
    { icon:"📝", title:"English Phonics Workbook",      tag:"FREE", meta:"PDF · 24 pages" },
    { icon:"🔢", title:"Maths Activity Sheets Class 1–5",tag:"FREE", meta:"PDF · 30 sheets" },
    { icon:"🌿", title:"EVS Activity Book",              tag:"FREE", meta:"PDF · 18 pages" },
  ],
  c6:   [
    { icon:"📝", title:"Maths Class 6 — Chapter Notes",   tag:"FREE", meta:"PDF · 55 pages" },
    { icon:"📖", title:"NCERT Science Class 6 Solutions",  tag:"FREE", meta:"PDF · 48 pages" },
    { icon:"🔢", title:"Maths Formulae Sheet Class 6",     tag:"FREE", meta:"PDF · 4 pages"  },
  ],
  c7:   [
    { icon:"📝", title:"Maths Class 7 — Full Notes",       tag:"FREE", meta:"PDF · 62 pages" },
    { icon:"📖", title:"NCERT Science Class 7 Solutions",  tag:"FREE", meta:"PDF · 52 pages" },
    { icon:"🌏", title:"Social Science Mind Maps Class 7", tag:"FREE", meta:"PDF · 8 maps"   },
  ],
  c8:   [
    { icon:"📝", title:"Maths Class 8 — Chapter Notes",   tag:"FREE", meta:"PDF · 68 pages" },
    { icon:"📖", title:"NCERT Science Class 8 Solutions", tag:"FREE", meta:"PDF · 60 pages" },
    { icon:"💻", title:"Computer Science Notes Class 8",  tag:"FREE", meta:"PDF · 32 pages" },
  ],
  c9:   [
    { icon:"📝", title:"Maths Class 9 — Full Notes",         tag:"FREE",    meta:"PDF · 88 pages"  },
    { icon:"📋", title:"CBSE Class 9 Sample Papers 2024",     tag:"FREE",    meta:"PDF · 5 papers"  },
    { icon:"🔢", title:"Science Formula Sheet Class 9",       tag:"FREE",    meta:"PDF · 6 pages"   },
    { icon:"🧠", title:"SST Mind Maps Class 9",               tag:"FREE",    meta:"PDF · 10 maps"   },
    { icon:"📋", title:"Class 9 DPP Practice Sheets",         tag:"PREMIUM", meta:"PDF · 200 Qs"    },
  ],
  c10:  [
    { icon:"📝", title:"Maths Class 10 — Full Notes",         tag:"FREE",    meta:"PDF · 148 pages" },
    { icon:"📋", title:"CBSE Board Papers 2015–2024",          tag:"FREE",    meta:"PDF · 10 papers" },
    { icon:"🔢", title:"Maths Formulae Sheet Class 10",        tag:"FREE",    meta:"PDF · 6 pages"   },
    { icon:"🗺️", title:"History Mind Maps Class 10 SST",       tag:"FREE",    meta:"PDF · 5 maps"    },
    { icon:"🧪", title:"Science Formula Sheet Class 10",       tag:"FREE",    meta:"PDF · 8 pages"   },
    { icon:"📋", title:"10 Full Mock Test Papers Class 10",    tag:"PREMIUM", meta:"PDF · 10 papers" },
  ],
  c11:  [
    { icon:"⚡", title:"Physics Class 11 — Full Notes",        tag:"FREE",    meta:"PDF · 160 pages" },
    { icon:"🧪", title:"Chemistry Class 11 NCERT Solutions",   tag:"FREE",    meta:"PDF · 14 chapters"},
    { icon:"🔢", title:"Maths Formulae Sheet Class 11",        tag:"FREE",    meta:"PDF · 8 pages"   },
    { icon:"📊", title:"Accountancy Class 11 Notes",           tag:"FREE",    meta:"PDF · 80 pages"  },
    { icon:"🧠", title:"Physics Mind Maps Class 11",           tag:"PREMIUM", meta:"PDF · 30 maps"   },
  ],
  c12:  [
    { icon:"⚡", title:"Physics Formula Sheet Class 12",       tag:"FREE",    meta:"PDF · 8 pages"   },
    { icon:"🌱", title:"Biology Notes Class 12 Full Syllabus", tag:"FREE",    meta:"PDF · 16 chapters"},
    { icon:"📋", title:"CBSE Board Papers 2018–2024 Class 12", tag:"FREE",    meta:"PDF · 7 papers"  },
    { icon:"🧠", title:"Biology Mind Maps — NEET",             tag:"PREMIUM", meta:"PDF · 60 maps"   },
    { icon:"📊", title:"Accountancy Class 12 Notes",           tag:"FREE",    meta:"PDF · 90 pages"  },
    { icon:"📋", title:"8 Full Mock Tests Class 12",           tag:"PREMIUM", meta:"PDF · 8 papers"  },
  ],
  jee:  [
    { icon:"📋", title:"JEE Mains PYQ 2018–2024",              tag:"PREMIUM", meta:"PDF · 7 years"   },
    { icon:"🔢", title:"JEE Maths Formulae Master Sheet",      tag:"FREE",    meta:"PDF · 12 pages"  },
    { icon:"⚡", title:"JEE Physics Short Notes",              tag:"FREE",    meta:"PDF · 80 pages"  },
    { icon:"🧪", title:"JEE Chemistry Reaction Charts",        tag:"FREE",    meta:"PDF · 20 pages"  },
    { icon:"📋", title:"JEE Advanced PYQ 2015–2024",           tag:"PREMIUM", meta:"PDF · 10 papers" },
  ],
  neet: [
    { icon:"🌱", title:"Biology Mind Maps — NEET",             tag:"PREMIUM", meta:"PDF · 60 maps"   },
    { icon:"📋", title:"NEET PYQ 2018–2024",                   tag:"PREMIUM", meta:"PDF · 7 papers"  },
    { icon:"🧪", title:"NEET Chemistry Short Notes",           tag:"FREE",    meta:"PDF · 72 pages"  },
    { icon:"⚡", title:"NEET Physics Formula Sheet",           tag:"FREE",    meta:"PDF · 10 pages"  },
    { icon:"🌱", title:"Botany & Zoology Quick Revision",      tag:"FREE",    meta:"PDF · 40 pages"  },
  ],
  ib:   [
    { icon:"🔢", title:"IB Maths AA & AI Formula Booklet",     tag:"FREE",    meta:"PDF · 18 pages"  },
    { icon:"⚡", title:"IB Physics Data Booklet",              tag:"FREE",    meta:"PDF · 12 pages"  },
    { icon:"📚", title:"IGCSE English Past Papers 2020–2024",  tag:"PREMIUM", meta:"PDF · 5 years"   },
    { icon:"💹", title:"IB Economics Revision Notes",          tag:"FREE",    meta:"PDF · 60 pages"  },
  ],
  found:[
    { icon:"🔢", title:"Aptitude Shortcut Tricks PDF",         tag:"FREE",    meta:"PDF · 40 pages"  },
    { icon:"🏆", title:"Olympiad Sample Papers (IMO/NSO)",     tag:"FREE",    meta:"PDF · 10 papers" },
    { icon:"🧠", title:"Reasoning & Logical Thinking Workbook",tag:"FREE",    meta:"PDF · 55 pages"  },
  ],
};

// English subject card links to dedicated English grammar page
const SUBJ_ICON = { Mathematics:"🔢", Physics:"⚡", Chemistry:"🧪", Biology:"🌱", English:"📚", Hindi:"🇮🇳", "Social Science":"🌏", "Computer Science":"💻", Economics:"💹", Accountancy:"📊", History:"🏛️", Sanskrit:"🕉️" };

export default function Learn() {
  const [active, setActive] = useState("c1");
  const grade     = GRADES.find(g => g.id === active);
  const materials = FREE_MATERIALS[active] || [];

  const dlMaterial = (title, tag) => {
    if (tag === "PREMIUM") {
      toast("🔒 Premium plan required. See Pricing →");
    } else {
      toast.success(`✓ "${title}" download started!`);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>🎓 Class 1 to JEE/NEET</div>
        <h1 style={{color:"#fff",marginBottom:".7rem"}}>Browse <em style={{color:"#c9a84c"}}>All Classes</em></h1>
        <p style={{color:"#8a9bb5",fontSize:".95rem"}}>Select your class, explore subjects and download free study materials.</p>
      </section>

      <section style={{padding:"3rem 4%",display:"grid",gridTemplateColumns:"220px 1fr",gap:"2rem",alignItems:"start"}}>
        {/* Sidebar */}
        <div style={{background:"#111a2e",border:"1px solid rgba(255,255,255,.07)",borderRadius:14,padding:"1.2rem",position:"sticky",top:80}}>
          <h3 style={{fontSize:".95rem",color:"#fff",marginBottom:"1rem"}}>Your Class</h3>
          {GRADES.map(g => (
            <div key={g.id} onClick={() => setActive(g.id)}
              style={{padding:".55rem .8rem",borderRadius:8,fontSize:".84rem",color: g.id===active?"#c9a84c":"#8a9bb5",cursor:"pointer",display:"flex",alignItems:"center",gap:".5rem",marginBottom:".2rem",background: g.id===active?"rgba(201,168,76,.12)":"transparent",transition:"all .2s"}}>
              {g.emoji} {g.label}
            </div>
          ))}
        </div>

        {/* Content */}
        <div>
          <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:".4rem"}}>{grade.emoji} {grade.label}</h2>
          <p style={{color:"#8a9bb5",fontSize:".88rem",marginBottom:"1.5rem"}}>Select a subject to find expert tutors and study materials.</p>

          {/* ── Subjects grid ── */}
          <div className="grid-auto" style={{marginBottom:"2.5rem"}}>
            {grade.subjects.map(s => (
              <div key={s} className="card" style={{cursor:"pointer"}}>
                <div style={{fontSize:"1.6rem",marginBottom:".7rem"}}>{SUBJ_ICON[s] || "📖"}</div>
                <h3 style={{fontSize:"1rem",color:"#fff",marginBottom:".3rem"}}>{s}</h3>
                <p style={{fontSize:".78rem",color:"#8a9bb5",marginBottom:".8rem"}}>Live sessions · Notes · MCQs · Past papers</p>
                <div style={{height:4,background:"rgba(255,255,255,.08)",borderRadius:50,overflow:"hidden"}}>
                  <div style={{height:"100%",width:"0%",background:"linear-gradient(90deg,#c9a84c,#e8c96a)",borderRadius:50}}/>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:".8rem"}}>
                  <span style={{fontSize:".72rem",color:"#8a9bb5"}}>Not started</span>
                  <div style={{display:"flex",gap:".5rem"}}>
                  {s==="English" && <Link to="/english" style={{fontSize:".72rem",color:"#4a9eff",fontWeight:700}}>Grammar →</Link>}
                  <Link to="/book-tutor" style={{fontSize:".72rem",color:"#c9a84c",fontWeight:700}}>Tutor →</Link>
                </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Free Study Material ── */}
          {materials.length > 0 && (
            <div style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.07)",borderRadius:16,padding:"1.6rem"}}>
              {/* Header */}
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:".8rem",marginBottom:"1.3rem"}}>
                <div>
                  <div style={{fontSize:".7rem",letterSpacing:".12em",textTransform:"uppercase",color:"#c9a84c",fontWeight:700,marginBottom:".3rem"}}>📚 Free Study Material</div>
                  <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.15rem",color:"#fff"}}>
                    Download Resources for {grade.label}
                  </h3>
                </div>
                <Link to="/study-material" style={{fontSize:".8rem",color:"#c9a84c",fontWeight:700,display:"flex",alignItems:"center",gap:".3rem",border:"1px solid rgba(201,168,76,.3)",padding:".38rem .9rem",borderRadius:50,background:"rgba(201,168,76,.06)"}}>
                  View All Materials →
                </Link>
              </div>

              {/* Material cards */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:"1rem"}}>
                {materials.map((m, i) => (
                  <div key={i} style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"1.1rem",display:"flex",flexDirection:"column",gap:".5rem",transition:"border-color .2s"}}
                    onMouseOver={e=>e.currentTarget.style.borderColor="rgba(201,168,76,.3)"}
                    onMouseOut={e=>e.currentTarget.style.borderColor="rgba(255,255,255,.07)"}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <span style={{fontSize:"1.5rem"}}>{m.icon}</span>
                      <span style={{fontSize:".65rem",padding:".15rem .55rem",borderRadius:50,fontWeight:800,
                        background: m.tag==="FREE"?"rgba(78,203,113,.12)":"rgba(201,168,76,.12)",
                        color:      m.tag==="FREE"?"#4ecb71":"#c9a84c",
                        border:     m.tag==="FREE"?"1px solid rgba(78,203,113,.25)":"1px solid rgba(201,168,76,.25)"}}>
                        {m.tag}
                      </span>
                    </div>
                    <div style={{fontSize:".84rem",fontWeight:700,color:"#fff",lineHeight:1.35}}>{m.title}</div>
                    <div style={{fontSize:".72rem",color:"#8a9bb5"}}>{m.meta}</div>
                    <button onClick={() => dlMaterial(m.title, m.tag)}
                      style={{marginTop:"auto",background: m.tag==="FREE"?"rgba(201,168,76,.12)":"rgba(255,255,255,.05)",border:`1px solid ${m.tag==="FREE"?"rgba(201,168,76,.3)":"rgba(255,255,255,.1)"}`,color: m.tag==="FREE"?"#c9a84c":"#8a9bb5",fontSize:".76rem",fontWeight:700,padding:".38rem .8rem",borderRadius:50,cursor:"pointer",width:"100%",transition:"background .2s"}}>
                      {m.tag==="FREE"?"⬇ Download Free":"🔒 Premium Only"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <style>{`@media(max-width:768px){section[style*="grid"]{grid-template-columns:1fr!important}div[style*="sticky"]{position:static!important}}`}</style>
      </section>
    </div>
  );
}
