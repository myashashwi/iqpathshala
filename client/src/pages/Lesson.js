import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

const chapters = [
  { title:"1. Introduction & Standard Form", done:false, active:true  },
  { title:"2. Factorisation Method",         done:true,  active:false },
  { title:"3. Completing the Square",        done:true,  active:false },
  { title:"4. Quadratic Formula",            done:false, active:false },
  { title:"5. Nature of Roots (Discriminant)",done:false,active:false },
  { title:"6. Word Problems",                done:false, active:false },
  { title:"7. Board Exam Practice",          done:false, active:false },
];

export default function Lesson() {
  const [tab,      setTab]      = useState("notes");
  const [playing,  setPlaying]  = useState(false);
  const [progress, setProgress] = useState(0);
  const [notes,    setNotes]    = useState([
    { text:"Standard form: ax² + bx + c = 0, where a ≠ 0", time:"0:45" },
    { text:"Degree is always 2. Examples: x²−5x+6=0, 2x²+3x−2=0", time:"3:20" },
  ]);
  const [noteInput, setNoteInput] = useState("");
  const [qa,     setQa]     = useState([{ author:"Riya K.", q:"Can it have only one solution?", ans:"Yes! When discriminant b²−4ac = 0, there is exactly one repeated real root." }]);
  const [qaInput,setQaInput] = useState("");
  const timerRef = useRef(null);

  const togglePlay = () => {
    setPlaying(p => {
      if (!p) {
        timerRef.current = setInterval(() => {
          setProgress(pr => {
            if (pr >= 100) { clearInterval(timerRef.current); return 100; }
            return pr + 0.075;
          });
        }, 1000);
      } else {
        clearInterval(timerRef.current);
      }
      return !p;
    });
  };
  useEffect(() => () => clearInterval(timerRef.current), []);

  const fmtTime = (pct) => {
    const secs = Math.round(pct * 13.2);
    return `${Math.floor(secs/60)}:${String(secs%60).padStart(2,"0")}`;
  };

  const addNote = () => {
    if (!noteInput.trim()) return;
    setNotes(n => [{ text: noteInput, time:"Now" }, ...n]);
    setNoteInput("");
  };

  const addQa = () => {
    if (!qaInput.trim()) return;
    setQa(q => [{ author:"You", q:qaInput, ans:"Tutor will respond shortly…" }, ...q]);
    setQaInput("");
  };

  return (
    <div style={{display:"grid",gridTemplateColumns:"280px 1fr",minHeight:"calc(100vh - 62px)"}}>
      {/* Sidebar */}
      <div style={{background:"#111a2e",borderRight:"1px solid rgba(255,255,255,.07)",padding:"1.4rem",overflowY:"auto",maxHeight:"calc(100vh - 62px)",position:"sticky",top:62}}>
        <h3 style={{fontSize:".93rem",color:"#fff",marginBottom:".3rem"}}>📚 Quadratic Equations</h3>
        <p style={{fontSize:".72rem",color:"#8a9bb5",marginBottom:"1.2rem"}}>Class 10 · Mathematics · CBSE</p>
        <div style={{fontSize:".7rem",color:"#8a9bb5",textTransform:"uppercase",letterSpacing:".07em",marginBottom:".5rem"}}>Topics</div>
        {chapters.map((c,i)=>(
          <div key={i} style={{padding:".52rem .7rem",borderRadius:8,fontSize:".82rem",color: c.active?"#c9a84c":c.done?"#4ecb71":"#8a9bb5",background: c.active?"rgba(201,168,76,.1)":"transparent",marginBottom:".2rem",display:"flex",alignItems:"center",gap:".5rem",cursor:"pointer"}}>
            <span>{c.active?"▶":c.done?"✅":"🔒"}</span>{c.title}
          </div>
        ))}
        <div style={{marginTop:"1.3rem",paddingTop:"1.2rem",borderTop:"1px solid rgba(255,255,255,.07)"}}>
          <div style={{fontSize:".7rem",color:"#8a9bb5",textTransform:"uppercase",letterSpacing:".07em",marginBottom:".6rem"}}>Your Progress</div>
          <div style={{height:6,background:"rgba(255,255,255,.08)",borderRadius:50,overflow:"hidden",marginBottom:".4rem"}}>
            <div style={{width:"43%",height:"100%",background:"linear-gradient(90deg,#c9a84c,#e8c96a)",borderRadius:50}}/>
          </div>
          <div style={{fontSize:".75rem",color:"#8a9bb5"}}>3 of 7 topics · 43%</div>
        </div>
        <div style={{marginTop:"1.2rem",paddingTop:"1.2rem",borderTop:"1px solid rgba(255,255,255,.07)",display:"flex",flexDirection:"column",gap:".3rem"}}>
          <Link to="/study-material" style={{color:"#8a9bb5",fontSize:".82rem",display:"flex",alignItems:"center",gap:".5rem"}}>📄 Chapter Notes PDF</Link>
          <Link to="/quiz"           style={{color:"#8a9bb5",fontSize:".82rem",display:"flex",alignItems:"center",gap:".5rem"}}>🧠 Practice MCQs</Link>
        </div>
      </div>

      {/* Main */}
      <div style={{padding:"2rem"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:".8rem",marginBottom:"1.3rem"}}>
          <div>
            <h2 style={{fontSize:"1.35rem",color:"#fff"}}>Topic 1: Introduction & Standard Form</h2>
            <p style={{fontSize:".8rem",color:"#8a9bb5",marginTop:".2rem"}}>Dr. Anita Sharma · 22 min · HD</p>
          </div>
          <div style={{display:"flex",gap:".6rem"}}>
            <Link to="/quiz" className="btn-gold" style={{fontSize:".8rem",padding:".45rem 1rem"}}>🧠 Take Quiz</Link>
          </div>
        </div>

        {/* Video */}
        <div onClick={togglePlay} style={{background:"linear-gradient(135deg,#0d1f3c,#162038)",borderRadius:16,overflow:"hidden",aspectRatio:"16/9",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"1rem",position:"relative",cursor:"pointer",maxHeight:340}}>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:"3rem",marginBottom:"1rem"}}>📐</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",color:"#fff"}}>Quadratic Equations</div>
            <div style={{fontSize:".85rem",color:"#8a9bb5"}}>Introduction & Standard Form</div>
          </div>
          <div style={{position:"absolute",width:64,height:64,borderRadius:"50%",background:"rgba(201,168,76,.9)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.5rem",transition:"transform .2s"}}>
            {playing?"⏸":"▶"}
          </div>
          <div style={{position:"absolute",bottom:0,left:0,right:0,height:4,background:"rgba(255,255,255,.15)"}}>
            <div style={{height:"100%",width:progress+"%",background:"#c9a84c",transition:"width .5s linear"}}/>
          </div>
        </div>

        {/* Controls */}
        <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem",flexWrap:"wrap"}}>
          <button onClick={togglePlay} style={{width:40,height:40,borderRadius:"50%",background:"#c9a84c",border:"none",cursor:"pointer",fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"center"}}>{playing?"⏸":"▶"}</button>
          <span style={{fontSize:".8rem",color:"#8a9bb5"}}>{fmtTime(progress)} / 22:00</span>
          <div style={{flex:1,height:4,background:"rgba(255,255,255,.1)",borderRadius:50,cursor:"pointer",overflow:"hidden"}} onClick={e=>{const r=e.currentTarget.getBoundingClientRect();setProgress((e.clientX-r.left)/r.width*100)}}>
            <div style={{height:"100%",width:progress+"%",background:"#c9a84c"}}/>
          </div>
          <select style={{background:"#162038",border:"1px solid rgba(255,255,255,.1)",color:"#8a9bb5",borderRadius:6,padding:".25rem .5rem",fontSize:".78rem"}}>
            <option>1x</option><option>1.25x</option><option>1.5x</option>
          </select>
        </div>

        {/* Tabs */}
        <div style={{display:"flex",gap:".2rem",borderBottom:"1px solid rgba(255,255,255,.07)",marginBottom:"1.5rem"}}>
          {[["notes","📝 Notes"],["transcript","💬 Transcript"],["qa","❓ Q&A"],["resources","📎 Resources"]].map(([t,l])=>(
            <button key={t} onClick={()=>setTab(t)}
              style={{padding:".6rem 1.1rem",background:"transparent",border:"none",borderBottom: t===tab?"2px solid #c9a84c":"2px solid transparent",color: t===tab?"#c9a84c":"#8a9bb5",fontSize:".84rem",fontWeight:600,cursor:"pointer"}}>
              {l}
            </button>
          ))}
        </div>

        {/* Notes */}
        {tab==="notes" && (
          <div>
            <div style={{display:"flex",gap:".6rem",marginBottom:"1rem"}}>
              <input value={noteInput} onChange={e=>setNoteInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addNote()} placeholder="Add a note or timestamp…"
                style={{flex:1,background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:8,padding:".6rem .9rem",color:"#f5f0e8",fontSize:".86rem",outline:"none"}}/>
              <button className="btn-gold" style={{fontSize:".8rem",padding:".5rem 1rem"}} onClick={addNote}>Add</button>
            </div>
            {notes.map((n,i)=>(
              <div key={i} style={{padding:".8rem",background:"#162038",borderRadius:8,marginBottom:".6rem",borderLeft:"3px solid #c9a84c"}}>
                <p style={{fontSize:".82rem",color:"#f5f0e8",lineHeight:1.65}}>{n.text}</p>
                <span style={{fontSize:".7rem",color:"#8a9bb5",marginTop:".3rem",display:"block"}}>📌 {n.time}</span>
              </div>
            ))}
          </div>
        )}

        {/* Transcript */}
        {tab==="transcript" && (
          <div style={{background:"#162038",borderRadius:12,padding:"1.2rem",maxHeight:300,overflowY:"auto"}}>
            {[["0:00","Welcome, students! Today we will learn about quadratic equations — one of the most important topics in Class 10 Mathematics."],
              ["0:45","A quadratic equation is a second-degree polynomial equation. Standard form: ax² + bx + c = 0, where a, b, c are real numbers and a ≠ 0."],
              ["2:10","Let us look at some examples. x² − 5x + 6 = 0. Here a = 1, b = −5, and c = 6."],
              ["5:30","The solutions of a quadratic equation are called its roots or zeros."]
            ].map(([t,text])=>(
              <div key={t} style={{display:"flex",gap:".8rem",marginBottom:".8rem"}}>
                <span style={{color:"#c9a84c",fontSize:".75rem",fontWeight:700,minWidth:40}}>{t}</span>
                <p style={{fontSize:".84rem",color:"#f5f0e8",lineHeight:1.65}}>{text}</p>
              </div>
            ))}
          </div>
        )}

        {/* Q&A */}
        {tab==="qa" && (
          <div>
            <div style={{display:"flex",gap:".6rem",marginBottom:"1rem"}}>
              <input value={qaInput} onChange={e=>setQaInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addQa()} placeholder="Ask a doubt about this lesson…"
                style={{flex:1,background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:8,padding:".6rem .9rem",color:"#f5f0e8",fontSize:".86rem",outline:"none"}}/>
              <button className="btn-gold" style={{fontSize:".8rem",padding:".5rem 1rem"}} onClick={addQa}>Ask</button>
            </div>
            {qa.map((q,i)=>(
              <div key={i} style={{background:"#162038",borderRadius:10,padding:".9rem",marginBottom:".6rem"}}>
                <div style={{fontSize:".78rem",color:"#c9a84c",fontWeight:700,marginBottom:".3rem"}}>{q.author} · Just now</div>
                <p style={{fontSize:".84rem",color:"#f5f0e8",marginBottom:".6rem"}}>{q.q}</p>
                <div style={{background:"#111a2e",borderRadius:8,padding:".7rem"}}>
                  <div style={{fontSize:".72rem",color:"#4ecb71",fontWeight:700,marginBottom:".2rem"}}>👩‍🏫 Dr. Anita Sharma</div>
                  <p style={{fontSize:".82rem",color:"#8a9bb5"}}>{q.ans}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Resources */}
        {tab==="resources" && (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:".8rem"}}>
            {[["📄","Chapter Notes","PDF · 12 pages","/study-material"],["📋","Practice Sheet","30 questions","#"],["🧠","MCQ Quiz","50 questions","/quiz"]].map(([icon,title,meta,href])=>(
              <Link key={title} to={href} style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:10,padding:"1rem",display:"flex",alignItems:"center",gap:".7rem",transition:"border-color .2s"}}
                onMouseOver={e=>e.currentTarget.style.borderColor="rgba(201,168,76,.35)"}
                onMouseOut={e=>e.currentTarget.style.borderColor="rgba(255,255,255,.07)"}>
                <span style={{fontSize:"1.4rem"}}>{icon}</span>
                <div><div style={{fontSize:".84rem",fontWeight:600,color:"#fff"}}>{title}</div><div style={{fontSize:".72rem",color:"#8a9bb5"}}>{meta}</div></div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <style>{`@media(max-width:900px){div[style*="grid-template-columns:280px"]{grid-template-columns:1fr!important}div[style*="sticky"]{position:static!important;max-height:none!important}}`}</style>
    </div>
  );
}
