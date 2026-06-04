import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import toast from "react-hot-toast";

const QUESTIONS = [
  { q:"What is the value of π to 2 decimal places?",    opts:["3.12","3.14","3.16","3.18"],                    ans:1, subj:"Mathematics" },
  { q:"Which planet is closest to the Sun?",            opts:["Venus","Earth","Mercury","Mars"],                ans:2, subj:"Science"     },
  { q:"What is the chemical formula for water?",        opts:["WA","H₂O","HO","W₂O"],                          ans:1, subj:"Chemistry"   },
  { q:"What is 15 × 15?",                               opts:["200","215","225","235"],                         ans:2, subj:"Mathematics" },
  { q:"DNA stands for?",                                opts:["Deoxyribonucleic Acid","Diribonucleic Acid","Deoxyribose Acid","Deoxynucleic Acid"], ans:0, subj:"Biology" },
  { q:"Who wrote Romeo and Juliet?",                    opts:["Charles Dickens","William Shakespeare","Jane Austen","Mark Twain"], ans:1, subj:"English" },
  { q:"Speed of light is approximately?",               opts:["3×10⁸ m/s","3×10⁶ m/s","3×10⁵ m/s","3×10⁴ m/s"], ans:0, subj:"Physics" },
  { q:"The Mughal Empire was founded by?",              opts:["Akbar","Aurangzeb","Babur","Humayun"],            ans:2, subj:"History"    },
  { q:"What is the largest organ in the human body?",   opts:["Heart","Liver","Skin","Lungs"],                   ans:2, subj:"Biology"    },
  { q:"What is 12²?",                                   opts:["124","144","164","184"],                          ans:1, subj:"Mathematics" },
];

const QUIZ_LIST = [
  { id:"math10",  title:"Mathematics — Class 10",  icon:"🔢", tags:["200 Qs","30 min","Class 10"],  subj:"Mathematics" },
  { id:"phys12",  title:"Physics — Class 12",      icon:"⚡", tags:["180 Qs","25 min","Class 12"],  subj:"Physics"     },
  { id:"chemjee", title:"Chemistry — JEE",         icon:"🧪", tags:["300 Qs","45 min","JEE"],       subj:"Chemistry"   },
  { id:"bioneet", title:"Biology — NEET",          icon:"🌱", tags:["250 Qs","40 min","NEET"],      subj:"Biology"     },
  { id:"eng10",   title:"English — Class 10",      icon:"📚", tags:["150 Qs","20 min","Class 10"],  subj:"English"     },
  { id:"sst9",    title:"Social Science — Class 9",icon:"🌏", tags:["200 Qs","30 min","Class 9"],   subj:"History"     },
];

