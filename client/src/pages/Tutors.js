import React, { useState, useEffect } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const DEMO_TUTORS = [
  { _id:"1", name:"Dr. Anita Sharma",   bio:"PhD Mathematics, IIT Delhi. 9 years coaching JEE and board students with 97%+ results.", tutorSubjects:["Mathematics","JEE"], teachingMode:"online",  hourlyRate:800,  rating:4.9, totalReviews:124, qualification:"PhD IIT Delhi",  avatar:"👩‍🏫" },
  { _id:"2", name:"Mr. Rahul Verma",    bio:"B.Tech IIT Bombay + MSc Physics. Ex-research scientist. 7 years of JEE/NEET coaching.", tutorSubjects:["Physics","Chemistry"], teachingMode:"both",  hourlyRate:1000, rating:4.8, totalReviews:98,  qualification:"IIT Bombay",     avatar:"👨‍🔬" },
  { _id:"3", name:"Dr. Meera Pillai",   bio:"MBBS AIIMS Delhi. NEET Biology specialist — Botany, Zoology and Human Physiology.", tutorSubjects:["Biology","NEET"],    teachingMode:"online",  hourlyRate:1200, rating:4.9, totalReviews:87,  qualification:"MBBS AIIMS",     avatar:"👩‍⚕️" },
  { _id:"4", name:"Ms. Priya Nair",     bio:"MA English Literature, Delhi University. Published author. CBSE, ICSE and IB specialist.", tutorSubjects:["English","IB"],  teachingMode:"online",  hourlyRate:600,  rating:4.8, totalReviews:76,  qualification:"MA Delhi Univ",  avatar:"👩‍💻" },
  { _id:"5", name:"Mr. Arjun Kapoor",   bio:"CA Final cleared. 10 years Commerce coaching — Accountancy and Business Studies.", tutorSubjects:["Accountancy","Economics"], teachingMode:"both", hourlyRate:750, rating:4.7, totalReviews:63, qualification:"CA Qualified",    avatar:"👨‍💼" },
  { _id:"6", name:"Mr. Sanjay Rao",     bio:"B.Tech CS, IIT Madras. 8 years teaching Python, Java, Data Structures.", tutorSubjects:["Computer Science"],   teachingMode:"online",  hourlyRate:900,  rating:4.9, totalReviews:55,  qualification:"IIT Madras",     avatar:"👨‍🏫" },
  { _id:"7", name:"Ms. Kavya Reddy",    bio:"MSc Mathematics, NIT Trichy. Patient and encouraging — Class 6–10 maths specialist.", tutorSubjects:["Mathematics"],    teachingMode:"both",   hourlyRate:500,  rating:4.9, totalReviews:142, qualification:"NIT Trichy",     avatar:"👩‍🏫" },
  { _id:"8", name:"Ms. Sofia Mendes",   bio:"Native French speaker. MA Languages. CBSE French and IGCSE specialist.", tutorSubjects:["French","Spanish","English"], teachingMode:"online", hourlyRate:650, rating:4.8, totalReviews:48, qualification:"MA Languages",   avatar:"🌍" },
];

