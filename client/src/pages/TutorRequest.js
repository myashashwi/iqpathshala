import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const NEARBY = [
  {name:"Ms. Priya Sharma",qual:"M.Sc. Maths · IIT Delhi · 8 yrs",dist:"2.3 km",rate:"₹900/hr",rating:"4.9",reviews:218,avatar:"👩‍🏫",tags:["CBSE","Maths","JEE"]},
  {name:"Mr. Rahul Gupta", qual:"B.Tech · Science · 6 yrs",       dist:"3.1 km",rate:"₹700/hr",rating:"4.8",reviews:184,avatar:"👨‍🏫",tags:["CBSE","Science"]},
  {name:"Ms. Anjali Singh",qual:"IB Examiner · 10 yrs",            dist:"4.2 km",rate:"₹1,100/hr",rating:"5.0",reviews:156,avatar:"👩‍💻",tags:["IB","IGCSE"]},
  {name:"Ms. Sunita Reddy",qual:"M.A. English · 5 yrs",            dist:"5.8 km",rate:"₹850/hr", rating:"4.7",reviews:122,avatar:"👩‍🎓",tags:["English","Hindi"]},
];

const s={
  page:{background:"#0a1628",minHeight:"100vh",paddingTop:58},
  hero:{background:"linear-gradient(135deg,#08111f,#0d1f3c)",minHeight:"calc(100vh - 58px)",display:"flex",alignItems:"center",padding:"2rem 5%"},
  inner:{maxWidth:1100,margin:"0 auto",width:"100%"},
  grid2:{display:"grid",gridTemplateColumns:"1fr 440px",gap:"3rem",alignItems:"center"},
  h1:{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:900,color:"#fff",lineHeight:1.15,marginBottom:".8rem"},
  em:{color:"#c9a84c",fontStyle:"italic"},
  sub:{color:"#8a9bb5",fontSize:".93rem",lineHeight:1.75,marginBottom:"1.5rem"},
  card:{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:20,padding:"1.8rem"},
  lbl:{fontSize:".72rem",fontWeight:700,color:"#8a9bb5",textTransform:"uppercase",letterSpacing:".06em",marginBottom:".4rem",display:"block"},
  inp:{width:"100%",background:"rgba(255,255,255,.05)",border:"1.5px solid rgba(255,255,255,.08)",borderRadius:10,color:"#f5f0e8",fontFamily:"inherit",fontSize:".88rem",padding:".65rem 1rem",outline:"none",boxSizing:"border-box"},
  sel:{width:"100%",background:"#0d1f3c",border:"1.5px solid rgba(255,255,255,.08)",borderRadius:10,color:"#f5f0e8",fontFamily:"inherit",fontSize:".86rem",padding:".65rem 1rem",outline:"none",cursor:"pointer",boxSizing:"border-box"},
  row2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".8rem"},
  btn:(p)=>({background:p?"linear-gradient(135deg,#c9a84c,#e8c96a)":"transparent",color:p?"#0a1628":"#8a9bb5",border:p?"none":"1px solid rgba(255,255,255,.08)",borderRadius:50,padding:".7rem 1.5rem",cursor:"pointer",fontSize:p?".95rem":".82rem",fontWeight:p?800:600}),
  section:(bg)=>({background:bg||"#0a1628",padding:"3rem 5%",borderTop:"1px solid rgba(255,255,255,.07)"}),
  sh:{fontFamily:"'Playfair Display',serif",fontSize:"clamp(1.4rem,3vw,2rem)",fontWeight:900,color:"#fff",marginBottom:".4rem"},
};

const fmt=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;

