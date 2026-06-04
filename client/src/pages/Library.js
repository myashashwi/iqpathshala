import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const SECTIONS = [
  { id:"ncert",   icon:"📗", title:"NCERT Books",     count:"234 Books",   desc:"Class 1–12, all subjects, official PDFs" },
  { id:"notes",   icon:"📝", title:"Study Notes",     count:"1,200+ Notes", desc:"Handwritten + typed by top tutors" },
  { id:"videos",  icon:"🎬", title:"Video Lessons",   count:"500+ Videos", desc:"Concept explanations by expert tutors" },
  { id:"papers",  icon:"📋", title:"Past Papers",     count:"300+ Papers", desc:"CBSE, ICSE, JEE, NEET official papers" },
  { id:"formula", icon:"🔢", title:"Formula Sheets",  count:"80+ Sheets",  desc:"Quick revision — all subjects & levels" },
  { id:"quiz",    icon:"🧠", title:"MCQ Bank",        count:"50,000+ Qs",  desc:"Practice questions with instant answers" },
];

const NCERT_BOOKS = [
  { title:"Maths Textbook Class 10",  icon:"🔢", meta:"NCERT · 2024 · 380 pages" },
  { title:"Physics Class 12 Part 1",  icon:"⚡", meta:"NCERT · 2024 · 290 pages" },
  { title:"Chemistry Class 11",       icon:"🧪", meta:"NCERT · 2024 · 340 pages" },
  { title:"Biology Class 12",         icon:"🌱", meta:"NCERT · 2024 · 320 pages" },
  { title:"History Class 10",         icon:"🌏", meta:"NCERT · 2024 · 210 pages" },
  { title:"Accountancy Class 12",     icon:"📊", meta:"NCERT · 2024 · 280 pages" },
];

const NOTES_LIST = [
  { title:"Maths Class 10 Full Notes",        icon:"📝", meta:"PDF · 148 pages" },
  { title:"Physics Class 12 Short Notes",     icon:"⚡", meta:"PDF · 80 pages"  },
  { title:"Chemistry Organic Notes",          icon:"🧪", meta:"PDF · 72 pages"  },
  { title:"Biology Class 12 Full Syllabus",   icon:"🌱", meta:"PDF · 16 chapters"},
];

const PAPERS_LIST = [
  { title:"CBSE Class 10 Board Papers 2015–2024", icon:"📋", meta:"10 papers" },
  { title:"CBSE Class 12 Board Papers 2018–2024", icon:"📋", meta:"7 papers"  },
  { title:"JEE Mains PYQ 2018–2024",              icon:"⚛️", meta:"7 years"   },
  { title:"NEET PYQ 2018–2024",                   icon:"⚕️", meta:"7 years"   },
];