export default function Quiz() {
  const { isAuth } = useAuth();
  const [phase,    setPhase]    = useState("browse"); // browse | playing | result
  const [qIdx,     setQIdx]     = useState(0);
  const [score,    setScore]    = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [quizName, setQuizName] = useState("");
  const [filter,   setFilter]   = useState("All");
  const [start,    setStart]    = useState(null);

  const cur = QUESTIONS[qIdx];
  const pct  = Math.round((score / QUESTIONS.length) * 100);

  const startQuiz = (name) => {
    setQuizName(name); setQIdx(0); setScore(0);
    setAnswered(false); setSelected(null);
    setStart(Date.now()); setPhase("playing");
  };

  const pick = (i) => {
    if (answered) return;
    setSelected(i); setAnswered(true);
    if (i === cur.ans) setScore(s => s + 1);
  };

  const next = () => {
    if (qIdx + 1 < QUESTIONS.length) {
      setQIdx(q => q + 1); setAnswered(false); setSelected(null);
    } else {
      finishQuiz();
    }
  };

  // nextQ -> moves to next question or calls finishQuiz
  const finishQuiz = async () => {
    setPhase("result");
    if (isAuth) {
      try {
        await api.post("/quiz/submit", {
          quizName, score, total: QUESTIONS.length,
          timeTaken: Math.round((Date.now() - start) / 1000),
        });
        toast.success(`Quiz saved! You earned ${pct >= 90 ? 50 : pct >= 70 ? 30 : 10} points 🎉`);
      } catch { /* silent */ }
    }
  };

  const filtered = QUIZ_LIST.filter(q => filter === "All" || q.subj === filter);

  /* ── BROWSE ── */
  if (phase === "browse") return (
    <div>
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>🧠 50,000+ Questions</div>
        <h1 style={{color:"#fff",marginBottom:".7rem"}}>Practice <em style={{color:"#c9a84c"}}>Quiz & MCQs</em></h1>
        <p style={{color:"#8a9bb5"}}>Chapter-wise quizzes · Instant feedback · Score tracking</p>
      </section>
      <section className="sec">
        <div style={{display:"flex",gap:".5rem",flexWrap:"wrap",justifyContent:"center",marginBottom:"2rem"}}>
          {["All","Mathematics","Physics","Chemistry","Biology","English","History"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} className="chip"
              style={{color: f===filter?"#c9a84c":"#8a9bb5",background: f===filter?"rgba(201,168,76,.12)":"rgba(255,255,255,.05)",borderColor: f===filter?"rgba(201,168,76,.35)":"rgba(255,255,255,.1)"}}>
              {f}
            </button>
          ))}
        </div>
        <div className="grid-auto">
          {filtered.map(q=>(
            <div key={q.id} className="card" style={{display:"flex",flexDirection:"column",gap:".5rem"}}>
              <div style={{fontSize:"1.8rem"}}>{q.icon}</div>
              <h3 style={{fontSize:"1.05rem",color:"#fff"}}>{q.title}</h3>
              <p style={{fontSize:".8rem",color:"#8a9bb5",flex:1}}>Practise this quiz with instant feedback and score tracking.</p>
              <div style={{display:"flex",gap:".4rem",flexWrap:"wrap",margin:".3rem 0"}}>
                {q.tags.map(t=><span key={t} style={{fontSize:".68rem",padding:".17rem .55rem",borderRadius:50,background:"rgba(255,255,255,.06)",color:"#8a9bb5"}}>{t}</span>)}
              </div>
              <button className="btn-gold" style={{fontSize:".8rem",padding:".5rem 1.2rem",alignSelf:"flex-start"}} onClick={()=>startQuiz(q.title)}>
                Start Quiz →
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  /* ── PLAYING ── */
  if (phase === "playing") return (
    <section className="sec" style={{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:20,padding:"2rem",maxWidth:640,width:"100%"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".6rem",flexWrap:"wrap",gap:".4rem"}}>
          <span style={{fontSize:".78rem",color:"#8a9bb5",fontWeight:700}}>Question {qIdx+1} of {QUESTIONS.length}</span>
          <span style={{fontSize:".7rem",padding:".2rem .7rem",borderRadius:50,background:"rgba(201,168,76,.12)",color:"#c9a84c",fontWeight:700}}>{cur.subj}</span>
        </div>
        <div style={{height:5,background:"rgba(255,255,255,.08)",borderRadius:50,overflow:"hidden",marginBottom:"1.5rem"}}>
          <div style={{height:"100%",width:`${(qIdx/QUESTIONS.length)*100}%`,background:"linear-gradient(90deg,#c9a84c,#e8c96a)",borderRadius:50,transition:"width .4s ease"}}/>
        </div>
        <p style={{fontFamily:"'Playfair Display',serif",fontSize:"1.15rem",color:"#fff",marginBottom:"1.3rem",lineHeight:1.45}}>{cur.q}</p>
        <div>
          {cur.opts.map((o,i)=>(
            <button key={i} onClick={()=>pick(i)} disabled={answered}
              style={{width:"100%",background: !answered?"rgba(255,255,255,.05)":i===cur.ans?"rgba(34,197,94,.1)":i===selected?"rgba(239,68,68,.1)":"rgba(255,255,255,.05)",border: !answered?"1.5px solid rgba(255,255,255,.1)":i===cur.ans?"1.5px solid #22c55e":i===selected?"1.5px solid #ef4444":"1.5px solid rgba(255,255,255,.06)",borderRadius:10,padding:".72rem 1rem",color: !answered?"#f5f0e8":i===cur.ans?"#4ade80":i===selected?"#f87171":"#8a9bb5",fontSize:".9rem",cursor: answered?"not-allowed":"pointer",textAlign:"left",marginBottom:".5rem",fontFamily:"inherit",transition:"all .2s"}}>
              {String.fromCharCode(65+i)}.  {o}
            </button>
          ))}
        </div>
        {answered && (
          <div style={{marginTop:".5rem",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:".88rem",fontWeight:700,color: selected===cur.ans?"#4ade80":"#f87171"}}>
              {selected===cur.ans?"✓ Correct! Well done!":"✗ Incorrect. Answer: "+String.fromCharCode(65+cur.ans)}
            </span>
            <button className="btn-gold" style={{fontSize:".82rem",padding:".45rem 1.1rem"}} onClick={next}>
              {qIdx+1<QUESTIONS.length?"Next →":"Finish Quiz"}
            </button>
          </div>
        )}
        <div style={{marginTop:"1.2rem",paddingTop:"1rem",borderTop:"1px solid rgba(255,255,255,.07)",display:"flex",justifyContent:"space-between",fontSize:".78rem",color:"#8a9bb5"}}>
          <span>Score: <strong style={{color:"#c9a84c"}}>{score}</strong></span>
          <button onClick={()=>setPhase("browse")} style={{background:"none",border:"none",color:"#8a9bb5",fontSize:".78rem",cursor:"pointer"}}>← Back to Quizzes</button>
        </div>
      </div>
    </section>
  );

  /* ── RESULT ── */
  return (
    <section className="sec" style={{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:20,padding:"2.5rem",maxWidth:480,width:"100%",textAlign:"center"}}>
        <div style={{width:100,height:100,borderRadius:"50%",background:`conic-gradient(#c9a84c ${pct}%,rgba(255,255,255,.08) 0)`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 1rem",position:"relative"}}>
          <div style={{position:"absolute",inset:8,background:"#162038",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{fontFamily:"'Playfair Display',serif",fontSize:"1.4rem",fontWeight:900,color:"#c9a84c"}}>{pct}%</span>
          </div>
        </div>
        <h2 style={{color:"#fff",marginBottom:".4rem"}}>Quiz Complete!</h2>
        <p style={{fontSize:"1.1rem",fontWeight:700,color:"#fff",marginBottom:".4rem"}}>{score} / {QUESTIONS.length} Correct</p>
        <p style={{color:"#8a9bb5",fontSize:".88rem",marginBottom:"2rem"}}>{pct>=80?"🏆 Excellent work! You are a star.":pct>=60?"👍 Good job! Keep practising.":"📚 Keep studying — you will get there!"}</p>
        <div style={{display:"flex",gap:".8rem",justifyContent:"center",flexWrap:"wrap"}}>
          <button className="btn-gold" onClick={()=>startQuiz(quizName)}>🔁 Try Again</button>
          <button className="btn-outline" onClick={()=>setPhase("browse")}>← All Quizzes</button>
        </div>
        {!isAuth && <p style={{fontSize:".78rem",color:"#8a9bb5",marginTop:"1.2rem"}}>💡 <a href="/login" style={{color:"#c9a84c"}}>Login</a> to save scores and earn points!</p>}
      </div>
    </section>
  );
}