export default function TutorRequest(){
  const[step,setStep]=useState("form");
  const[urgency,setUrg]=useState("today");
  const[form,setForm]=useState({address:"",board:"",cls:"",subject:"",name:"",phone:"",budget:"₹299–₹500/hour"});
  const[found,setFound]=useState(null);
  const[bookingId,setBID]=useState("");
  const[searchSec,setSS]=useState(360);
  const[acceptSec,setAS]=useState(420);
  const[notified,setNotified]=useState(0);
  const tmr=useRef(null);
  const upd=e=>setForm(p=>({...p,[e.target.name]:e.target.value}));

  useEffect(()=>{
    if(step==="searching"){
      setSS(360);setNotified(0);let c=0;
      tmr.current=setInterval(()=>{
        setSS(s=>s>0?s-1:0);
        c++;if(c<=4)setNotified(c);
        if(c===9){clearInterval(tmr.current);setFound(NEARBY[Math.floor(Math.random()*NEARBY.length)]);setStep("found");setAS(420);}
      },700);
    }
    if(step==="found"){
      tmr.current=setInterval(()=>{
        setAS(s=>{
          if(s<=1){clearInterval(tmr.current);toast.error("Time expired — searching again");setStep("searching");return 0;}
          return s-1;
        });
      },1000);
    }
    return()=>clearInterval(tmr.current);
  },[step]);

  const submit=()=>{
    if(!form.address||!form.board||!form.cls||!form.subject||!form.name||!form.phone){toast.error("Please fill all required fields");return;}
    setStep("searching");
  };

  const confirm=()=>{
    clearInterval(tmr.current);
    const id="IQ-HT-2026-"+Math.random().toString(36).substr(2,5).toUpperCase();
    setBID(id);setStep("confirmed");
    toast.success("🎉 Tutor booked! WhatsApp confirmation sent.");
  };

  if(step==="searching") return(
    <div style={{...s.page,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{textAlign:"center",maxWidth:480,padding:"2rem"}}>
        <div style={{position:"relative",width:180,height:180,margin:"0 auto 2rem"}}>
          {[0,1,2,3].map(i=>(
            <div key={i} style={{position:"absolute",borderRadius:"50%",border:`2px solid rgba(201,168,76,${1-i*.22})`,inset:i*(-28)+"px",animation:`rp 2s ease-out ${i*.5}s infinite`}}/>
          ))}
          <style>{`@keyframes rp{0%{transform:scale(1);opacity:1}100%{transform:scale(1.9);opacity:0}}`}</style>
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{width:80,height:80,borderRadius:"50%",background:"rgba(201,168,76,.12)",border:"3px solid #c9a84c",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2.2rem",boxShadow:"0 0 30px rgba(201,168,76,.3)"}}>📍</div>
          </div>
        </div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",fontWeight:900,color:"#fff",marginBottom:".5rem"}}>Finding tutors near you…</h2>
        <p style={{color:"#8a9bb5",fontSize:".9rem",lineHeight:1.7,marginBottom:"1.2rem"}}>Notifying all verified tutors within <strong style={{color:"#c9a84c"}}>10 km</strong></p>
        <div style={{display:"inline-flex",alignItems:"center",gap:".6rem",background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:50,padding:".55rem 1.3rem",fontSize:".9rem",fontWeight:700,color:"#fff",marginBottom:"1rem"}}>
          <span style={{width:8,height:8,background:"#4ecb71",borderRadius:"50%",animation:"bk 1s infinite"}}/>
          <style>{`@keyframes bk{0%,100%{opacity:1}50%{opacity:.2}}`}</style>
          Searching — <strong style={{color:"#c9a84c"}}>{fmt(searchSec)}</strong> remaining
        </div>
        {notified>0&&<div style={{background:"rgba(78,203,113,.1)",border:"1px solid rgba(78,203,113,.3)",borderRadius:50,padding:".4rem 1.1rem",fontSize:".82rem",fontWeight:700,color:"#4ecb71",marginBottom:"1.3rem",display:"inline-block"}}>📡 {notified} tutors notified nearby…</div>}
        <div style={{display:"flex",flexDirection:"column",gap:".55rem",textAlign:"left",marginBottom:"1.5rem"}}>
          {NEARBY.slice(0,notified).map((t,i)=>(
            <div key={i} style={{background:"#162038",border:"1px solid rgba(255,255,255,.06)",borderRadius:12,padding:".75rem 1rem",display:"flex",alignItems:"center",gap:".8rem",animation:"si .4s ease"}}>
              <style>{`@keyframes si{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}`}</style>
              <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(201,168,76,.12)",border:"2px solid #c9a84c",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",flexShrink:0}}>{t.avatar}</div>
              <div style={{flex:1}}><div style={{fontSize:".85rem",fontWeight:700,color:"#fff"}}>{t.name}</div><div style={{fontSize:".7rem",color:"#8a9bb5"}}>{t.dist} · {t.rate}</div></div>
              <span style={{fontSize:".65rem",fontWeight:700,padding:".15rem .5rem",borderRadius:50,background:"rgba(74,158,255,.12)",color:"#4a9eff"}}>📡 Notified</span>
            </div>
          ))}
        </div>
        <button onClick={()=>setStep("form")} style={s.btn(false)}>✕ Cancel Request</button>
      </div>
    </div>
  );

  if(step==="found"&&found) return(
    <div style={{...s.page,display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem"}}>
      <div style={{maxWidth:500,width:"100%"}}>
        <div style={{background:"rgba(78,203,113,.08)",border:"2px solid rgba(78,203,113,.3)",borderRadius:20,padding:"1.5rem",textAlign:"center",marginBottom:"1.2rem"}}>
          <div style={{fontSize:"3rem",marginBottom:".5rem",animation:"pi .5s cubic-bezier(.34,1.56,.64,1)"}}>🎉</div>
          <style>{`@keyframes pi{from{transform:scale(0)}to{transform:scale(1)}}`}</style>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:900,color:"#4ecb71"}}>Tutor Found!</div>
          <div style={{fontSize:".88rem",color:"#8a9bb5",marginTop:".3rem"}}>A verified tutor near you has accepted</div>
        </div>
        <div style={{...s.card,marginBottom:"1rem"}}>
          <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1rem"}}>
            <div style={{width:66,height:66,borderRadius:"50%",background:"rgba(201,168,76,.12)",border:"3px solid #c9a84c",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem",flexShrink:0,position:"relative"}}>
              {found.avatar}
              <div style={{position:"absolute",bottom:2,right:2,width:14,height:14,borderRadius:"50%",background:"#4ecb71",border:"2px solid #162038"}}/>
            </div>
            <div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.15rem",fontWeight:900,color:"#fff"}}>{found.name}</div>
              <div style={{fontSize:".75rem",color:"#8a9bb5"}}>{found.qual}</div>
              <div style={{display:"flex",alignItems:"center",gap:".3rem",marginTop:".2rem"}}>
                <span style={{color:"#c9a84c",fontSize:".8rem"}}>{"⭐".repeat(5)}</span>
                <strong style={{color:"#fff",fontSize:".8rem"}}>{found.rating}</strong>
                <span style={{color:"#8a9bb5",fontSize:".72rem"}}>({found.reviews} reviews)</span>
              </div>
            </div>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:".4rem",marginBottom:".9rem"}}>
            {found.tags.map(t=><span key={t} style={{fontSize:".68rem",fontWeight:700,padding:".2rem .6rem",borderRadius:50,background:"rgba(74,158,255,.12)",color:"#4a9eff"}}>{t}</span>)}
          </div>
          <div style={{display:"flex",gap:".6rem",marginBottom:".9rem",flexWrap:"wrap"}}>
            <div style={{flex:1,padding:".6rem .9rem",background:"rgba(45,212,191,.08)",border:"1px solid rgba(45,212,191,.2)",borderRadius:10,fontSize:".8rem",color:"#f5f0e8",minWidth:120}}>📍 <strong>{found.dist}</strong> away</div>
            <div style={{flex:1,padding:".6rem .9rem",background:"rgba(251,146,60,.08)",border:"1px solid rgba(251,146,60,.2)",borderRadius:10,fontSize:".8rem",color:"#fb923c",minWidth:120}}>⏱ ~12 min ETA</div>
          </div>
          <div style={{textAlign:"center",background:"#0d1f3c",borderRadius:14,padding:"1rem",marginBottom:".9rem"}}>
            <div style={{fontSize:".68rem",fontWeight:700,color:"#8a9bb5",textTransform:"uppercase",marginBottom:".3rem"}}>⏳ Accept within</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2.4rem",fontWeight:900,color:acceptSec<60?"#e05c5c":"#fb923c"}}>{fmt(acceptSec)}</div>
            <div style={{fontSize:".68rem",color:"#8a9bb5",marginTop:".2rem"}}>Request goes to next tutor after countdown</div>
            <div style={{height:6,background:"rgba(255,255,255,.07)",borderRadius:50,overflow:"hidden",marginTop:".6rem"}}>
              <div style={{height:"100%",width:(acceptSec/420*100)+"%",background:"linear-gradient(90deg,#4ecb71,#fb923c)",borderRadius:50,transition:"width 1s linear"}}/>
            </div>
          </div>
          <div style={{display:"flex",gap:".8rem"}}>
            <button onClick={confirm} style={{flex:1,background:"linear-gradient(135deg,#4ecb71,#7de098)",color:"#0a1628",fontSize:"1rem",fontWeight:900,padding:".85rem",borderRadius:50,border:"none",cursor:"pointer",boxShadow:"0 8px 24px rgba(78,203,113,.28)"}}>✅ Confirm Booking</button>
            <button onClick={()=>setStep("searching")} style={{background:"transparent",border:"1.5px solid rgba(255,255,255,.08)",color:"#8a9bb5",fontSize:".85rem",padding:".85rem 1.1rem",borderRadius:50,cursor:"pointer"}}>🔄 Other</button>
          </div>
        </div>
      </div>
    </div>
  );

  if(step==="confirmed"&&found) return(
    <div style={{...s.page,display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem"}}>
      <div style={{maxWidth:500,width:"100%",textAlign:"center"}}>
        <div style={{fontSize:"5rem",marginBottom:"1rem",animation:"pi .6s cubic-bezier(.34,1.56,.64,1)"}}>🏠✅</div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"2rem",fontWeight:900,color:"#4ecb71",marginBottom:".5rem"}}>Session Booked!</h2>
        <p style={{color:"#8a9bb5",fontSize:".9rem",lineHeight:1.7,marginBottom:"1.2rem"}}>Your home tutor is confirmed. WhatsApp confirmation within 2 minutes.</p>
        <div style={{display:"inline-flex",alignItems:"center",gap:".5rem",background:"#162038",border:"1px solid rgba(201,168,76,.3)",borderRadius:50,padding:".5rem 1.3rem",fontFamily:"'Playfair Display',serif",fontSize:"1rem",fontWeight:900,color:"#c9a84c",marginBottom:"1.2rem"}}>📋 {bookingId}</div>
        <div style={{...s.card,textAlign:"left",marginBottom:"1.2rem"}}>
          {[["👩‍🏫","Tutor",found.name],["📚","Subject",`${form.subject} · ${form.cls} · ${form.board}`],["📍","Location",form.address],["💰","Rate",`${found.rate} · Pay after 1st session`]].map(([ic,lb,vl])=>(
            <div key={lb} style={{display:"flex",gap:".8rem",padding:".55rem 0",borderBottom:"1px solid rgba(255,255,255,.05)",alignItems:"center"}}>
              <span style={{fontSize:"1.1rem",width:26,textAlign:"center",flexShrink:0}}>{ic}</span>
              <div><div style={{fontSize:".65rem",fontWeight:700,color:"#8a9bb5",textTransform:"uppercase"}}>{lb}</div><div style={{fontSize:".88rem",fontWeight:700,color:"#f5f0e8"}}>{vl}</div></div>
            </div>
          ))}
        </div>
        <div style={{display:"flex",gap:".8rem",justifyContent:"center",flexWrap:"wrap"}}>
          <a href={`https://wa.me/919876543210?text=My+booking+is+${bookingId}`} target="_blank" rel="noreferrer" style={{background:"linear-gradient(135deg,#25d366,#1ebe59)",color:"#fff",fontSize:".88rem",fontWeight:800,padding:".7rem 1.4rem",borderRadius:50,textDecoration:"none"}}>💬 WhatsApp</a>
          <Link to="/dashboard" style={{background:"linear-gradient(135deg,#c9a84c,#e8c96a)",color:"#0a1628",fontSize:".88rem",fontWeight:800,padding:".7rem 1.4rem",borderRadius:50,textDecoration:"none"}}>📊 Dashboard</Link>
          <button onClick={()=>{setStep("form");setForm({address:"",board:"",cls:"",subject:"",name:"",phone:"",budget:"₹299–₹500/hour"});}} style={{background:"transparent",border:"1px solid rgba(255,255,255,.08)",color:"#8a9bb5",fontSize:".85rem",padding:".7rem 1.2rem",borderRadius:50,cursor:"pointer"}}>🔄 New Request</button>
        </div>
      </div>
    </div>
  );

  // Main form (step==="form")
  return(
    <div style={s.page}>
      <div style={s.hero}>
        <div style={s.inner}>
          <div style={s.grid2}>
            <div>
              <div style={{display:"inline-flex",alignItems:"center",gap:".5rem",background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.25)",padding:".35rem 1rem",borderRadius:50,fontSize:".72rem",fontWeight:700,color:"#c9a84c",textTransform:"uppercase",letterSpacing:".08em",marginBottom:"1.2rem"}}>
                <span style={{width:6,height:6,background:"#c9a84c",borderRadius:"50%",display:"inline-block",animation:"bk 1.5s infinite"}}/>
                Like Ola — but for Home Tutoring
              </div>
              <h1 style={s.h1}>Request a <em style={s.em}>Home Tutor</em><br/>Nearby tutors <em style={s.em}>accept</em><br/>in minutes</h1>
              <p style={s.sub}>Submit one request. All verified tutors near you get notified instantly. First available accepts — you confirm. Simple as booking a cab.</p>
              {[["1","Fill your address, subject & class"],["2","All verified tutors within 10 km get notified"],["3","Nearest available tutor accepts"],["4","You confirm within 7 min — tutor comes home 🏠"]].map(([n,t])=>(
                <div key={n} style={{display:"flex",alignItems:"center",gap:".8rem",marginBottom:".6rem"}}>
                  <div style={{width:28,height:28,borderRadius:"50%",background:"rgba(201,168,76,.12)",border:"1px solid rgba(201,168,76,.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:".75rem",fontWeight:800,color:"#c9a84c",flexShrink:0}}>{n}</div>
                  <div style={{fontSize:".88rem",color:"#f5f0e8"}}>{t}</div>
                </div>
              ))}
              <div style={{display:"flex",gap:"2rem",marginTop:"1.5rem",flexWrap:"wrap"}}>
                {[["500+","Verified Tutors"],["<7 min","Avg Accept"],["₹299/hr","Starting"],["4.9★","Rating"]].map(([n,l])=>(
                  <div key={n}><div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.4rem",fontWeight:900,color:"#c9a84c"}}>{n}</div><div style={{fontSize:".68rem",color:"#8a9bb5",textTransform:"uppercase"}}>{l}</div></div>
                ))}
              </div>
            </div>

            <div style={s.card}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.1rem",fontWeight:900,color:"#fff",marginBottom:".25rem"}}>📍 Find a Tutor Near You</div>
              <div style={{fontSize:".75rem",color:"#8a9bb5",marginBottom:"1.3rem"}}>Fill details → Nearby tutors notified instantly</div>
              <div style={{display:"flex",flexDirection:"column",gap:".85rem"}}>
                <div><label style={s.lbl}>Your Address / Area *</label>
                  <div style={{display:"flex",gap:".5rem"}}>
                    <input style={{...s.inp,flex:1}} name="address" value={form.address} onChange={upd} placeholder="e.g. Sector 18, Noida"/>
                    <button onClick={()=>{if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>{setForm(f=>({...f,address:`Location detected (${p.coords.latitude.toFixed(3)}, ${p.coords.longitude.toFixed(3)})`}));});}} style={{background:"rgba(74,158,255,.12)",border:"1.5px solid rgba(74,158,255,.3)",color:"#4a9eff",fontSize:".75rem",fontWeight:700,padding:".65rem .9rem",borderRadius:10,cursor:"pointer",whiteSpace:"nowrap"}}>🎯 Auto</button>
                  </div>
                </div>
                <div style={s.row2}>
                  <div><label style={s.lbl}>Board *</label>
                    <select style={s.sel} name="board" value={form.board} onChange={upd}>
                      <option value="">Select board</option>
                      {["CBSE","ICSE","State Board","IB Diploma","Cambridge IGCSE","A-Levels","JEE Prep","NEET Prep"].map(b=><option key={b}>{b}</option>)}
                    </select>
                  </div>
                  <div><label style={s.lbl}>Class *</label>
                    <select style={s.sel} name="cls" value={form.cls} onChange={upd}>
                      <option value="">Select class</option>
                      {["Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12"].map(c=><option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div><label style={s.lbl}>Subject(s) *</label><input style={s.inp} name="subject" value={form.subject} onChange={upd} placeholder="e.g. Mathematics, Physics"/></div>
                <div style={s.row2}>
                  <div><label style={s.lbl}>Your Name *</label><input style={s.inp} name="name" value={form.name} onChange={upd} placeholder="Full name"/></div>
                  <div><label style={s.lbl}>WhatsApp *</label><input style={s.inp} name="phone" value={form.phone} onChange={upd} placeholder="+91 98765 43210"/></div>
                </div>
                <div>
                  <label style={s.lbl}>When do you need a tutor?</label>
                  <div style={{display:"flex",gap:".45rem",flexWrap:"wrap"}}>
                    {[["today","🔴 Today"],["tomorrow","🟡 Tomorrow"],["thisweek","🟢 This Week"],["flexible","📅 Flexible"]].map(([v,l])=>(
                      <button key={v} onClick={()=>setUrg(v)} style={{padding:".38rem .9rem",borderRadius:50,fontSize:".75rem",fontWeight:700,border:`1.5px solid ${urgency===v?"rgba(201,168,76,.4)":"rgba(255,255,255,.08)"}`,background:urgency===v?"rgba(201,168,76,.12)":"transparent",color:urgency===v?"#c9a84c":"#8a9bb5",cursor:"pointer"}}>{l}</button>
                    ))}
                  </div>
                </div>
                <div><label style={s.lbl}>Budget per hour</label>
                  <select style={s.sel} name="budget" value={form.budget} onChange={upd}>
                    {["₹299–₹500/hour","₹500–₹800/hour","₹800–₹1,200/hour","₹1,200+/hour"].map(b=><option key={b}>{b}</option>)}
                  </select>
                </div>
                <button onClick={submit} style={{...s.btn(true),width:"100%",display:"block",padding:".85rem",boxShadow:"0 8px 28px rgba(201,168,76,.3)",fontSize:"1rem"}}>🔍 Find Tutors Near Me →</button>
                <div style={{display:"flex",justifyContent:"center",gap:"1rem",flexWrap:"wrap"}}>
                  {["🔒 Free to request","✅ Verified tutors","💬 WhatsApp confirm"].map(t=><span key={t} style={{fontSize:".67rem",color:"#8a9bb5"}}>{t}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