export default function Tutors() {
  const [tutors,  setTutors]  = useState(DEMO_TUTORS);
  const [q,       setQ]       = useState("");
  const [subject, setSubject] = useState("All");
  const [mode,    setMode]    = useState("All");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (q)            params.set("q", q);
        if (subject!=="All") params.set("subject", subject);
        if (mode!=="All") params.set("mode", mode);
        const { data } = await api.get(`/tutors?${params}`);
        if (data.tutors?.length) setTutors(data.tutors);
      } catch { /* use demo data */ }
      finally  { setLoading(false); }
    };
    const t = setTimeout(fetch, 400);
    return () => clearTimeout(t);
  }, [q, subject, mode]);

  const displayed = tutors.filter(t => {
    const matchQ = !q || t.name.toLowerCase().includes(q.toLowerCase()) || t.bio?.toLowerCase().includes(q.toLowerCase()) || t.tutorSubjects?.some(s=>s.toLowerCase().includes(q.toLowerCase()));
    const matchS = subject==="All" || t.tutorSubjects?.some(s=>s.toLowerCase().includes(subject.toLowerCase()));
    const matchM = mode==="All" || t.teachingMode===mode || t.teachingMode==="both";
    return matchQ && matchS && matchM;
  });

  return (
    <div>
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>👨‍🏫 500+ Verified Tutors</div>
        <h1 style={{color:"#fff",marginBottom:".7rem"}}>Find Your <em style={{color:"#c9a84c"}}>Perfect Tutor</em></h1>
        <p style={{color:"#8a9bb5",marginBottom:"1.5rem"}}>Every tutor is degree-qualified, background-verified and rated by real students.</p>
        <div style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:50,padding:".68rem 1.2rem",display:"flex",alignItems:"center",gap:".6rem",maxWidth:520,marginBottom:"1rem"}}>
          <span>🔍</span>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name, subject or qualification…"
            style={{flex:1,background:"transparent",border:"none",color:"#f5f0e8",fontSize:".9rem",outline:"none"}}/>
        </div>
        <div style={{display:"flex",gap:".5rem",flexWrap:"wrap"}}>
          {["All","Mathematics","Physics","Chemistry","Biology","English","Commerce","Computer Science","Languages"].map(s=>(
            <button key={s} onClick={()=>setSubject(s)} className="chip" style={{color: s===subject?"#c9a84c":"#8a9bb5",background: s===subject?"rgba(201,168,76,.12)":"rgba(255,255,255,.05)",borderColor: s===subject?"rgba(201,168,76,.35)":"rgba(255,255,255,.1)"}}>{s}</button>
          ))}
          <select value={mode} onChange={e=>setMode(e.target.value)} style={{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.1)",borderRadius:50,padding:".35rem .9rem",color:"#8a9bb5",fontSize:".8rem",cursor:"pointer"}}>
            <option value="All">All Modes</option>
            <option value="online">Online</option>
            <option value="offline">In-Person</option>
          </select>
        </div>
      </section>

      <section className="sec">
        {loading ? <div className="spinner-wrap"><div className="spinner"/></div> : (
          <div className="grid-auto">
            {displayed.map(t=>(
              <div key={t._id} className="card" style={{textAlign:"center"}}>
                <div style={{width:72,height:72,borderRadius:"50%",background:"linear-gradient(135deg,#0a1628,#c9a84c)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.8rem",margin:"0 auto 1rem",border:"2.5px solid rgba(201,168,76,.35)"}}>{t.avatar||"👩‍🏫"}</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.05rem",fontWeight:700,color:"#fff",marginBottom:".2rem"}}>{t.name}</div>
                <div style={{fontSize:".72rem",color:"#c9a84c",fontWeight:700,letterSpacing:".05em",textTransform:"uppercase",marginBottom:".5rem"}}>{t.tutorSubjects?.slice(0,2).join(" · ")}</div>
                <div style={{color:"#c9a84c",fontSize:".88rem",marginBottom:".5rem"}}>{"★".repeat(Math.round(t.rating||5))} <span style={{color:"#8a9bb5",fontSize:".75rem"}}>({t.totalReviews} reviews)</span></div>
                <p style={{fontSize:".78rem",color:"#8a9bb5",lineHeight:1.6,marginBottom:".8rem"}}>{t.bio?.slice(0,100)}…</p>
                <div style={{display:"flex",gap:".4rem",justifyContent:"center",flexWrap:"wrap",marginBottom:".8rem"}}>
                  <span style={{fontSize:".68rem",padding:".17rem .55rem",borderRadius:50,background:"rgba(255,255,255,.06)",color:"#8a9bb5"}}>{t.qualification}</span>
                  <span style={{fontSize:".68rem",padding:".17rem .55rem",borderRadius:50,background:"rgba(255,255,255,.06)",color:"#8a9bb5"}}>{t.teachingMode==="both"?"Online & In-Person":t.teachingMode==="online"?"Online Only":"In-Person"}</span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.3rem",fontWeight:900,color:"#c9a84c"}}>₹{t.hourlyRate}<span style={{fontSize:".8rem",fontWeight:400,color:"#8a9bb5"}}>/hr</span></div>
                  <Link to="/book-tutor" className="btn-gold" style={{fontSize:".78rem",padding:".42rem 1rem"}}>Book Demo</Link>
                </div>
              </div>
            ))}
          </div>
        )}
        {!loading && displayed.length===0 && (
          <div style={{textAlign:"center",padding:"4rem",color:"#8a9bb5"}}>
            <div style={{fontSize:"3rem",marginBottom:"1rem"}}>🔍</div>
            <p>No tutors found. Try a different search.</p>
          </div>
        )}
      </section>
    </div>
  );
}
