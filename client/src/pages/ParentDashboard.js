import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

const DEMO = {
  children:[{
    child:{ name:"Riya Kapoor", studentClass:"Class 10", _id:"c1" },
    avgScore:84,
    sessions:[
      { _id:"s1", subject:"Mathematics — Quadratics", status:"completed", tutor:{ name:"Dr. Anita Sharma" }, scheduledAt: new Date(Date.now()-86400000).toISOString() },
      { _id:"s2", subject:"Physics — Optics",          status:"confirmed", tutor:{ name:"Mr. Rahul Verma"  }, scheduledAt: new Date(Date.now()+86400000).toISOString() },
      { _id:"s3", subject:"Chemistry — Acids & Bases", status:"confirmed", tutor:{ name:"Dr. Anita Sharma" }, scheduledAt: new Date(Date.now()+259200000).toISOString() },
    ],
    quizzes:[
      { quizName:"Mathematics Class 10", percentage:92, subject:"Mathematics", createdAt: new Date().toISOString() },
      { quizName:"Physics Class 12",      percentage:78, subject:"Physics",     createdAt: new Date(Date.now()-86400000).toISOString() },
      { quizName:"Chemistry JEE",         percentage:85, subject:"Chemistry",   createdAt: new Date(Date.now()-172800000).toISOString() },
    ],
    enrollment:{ plan:"scholar", sessionsRemaining:4, endDate: new Date(Date.now()+30*86400000).toISOString() },
  }],
};

const subjectProgress = { Mathematics:78, Physics:65, Chemistry:82, English:91, "Social Science":54 };
const subColors = { Mathematics:"#c9a84c", Physics:"#4a9eff", Chemistry:"#4ecb71", English:"#a78bfa", "Social Science":"#fb923c" };

const tutorFeedback = [
  { tutor:"Dr. Anita Sharma", subject:"Mathematics", text:"Riya is making excellent progress. Algebra is strong. Focus needed on trigonometry." },
  { tutor:"Mr. Rahul Verma",  subject:"Physics",     text:"Good improvement in mechanics. Needs more practice on optics chapter." },
];

