import React, { useState } from "react";

const SESSIONS=[
  {student:"Arjun Kumar",  subject:"Mathematics · Class 10",time:"Today 5:00 PM",  status:"upcoming"},
  {student:"Priya Mehta",  subject:"Physics · JEE",         time:"Today 7:00 PM",  status:"upcoming"},
  {student:"Sneha Gupta",  subject:"Chemistry · Class 12",  time:"Yesterday",      status:"completed",rating:5},
  {student:"Amit Sharma",  subject:"Maths · Class 9",       time:"2 days ago",     status:"completed",rating:4},
];
const EARNINGS=[["₹8,400","This Week",7],["₹9,600","Last Week",8],["₹36,000","This Month",30],["₹2,14,000","Total",178]];
const s={
  page: {background:"#0a1628",minHeight:"100vh",paddingTop:58},
  inner:{maxWidth:1200,margin:"0 auto",padding:"2rem 1.5rem"},
  card: (b)=>({background:"#162038",border:`1px solid ${b||"rgba(255,255,255,.07)"}`,borderRadius:16,padding:"1.3rem"}),
  sh:   {fontFamily:"'Playfair Display',serif",fontSize:"1.05rem",fontWeight:900,color:"#fff",marginBottom:"1rem"},
  gold: {color:"#c9a84c"},
  muted:{color:"#8a9bb5",fontSize:".82rem"},
  btn:  (p)=>({background:p?"linear-gradient(135deg,#c9a84c,#e8c96a)":"transparent",color:p?"#0a1628":"#8a9bb5",border:p?"none":"1px solid rgba(255,255,255,.08)",borderRadius:50,padding:".5rem 1.2rem",cursor:"pointer",fontSize:".8rem",fontWeight:p?800:600}),
};
export default function TutorDashboard(){
  const[nav,setNav]=useState("Overview");
  const[av,setAv]=useState({Mon:true,Tue:true,Wed:false,Thu:true,Fri:true,Sat:true,Sun:false});
  const NAVS=["Overview","Sessions","Earnings","Availability","Settings"];
  return(
    <div style={s.page}>
      <div style={s.inner}>
        {/* Header */}
        <div style={{background:"linear-gradient(135deg,#162038,#0a1628)",border:"1px solid rgba(255,255,255,.07)",borderRadius:20,padding:"1.5rem 2rem",marginBottom:"1.5rem",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"1rem"}}>
          <div style={{display:"flex",alignItems:"center",gap:"1rem"}}>
            <div style={{width:66,height:66,borderRadius:"50%",background:"rgba(201,168,76,.12)",border:"3px solid #c9a84c",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem"}}>👨‍🔬</div>
            <div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.35rem",fontWeight:900,color:"#fff"}}>Dr. Ramesh Kumar</div>
              <div style={s.muted}>IIT Delhi · Physics & Mathematics · JEE/NEET</div>
              <div style={{display:"flex",alignItems:"center",gap:".5rem",marginTop:".3rem"}}>
                <span style={{color:"#c9a84c",fontSize:".85rem"}}>{"⭐".repeat(5)}</span>
                <strong style={{color:"#fff",fontSize:".82rem"}}>4.9</strong>
                <span style={s.muted}>· 342 reviews</span>
                <span style={{fontSize:".65rem",fontWeight:700,padding:".15rem .5rem",borderRadius:50,background:"rgba(78,203,113,.12)",color:"#4ecb71"}}>✓ Verified</span>
              </div>
            </div>
          </div>
          <div style={{display:"flex",gap:".6rem",flexWrap:"wrap"}}>
            <button style={s.btn(true)}>📅 Set Availability</button>
            <button style={s.btn(false)}>✏️ Edit Profile</button>
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"220px 1fr",gap:"1.5rem",alignItems:"start"}}>
          {/* Sidebar */}
          <div style={s.card()}>
            {NAVS.map(n=>(
              <div key={n} onClick={()=>setNav(n)} style={{padding:".65rem .9rem",borderRadius:10,cursor:"pointer",marginBottom:".3rem",background:nav===n?"rgba(201,168,76,.1)":"transparent",border:nav===n?"1px solid rgba(201,168,76,.25)":"1px solid transparent",color:nav===n?"#c9a84c":"#8a9bb5",fontSize:".85rem",fontWeight:nav===n?700:400}}>
                {{"Overview":"📊","Sessions":"📅","Earnings":"💰","Availability":"🕐","Settings":"⚙️"}[n]} {n}
              </div>
            ))}
            <div style={{marginTop:"1rem",padding:".9rem",background:"rgba(78,203,113,.08)",border:"1px solid rgba(78,203,113,.2)",borderRadius:12}}>
              <div style={{fontSize:".7rem",fontWeight:700,color:"#4ecb71",marginBottom:".2rem"}}>🟢 Status</div>
              <div style={{fontSize:".82rem",color:"#fff",fontWeight:700}}>Available Today</div>
              <div style={s.muted}>5 slots open</div>
            </div>
          </div>

          {/* Main */}
          <div>
            {/* Stats */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:".8rem",marginBottom:"1.2rem"}}>
              {[["₹36,000","This Month","💰","#c9a84c"],["30","Sessions","📅","#4a9eff"],["4.9★","Avg Rating","⭐","#c9a84c"],["178","Students","👨‍🎓","#4ecb71"]].map(([n,l,ic,cl])=>(
                <div key={l} style={{...s.card(),textAlign:"center"}}>
                  <div style={{fontSize:"1.4rem",marginBottom:".3rem"}}>{ic}</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.4rem",fontWeight:900,color:cl}}>{n}</div>
                  <div style={s.muted}>{l}</div>
                </div>
              ))}
            </div>

            {/* Sessions */}
            <div style={{...s.card(),marginBottom:"1.2rem"}}>
              <div style={s.sh}>📅 <span style={s.gold}>Sessions</span></div>
              <div style={{display:"flex",flexDirection:"column",gap:".55rem"}}>
                {SESSIONS.map((ss,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:".9rem",padding:".75rem 1rem",background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.05)",borderRadius:12}}>
                    <div style={{width:38,height:38,borderRadius:"50%",background:"rgba(201,168,76,.1)",border:"1.5px solid #c9a84c",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",flexShrink:0}}>👨‍🎓</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:".86rem",fontWeight:700,color:"#fff"}}>{ss.student}</div>
                      <div style={s.muted}>{ss.subject}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:".75rem",color:ss.status==="upcoming"?"#c9a84c":"#4ecb71",fontWeight:700}}>{ss.time}</div>
                      <span style={{fontSize:".62rem",fontWeight:700,padding:".12rem .45rem",borderRadius:50,background:ss.status==="upcoming"?"rgba(201,168,76,.12)":"rgba(78,203,113,.12)",color:ss.status==="upcoming"?"#c9a84c":"#4ecb71"}}>{ss.status==="upcoming"?"⏰ Upcoming":"✅ Done"}</span>
                      {ss.rating&&<div style={{color:"#c9a84c",fontSize:".72rem",marginTop:".15rem"}}>{"⭐".repeat(ss.rating)}</div>}
                    </div>
                    {ss.status==="upcoming"&&<div style={{display:"flex",gap:".4rem"}}><button style={s.btn(true)}>Join</button><button style={s.btn(false)}>Cancel</button></div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Earnings */}
            <div style={{...s.card(),marginBottom:"1.2rem"}}>
              <div style={s.sh}>💰 <span style={s.gold}>Earnings</span></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:".7rem",marginBottom:"1rem"}}>
                {EARNINGS.map(([amt,lbl,sess])=>(
                  <div key={lbl} style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.05)",borderRadius:12,padding:"1rem",textAlign:"center"}}>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.1rem",fontWeight:900,color:"#c9a84c"}}>{amt}</div>
                    <div style={{fontSize:".72rem",fontWeight:700,color:"#fff",margin:".2rem 0"}}>{lbl}</div>
                    <div style={s.muted}>{sess} sessions</div>
                  </div>
                ))}
              </div>
              <div style={{padding:".9rem 1.1rem",background:"rgba(78,203,113,.08)",border:"1px solid rgba(78,203,113,.2)",borderRadius:12,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:".5rem"}}>
                <div><div style={{fontSize:".7rem",color:"#4ecb71",fontWeight:700}}>Next Payout</div><div style={{fontSize:".88rem",fontWeight:700,color:"#fff"}}>₹8,400 · Friday</div></div>
                <button style={s.btn(true)}>💳 View Details</button>
              </div>
            </div>

            {/* Availability */}
            <div style={s.card()}>
              <div style={s.sh}>🕐 Weekly <span style={s.gold}>Availability</span></div>
              <div style={{display:"flex",gap:".6rem",flexWrap:"wrap",marginBottom:"1rem"}}>
                {Object.entries(av).map(([day,on])=>(
                  <button key={day} onClick={()=>setAv(a=>({...a,[day]:!a[day]}))} style={{padding:".45rem .95rem",borderRadius:50,border:`1.5px solid ${on?"rgba(78,203,113,.4)":"rgba(255,255,255,.08)"}`,background:on?"rgba(78,203,113,.12)":"transparent",color:on?"#4ecb71":"#8a9bb5",fontSize:".8rem",fontWeight:700,cursor:"pointer"}}>
                    {on?"✅":"❌"} {day}
                  </button>
                ))}
              </div>
              <button style={s.btn(true)}>💾 Save Availability</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