export default function Library() {
  const [active, setActive] = useState(null);

  // openSection toggles a section open/closed
  const openSection = (id) => {
    if (id === "quiz") { window.location.href = "/quiz"; return; }
    setActive(a => a === id ? null : id);
  };

  const dl = (name) => toast.success(`✓ "${name}" download started!`);

  const renderList = (items) => (
    <div className="grid-auto" style={{marginTop:"1.2rem"}}>
      {items.map(b => (
        <div key={b.title} className="card" style={{textAlign:"center"}}>
          <div style={{fontSize:"1.8rem",marginBottom:".5rem"}}>{b.icon}</div>
          <h3 style={{color:"#fff",fontSize:".95rem",fontFamily:"'Playfair Display',serif",marginBottom:".3rem"}}>{b.title}</h3>
          <p style={{fontSize:".76rem",color:"#8a9bb5",marginBottom:".8rem"}}>{b.meta}</p>
          <button onClick={() => dl(b.title)}
            style={{background:"rgba(201,168,76,.12)",border:"1px solid rgba(201,168,76,.35)",color:"#c9a84c",fontSize:".78rem",fontWeight:700,padding:".4rem .9rem",borderRadius:50,cursor:"pointer"}}>
            ⬇ Download Free
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>📖 100% Free Resources</div>
        <h1 style={{color:"#fff",marginBottom:".6rem"}}>Free <em style={{color:"#c9a84c"}}>Learning Library</em></h1>
        <p style={{color:"#8a9bb5"}}>Textbooks, notes, videos and practice papers — completely free for all students.</p>
      </section>

      <section className="sec">
        {/* Section cards */}
        <div className="grid-auto" style={{marginBottom:"3rem"}}>
          {SECTIONS.map(s => (
            <div key={s.id} className="card" style={{textAlign:"center",cursor:"pointer",border: active===s.id?"1.5px solid rgba(201,168,76,.35)":"1px solid rgba(255,255,255,.07)",background: active===s.id?"rgba(201,168,76,.06)":"#162038"}}
              onClick={() => openSection(s.id)}>
              <div style={{fontSize:"2.2rem",marginBottom:".7rem"}}>{s.icon}</div>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"1rem",color:"#fff",marginBottom:".3rem"}}>{s.title}</h3>
              <p style={{fontSize:".78rem",color:"#8a9bb5",marginBottom:".6rem"}}>{s.desc}</p>
              <div style={{color:"#4ecb71",fontSize:".72rem",fontWeight:700}}>{s.count} Free</div>
              {active===s.id && <div style={{color:"#c9a84c",fontSize:".75rem",marginTop:".4rem",fontWeight:700}}>▲ Collapse</div>}
            </div>
          ))}
        </div>

        {/* NCERT Books */}
        {active==="ncert" && (
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:"1rem"}}>
              📗 NCERT Books <span style={{fontSize:".85rem",fontWeight:400,color:"#8a9bb5"}}>— Class 1 to 12</span>
            </h2>
            {renderList(NCERT_BOOKS)}
          </div>
        )}

        {/* Notes */}
        {active==="notes" && (
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:"1rem"}}>
              📝 Study Notes <span style={{fontSize:".85rem",fontWeight:400,color:"#8a9bb5"}}>— 1,200+ Free Notes</span>
            </h2>
            {renderList(NOTES_LIST)}
            <div style={{textAlign:"center",marginTop:"1.5rem"}}>
              <Link to="/study-material" className="btn-gold" style={{fontSize:".85rem"}}>Browse All Study Material →</Link>
            </div>
          </div>
        )}

        {/* Past Papers */}
        {active==="papers" && (
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:"1rem"}}>
              📋 Past Papers <span style={{fontSize:".85rem",fontWeight:400,color:"#8a9bb5"}}>— 300+ Official Papers</span>
            </h2>
            {renderList(PAPERS_LIST)}
          </div>
        )}

        {/* Videos */}
        {active==="videos" && (
          <div style={{textAlign:"center",padding:"2rem"}}>
            <div style={{fontSize:"3rem",marginBottom:"1rem"}}>🎬</div>
            <h3 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:".5rem"}}>500+ Video Lessons</h3>
            <p style={{color:"#8a9bb5",marginBottom:"1.5rem"}}>Watch free concept videos from our expert tutors. Available inside each lesson.</p>
            <Link to="/lesson" className="btn-gold">▶ Watch a Lesson →</Link>
          </div>
        )}

        {/* Formula Sheets */}
        {active==="formula" && (
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:"1rem"}}>🔢 Formula Sheets</h2>
            {renderList([
              { title:"Physics Formula Sheet Class 12", icon:"⚡", meta:"PDF · 8 pages" },
              { title:"Maths Formulae Class 10",        icon:"🔢", meta:"PDF · 6 pages" },
              { title:"Chemistry Reactions Chart",      icon:"🧪", meta:"PDF · 5 pages" },
              { title:"JEE Maths Master Sheet",         icon:"📐", meta:"PDF · 12 pages"},
            ])}
          </div>
        )}

        {!active && (
          <div style={{textAlign:"center",padding:"1rem 0",color:"#8a9bb5",fontSize:".88rem"}}>
            👆 Click any category above to browse its resources
          </div>
        )}
      </section>
    </div>
  );
}
