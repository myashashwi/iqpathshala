import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [tab,  setTab]  = useState("overview");

  useEffect(() => {
    api.get("/dashboard/student")
      .then(r => setData(r.data))
      .catch(() => setData({
        stats:{ streak:14, points:2120, badges:["🔥","🧠","🏆","📅","🔢"], totalSessions:28, avgScore:84, rank:7 },
        upcoming:[
          { _id:"s1", subject:"Mathematics — Quadratics",    scheduledAt: new Date(Date.now()+86400000).toISOString(), tutor:{ name:"Dr. Anita Sharma" }, status:"confirmed" },
          { _id:"s2", subject:"Physics — Optics",            scheduledAt: new Date(Date.now()+172800000).toISOString(), tutor:{ name:"Mr. Rahul Verma"  }, status:"confirmed" },
          { _id:"s3", subject:"Chemistry — Acids & Bases",   scheduledAt: new Date(Date.now()+259200000).toISOString(), tutor:{ name:"Dr. Anita Sharma" }, status:"confirmed" },
        ],
        recentQuizzes:[
          { quizName:"Mathematics Class 10", percentage:92, subject:"Mathematics", createdAt: new Date().toISOString() },
          { quizName:"Physics Class 12",      percentage:78, subject:"Physics",     createdAt: new Date(Date.now()-86400000).toISOString() },
          { quizName:"Chemistry JEE",         percentage:85, subject:"Chemistry",   createdAt: new Date(Date.now()-172800000).toISOString() },
        ],
        subjectProgress:{ Mathematics:78, Physics:65, Chemistry:82, English:91, "Social Science":54 },
        enrollment:{ plan:"scholar", sessionsRemaining:4, endDate: new Date(Date.now()+30*86400000).toISOString() },
        leaderboard:[
          { name:"Aarav Singh", points:2840 },{ name:"Sneha Patel", points:2710 },
          { name:"Rohan Kumar", points:2655 },{ name:user?.name||"You", points:2120 },
        ],
      }));
  }, [user]);

  if (!data) return <div className="spinner-wrap"><div className="spinner"/></div>;
  const { stats, upcoming, recentQuizzes, subjectProgress, enrollment, leaderboard } = data;

  const subColors = { Mathematics:"#c9a84c", Physics:"#4a9eff", Chemistry:"#4ecb71", English:"#a78bfa", "Social Science":"#fb923c" };

  return (
    <div>
      {/* Header */}
      <div style={{padding:"5.5rem 4% 1.5rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)",borderBottom:"1px solid rgba(255,255,255,.07)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"1rem"}}>
          <div>
            <div className="badge-pill" style={{marginBottom:".6rem"}}>📊 My Dashboard</div>
            <h1 style={{color:"#fff"}}>Welcome back, <em style={{color:"#c9a84c"}}>{user?.name?.split(" ")[0]}!</em></h1>
            <p style={{color:"#8a9bb5",fontSize:".88rem",marginTop:".3rem"}}>{user?.studentClass} · CBSE · {user?.streak||stats.streak}-day streak 🔥</p>
          </div>
          <div style={{display:"flex",gap:".8rem"}}>
            <Link to="/lesson"   className="btn-gold">▶ Continue Learning</Link>
            <Link to="/quiz"     className="btn-outline">🧠 Take a Quiz</Link>
          </div>
        </div>
      </div>

      {/* Nav tabs */}
      <div style={{padding:"0 4%",background:"#111a2e",borderBottom:"1px solid rgba(255,255,255,.07)",display:"flex",gap:".2rem",overflowX:"auto"}}>
        {[["overview","📊 Overview"],["progress","📈 Progress"],["sessions","📅 Sessions"],["quizzes","🧠 Quizzes"]].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)}
            style={{padding:".75rem 1.2rem",background:"transparent",border:"none",borderBottom: t===tab?"2px solid #c9a84c":"2px solid transparent",color: t===tab?"#c9a84c":"#8a9bb5",fontSize:".84rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>
            {l}
          </button>
        ))}
      </div>

      <section className="sec">
        {/* OVERVIEW */}
        {tab==="overview" && (
          <>
            {/* Stats */}
            <div className="grid-4" style={{marginBottom:"1.5rem"}}>
              {[
                { n: stats.streak+"🔥", l:"Day Streak" },
                { n: stats.avgScore+"%", l:"Avg Score" },
                { n: stats.totalSessions, l:"Sessions Done" },
                { n: "#"+(stats.rank||"—"), l:"Leaderboard" },
              ].map(s=>(
                <div key={s.l} className="card" style={{textAlign:"center"}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",fontWeight:900,color:"#c9a84c"}}>{s.n}</div>
                  <div style={{fontSize:".72rem",color:"#8a9bb5",textTransform:"uppercase",letterSpacing:".05em",marginTop:".3rem"}}>{s.l}</div>
                </div>
              ))}
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.2rem"}}>
              {/* Upcoming */}
              <div className="card">
                <h3 style={{fontSize:"1rem",color:"#fff",marginBottom:"1rem"}}>📅 Upcoming Sessions</h3>
                {upcoming.slice(0,3).map(s=>(
                  <div key={s._id} style={{display:"flex",alignItems:"center",gap:"1rem",padding:".8rem",background:"#111a2e",borderRadius:10,marginBottom:".6rem"}}>
                    <div style={{width:40,height:40,borderRadius:10,background:"rgba(201,168,76,.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem",flexShrink:0}}>📚</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:".85rem",fontWeight:700,color:"#fff"}}>{s.subject}</div>
                      <div style={{fontSize:".72rem",color:"#8a9bb5",marginTop:".15rem"}}>{s.tutor?.name} · {new Date(s.scheduledAt).toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</div>
                    </div>
                    <Link to="/lesson" className="btn-gold" style={{fontSize:".72rem",padding:".35rem .85rem"}}>Join</Link>
                  </div>
                ))}
                {upcoming.length===0 && <p style={{color:"#8a9bb5",fontSize:".84rem"}}>No upcoming sessions. <Link to="/book-tutor" style={{color:"#c9a84c"}}>Book one →</Link></p>}
              </div>

              {/* Leaderboard + Badges */}
              <div style={{display:"flex",flexDirection:"column",gap:"1.2rem"}}>
                <div className="card">
                  <h3 style={{fontSize:"1rem",color:"#fff",marginBottom:"1rem"}}>🏆 Leaderboard</h3>
                  {leaderboard.slice(0,4).map((u,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",padding:".5rem 0",borderBottom:"1px solid rgba(255,255,255,.05)",fontSize:".84rem",color: u.name===user?.name?"#c9a84c":"#8a9bb5",fontWeight: u.name===user?.name?700:400}}>
                      <span>{["🥇","🥈","🥉","⭐"][i]} {u.name}</span>
                      <span style={{color:"#c9a84c"}}>{u.points?.toLocaleString()} pts</span>
                    </div>
                  ))}
                </div>
                <div className="card">
                  <h3 style={{fontSize:"1rem",color:"#fff",marginBottom:".8rem"}}>🏅 Badges</h3>
                  <div style={{display:"flex",flexWrap:"wrap",gap:".6rem"}}>
                    {(stats.badges||[]).map((b,i)=>(
                      <div key={i} style={{width:46,height:46,borderRadius:"50%",background:"rgba(201,168,76,.12)",border:"2px solid #c9a84c",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem"}}>{b}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* PROGRESS */}
        {tab==="progress" && (
          <div className="card">
            <h3 style={{fontSize:"1.1rem",color:"#fff",marginBottom:"1.3rem"}}>📈 Subject Progress</h3>
            {Object.entries(subjectProgress).map(([subj, pct])=>(
              <div key={subj} style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:".9rem"}}>
                <span style={{width:140,fontSize:".85rem",color:"#fff",flexShrink:0}}>{subj}</span>
                <div style={{flex:1,height:8,background:"rgba(255,255,255,.08)",borderRadius:50,overflow:"hidden"}}>
                  <div style={{height:"100%",width:pct+"%",background:`linear-gradient(90deg,${subColors[subj]||"#c9a84c"},${subColors[subj]||"#c9a84c"}99)`,borderRadius:50,transition:"width .6s ease"}}/>
                </div>
                <span style={{width:36,textAlign:"right",fontSize:".8rem",fontWeight:700,color:subColors[subj]||"#c9a84c"}}>{pct}%</span>
              </div>
            ))}
          </div>
        )}

        {/* SESSIONS */}
        {tab==="sessions" && (
          <div>
            <h3 style={{fontSize:"1.1rem",color:"#fff",marginBottom:"1.2rem"}}>📅 All Sessions</h3>
            {upcoming.map(s=>(
              <div key={s._id} style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"1rem",display:"flex",alignItems:"center",gap:"1rem",marginBottom:".7rem"}}>
                <div style={{width:44,height:44,borderRadius:10,background:"rgba(74,158,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",flexShrink:0}}>📹</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:".88rem",fontWeight:700,color:"#fff"}}>{s.subject}</div>
                  <div style={{fontSize:".75rem",color:"#8a9bb5",marginTop:".15rem"}}>{s.tutor?.name} · {new Date(s.scheduledAt).toLocaleString("en-IN")}</div>
                </div>
                <span style={{fontSize:".72rem",padding:".2rem .65rem",borderRadius:50,background:"rgba(78,203,113,.12)",color:"#4ecb71",border:"1px solid rgba(78,203,113,.25)",fontWeight:700}}>Confirmed</span>
              </div>
            ))}
          </div>
        )}

        {/* QUIZZES */}
        {tab==="quizzes" && (
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.2rem"}}>
              <h3 style={{fontSize:"1.1rem",color:"#fff"}}>🧠 Quiz History</h3>
              <Link to="/quiz" className="btn-gold" style={{fontSize:".8rem",padding:".45rem 1rem"}}>Take New Quiz</Link>
            </div>
            {recentQuizzes.map((q,i)=>(
              <div key={i} style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"1rem",display:"flex",alignItems:"center",gap:"1rem",marginBottom:".7rem"}}>
                <div style={{width:50,height:50,borderRadius:"50%",background:"rgba(201,168,76,.12)",border:"2px solid rgba(201,168,76,.25)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontFamily:"'Playfair Display',serif",fontSize:"1rem",fontWeight:900,color:"#c9a84c"}}>{q.percentage}%</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:".88rem",fontWeight:700,color:"#fff"}}>{q.quizName}</div>
                  <div style={{fontSize:".72rem",color:"#8a9bb5",marginTop:".15rem"}}>{q.subject} · {new Date(q.createdAt).toLocaleDateString("en-IN")}</div>
                </div>
                <span style={{fontSize:".78rem",fontWeight:700,color: q.percentage>=80?"#4ecb71":q.percentage>=60?"#c9a84c":"#e05c5c"}}>{q.percentage>=80?"Excellent":q.percentage>=60?"Good":"Needs Work"}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