export default function ParentDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [tab,  setTab]  = useState("overview");

  useEffect(() => {
    api.get("/dashboard/parent")
      .then(r => setData(r.data))
      .catch(() => setData(DEMO));
  }, []);

  if (!data) return <div className="spinner-wrap"><div className="spinner"/></div>;
  const { children } = data;
  const cd = children?.[0];
  if (!cd) return <div style={{padding:"6rem 4%",color:"#8a9bb5",textAlign:"center"}}><p>No children linked to this account. <Link to="/" style={{color:"#c9a84c"}}>Contact support →</Link></p></div>;
  const { child, avgScore, sessions, quizzes, enrollment } = cd;

  return (
    <div>
      <div style={{padding:"5.5rem 4% 1.5rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)",borderBottom:"1px solid rgba(255,255,255,.07)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"1rem"}}>
          <div>
            <div className="badge-pill" style={{marginBottom:".6rem"}}>👪 Parent Portal</div>
            <h1 style={{color:"#fff"}}>Hello, <em style={{color:"#c9a84c"}}>{user?.name?.split(" ")[0] || "Parent"}!</em></h1>
            <p style={{color:"#8a9bb5",fontSize:".88rem",marginTop:".3rem"}}>Tracking progress for <strong style={{color:"#c9a84c"}}>{child.name} — {child.studentClass}</strong></p>
          </div>
          <Link to="/payment" className="btn-gold">⬆ Upgrade Plan</Link>
        </div>
      </div>

      <div style={{padding:"0 4%",background:"#111a2e",borderBottom:"1px solid rgba(255,255,255,.07)",display:"flex",gap:".2rem",overflowX:"auto"}}>
        {[["overview","📊 Overview"],["progress","📈 Progress"],["sessions","📅 Sessions"],["feedback","👩‍🏫 Feedback"]].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)}
            style={{padding:".75rem 1.2rem",background:"transparent",border:"none",borderBottom: t===tab?"2px solid #c9a84c":"2px solid transparent",color: t===tab?"#c9a84c":"#8a9bb5",fontSize:".84rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>
            {l}
          </button>
        ))}
      </div>

      <section className="sec">
        {tab==="overview" && (
          <>
            <div className="grid-4" style={{marginBottom:"1.5rem"}}>
              {[
                { n: avgScore+"%", l:"Avg Score This Month" },
                { n: sessions.filter(s=>s.status==="completed").length+"/"+sessions.length, l:"Sessions Attended" },
                { n: "14🔥",       l:"Day Streak" },
                { n: "#7",         l:"Class Rank" },
              ].map(s=>(
                <div key={s.l} className="card" style={{textAlign:"center"}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",fontWeight:900,color:"#c9a84c"}}>{s.n}</div>
                  <div style={{fontSize:".72rem",color:"#8a9bb5",textTransform:"uppercase",letterSpacing:".05em",marginTop:".3rem"}}>{s.l}</div>
                </div>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:"1.2rem",alignItems:"start"}}>
              <div className="card">
                <h3 style={{fontSize:"1rem",color:"#fff",marginBottom:"1rem"}}>📅 Recent Activity</h3>
                {sessions.slice(0,3).map(s=>(
                  <div key={s._id} style={{display:"flex",alignItems:"center",gap:"1rem",padding:".7rem",background:"#111a2e",borderRadius:10,marginBottom:".6rem"}}>
                    <span style={{fontSize:"1.1rem"}}>{s.status==="completed"?"✅":"📹"}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:".84rem",fontWeight:700,color:"#fff"}}>{s.subject}</div>
                      <div style={{fontSize:".72rem",color:"#8a9bb5"}}>{s.tutor?.name} · {new Date(s.scheduledAt).toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</div>
                    </div>
                    <span style={{fontSize:".7rem",padding:".18rem .6rem",borderRadius:50,background: s.status==="completed"?"rgba(78,203,113,.12)":"rgba(74,158,255,.12)",color: s.status==="completed"?"#4ecb71":"#4a9eff",fontWeight:700}}>{s.status}</span>
                  </div>
                ))}
              </div>
              <div className="card">
                <h3 style={{fontSize:"1rem",color:"#fff",marginBottom:".8rem"}}>💳 Current Plan</h3>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.4rem",fontWeight:900,color:"#c9a84c",textTransform:"capitalize"}}>{enrollment?.plan || "Starter"}</div>
                <div style={{fontSize:".8rem",color:"#8a9bb5",margin:".3rem 0 .9rem"}}>{enrollment?.sessionsRemaining || 0} sessions remaining · Expires {enrollment?.endDate ? new Date(enrollment.endDate).toLocaleDateString("en-IN") : "—"}</div>
                <Link to="/payment" className="btn-gold" style={{fontSize:".8rem",padding:".5rem 1.1rem",display:"block",textAlign:"center"}}>Upgrade Plan</Link>
              </div>
            </div>
          </>
        )}

        {tab==="progress" && (
          <div className="card">
            <h3 style={{fontSize:"1.1rem",color:"#fff",marginBottom:"1.3rem"}}>📈 Subject-wise Performance</h3>
            {Object.entries(subjectProgress).map(([subj,pct])=>(
              <div key={subj} style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:".9rem"}}>
                <span style={{width:140,fontSize:".84rem",color:"#fff",flexShrink:0}}>{subj}</span>
                <div style={{flex:1,height:8,background:"rgba(255,255,255,.08)",borderRadius:50,overflow:"hidden"}}>
                  <div style={{height:"100%",width:pct+"%",background:`linear-gradient(90deg,${subColors[subj]||"#c9a84c"},${subColors[subj]||"#c9a84c"}99)`,borderRadius:50,transition:"width .6s ease"}}/>
                </div>
                <span style={{width:36,textAlign:"right",fontSize:".8rem",fontWeight:700,color:subColors[subj]||"#c9a84c"}}>{pct}%</span>
              </div>
            ))}
          </div>
        )}

        {tab==="sessions" && (
          <div>
            <h3 style={{fontSize:"1.1rem",color:"#fff",marginBottom:"1.2rem"}}>📅 All Sessions</h3>
            {sessions.map(s=>(
              <div key={s._id} style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"1rem",display:"flex",alignItems:"center",gap:"1rem",marginBottom:".7rem"}}>
                <div style={{width:44,height:44,borderRadius:10,background:"rgba(74,158,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",flexShrink:0}}>📹</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:".88rem",fontWeight:700,color:"#fff"}}>{s.subject}</div>
                  <div style={{fontSize:".75rem",color:"#8a9bb5",marginTop:".15rem"}}>{s.tutor?.name} · {new Date(s.scheduledAt).toLocaleString("en-IN")}</div>
                </div>
                <span style={{fontSize:".72px",padding:".2rem .65rem",borderRadius:50,background: s.status==="completed"?"rgba(78,203,113,.12)":"rgba(74,158,255,.12)",color: s.status==="completed"?"#4ecb71":"#4a9eff",fontWeight:700,fontSize:".72rem"}}>{s.status}</span>
              </div>
            ))}
          </div>
        )}

        {tab==="feedback" && (
          <div>
            <h3 style={{fontSize:"1.1rem",color:"#fff",marginBottom:"1.2rem"}}>👩‍🏫 Tutor Feedback</h3>
            {tutorFeedback.map((f,i)=>(
              <div key={i} style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"1.2rem",marginBottom:"1rem"}}>
                <div style={{fontSize:".8rem",color:"#c9a84c",fontWeight:700,marginBottom:".4rem"}}>{f.tutor} — {f.subject}</div>
                <p style={{fontSize:".86rem",color:"#f5f0e8",lineHeight:1.7}}>&ldquo;{f.text}&rdquo;</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
