import React,{useState} from "react";
import {Link} from "react-router-dom";
const P=[{name:"IQ Pathshala",flag:"🇮🇳",price:"₹299/hr",rating:"4.9",score:94,iq:true,pros:["CBSE+JEE+NEET+IB+IGCSE in one place","Cheapest 1-on-1 from ₹299/hr","Free demo class always","Ola-style home tutor matching","11 kids activities + parent dashboard","WhatsApp + UPI + EMI"],cons:["AI solver coming soon","Newer brand"]},
{name:"BYJU'S",flag:"🇮🇳",price:"₹26K+/yr",rating:"3.6",score:62,pros:["Animated video lessons","Adaptive tech","Large content library"],cons:["Very expensive","Mostly recorded","3.6/5 rating","No IB/IGCSE"]},
{name:"Vedantu",flag:"🇮🇳",price:"Per pkg",rating:"4.7",score:74,pros:["Live WAVE classes","Strong JEE results","4.7/5 rating"],cons:["No IB/IGCSE","No home tuition","Large upfront fees"]},
{name:"Khan Academy",flag:"🇺🇸",price:"FREE",rating:"4.8",score:71,pros:["100% free forever","175M+ users","Khanmigo AI"],cons:["No CBSE/JEE/NEET/IB","No live tutoring","No Hindi"]},
{name:"Coursera",flag:"🇺🇸",price:"$59/mo",rating:"4.5",score:60,pros:["350+ uni partnerships","Degrees & certificates","Adult upskilling"],cons:["Not for school students","No Indian boards","No live tutoring"]},
{name:"Udemy",flag:"🇺🇸",price:"$10–200",rating:"1.9",score:45,pros:["250K+ courses","Affordable sales","Wide variety"],cons:["1.9/5 Trustpilot","No Indian curriculum","No live tutoring"]},
{name:"Preply",flag:"🌍",price:"$3–40",rating:"3.9",score:55,pros:["Language focus","180 countries","Live 1-on-1"],cons:["No Indian boards","Billing complaints","Unpredictable quality"]},];
const ROWS=[
  {cat:"Indian Curriculum",rows:[
    {f:"CBSE Class 1–12",v:["✅","✅","✅","⚠️","❌","❌","❌"]},
    {f:"JEE / NEET",v:["✅","✅","✅","❌","❌","❌","❌"]},
    {f:"IB / IGCSE",v:["✅","❌","❌","❌","❌","❌","⚠️"]},
    {f:"Hindi Support",v:["✅","✅","⚠️","❌","❌","❌","❌"]},
  ]},
  {cat:"Tutoring",rows:[
    {f:"Live 1-on-1",v:["✅","⚠️","✅","❌","❌","❌","✅"]},
    {f:"Home Tuition",v:["✅","❌","❌","❌","❌","❌","❌"]},
    {f:"Free Demo",v:["✅","❌","⚠️","—","⚠️","❌","⚠️"]},
    {f:"Starting Price",v:["₹299/hr","₹26K/yr","Per pkg","FREE","$59/mo","$10/c","$3/les"]},
  ]},
  {cat:"Kids & Parents",rows:[
    {f:"Kids Activities",v:["✅ 11","⚠️","⚠️","✅","❌","❌","❌"]},
    {f:"Parent Dashboard",v:["✅","✅","✅","✅","❌","❌","❌"]},
    {f:"Ola-style Matching",v:["✅","❌","❌","❌","❌","❌","❌"]},
  ]},
  {cat:"India-Specific",rows:[
    {f:"WhatsApp",v:["✅","❌","❌","❌","❌","❌","❌"]},
    {f:"UPI / Razorpay",v:["✅","✅","✅","❌","❌","❌","❌"]},
    {f:"Money-back",v:["✅","⚠️","⚠️","—","✅","✅","⚠️"]},
  ]},
];
const rv=v=>{if(v==="✅")return<span style={{color:"#4ecb71"}}>✅</span>;if(v==="❌")return<span style={{color:"#e05c5c"}}>❌</span>;return<span style={{color:"#fb923c",fontSize:".75rem",fontWeight:700}}>{v}</span>;};
const s={page:{background:"#0a1628",minHeight:"100vh",paddingTop:58},inner:{maxWidth:1100,margin:"0 auto",padding:"0 1.5rem"},sh:{fontFamily:"'Playfair Display',serif",fontSize:"clamp(1.3rem,3vw,2rem)",fontWeight:900,color:"#fff",marginBottom:".5rem"},em:{color:"#c9a84c",fontStyle:"italic"},sub:{color:"#8a9bb5",fontSize:".9rem",lineHeight:1.7},section:(bg)=>({background:bg||"#0a1628",padding:"3rem 0",borderTop:"1px solid rgba(255,255,255,.07)"})};
export default function GlobalComparison(){
  const[faq,setFaq]=useState(null);
  const FAQS=[
    {q:"Which is better — IQ Pathshala or BYJU'S?",a:"IQ Pathshala wins for most Indian students. BYJU's costs ₹26K–50K/year for recorded content with a 3.6/5 rating. IQ Pathshala offers live 1-on-1 from ₹299/hr, covers IB/IGCSE, and has a 4.9/5 rating with a free demo class."},
    {q:"Is Khan Academy good for CBSE students?",a:"Khan Academy is great for free supplementary learning but covers no CBSE, JEE, NEET, IB or IGCSE content. Use IQ Pathshala for your actual Indian board syllabus."},
    {q:"What is the cheapest 1-on-1 tutoring in India?",a:"IQ Pathshala at ₹299/hour with a free demo class — the most affordable verified 1-on-1 tutoring in India."},
    {q:"Which platform is best for IB Diploma in India?",a:"IQ Pathshala. It is the only major Indian platform with verified IB examiners and Cambridge-qualified tutors covering all HL/SL subjects."},
  ];
  return(
    <div style={s.page}>
      {/* Hero */}
      <div style={{textAlign:"center",padding:"3.5rem 1.5rem 2rem",background:"linear-gradient(135deg,#08111f,#0a1628)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 0%,rgba(201,168,76,.07),transparent 60%)"}}/>
        <h1 style={{...s.sh,fontSize:"clamp(1.8rem,4vw,2.8rem)",position:"relative",zIndex:1}}>IQ Pathshala vs <em style={s.em}>Every Major EdTech</em><br/>Platform — Global Comparison 2026</h1>
        <p style={{...s.sub,maxWidth:580,margin:".6rem auto 0",position:"relative",zIndex:1}}>We compared 15 platforms across 40+ features. Here's the honest truth about which platform is best for Indian students.</p>
      </div>

      {/* Winner */}
      <div style={{...s.inner,padding:"2rem 1.5rem"}}>
        <div style={{background:"linear-gradient(135deg,rgba(201,168,76,.1),rgba(201,168,76,.03))",border:"2px solid rgba(201,168,76,.3)",borderRadius:20,padding:"1.8rem 2rem",display:"flex",alignItems:"center",gap:"1.5rem",flexWrap:"wrap",position:"relative",overflow:"hidden",marginBottom:"2.5rem"}}>
          <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 80% 50%,rgba(201,168,76,.06),transparent 60%)"}}/>
          <div style={{fontSize:"3.5rem",flexShrink:0,position:"relative",zIndex:1}}>🏆</div>
          <div style={{flex:1,position:"relative",zIndex:1}}>
            <div style={{...s.sh,fontSize:"1.3rem",marginBottom:".35rem"}}>Verdict: <em style={s.em}>IQ Pathshala</em> Wins for Indian Students</div>
            <p style={s.sub}>Only platform covering CBSE+JEE+NEET+IB+IGCSE+Hindi+home tuition+Ola-style matching+WhatsApp+UPI — from ₹299/hr with free demo.</p>
            <div style={{display:"flex",gap:".45rem",flexWrap:"wrap",marginTop:".8rem"}}>
              {["✅ Best for CBSE","✅ Best for JEE/NEET","✅ Best for IB/IGCSE","✅ Cheapest 1-on-1","✅ Free Demo","✅ Ola Matching"].map(t=><span key={t} style={{fontSize:".7rem",fontWeight:700,padding:".2rem .6rem",borderRadius:50,background:"rgba(78,203,113,.12)",color:"#4ecb71"}}>{t}</span>)}
            </div>
          </div>
          <div style={{background:"linear-gradient(135deg,#c9a84c,#e8c96a)",color:"#0a1628",fontFamily:"'Playfair Display',serif",fontSize:"2rem",fontWeight:900,padding:"1rem 1.5rem",borderRadius:16,textAlign:"center",flexShrink:0,position:"relative",zIndex:1}}>9.4<span style={{fontSize:"1rem"}}>/10</span><div style={{fontFamily:"sans-serif",fontSize:".6rem",fontWeight:700}}>Overall Score</div></div>
        </div>

        {/* Scorecards */}
        <div style={s.sh}>Platform <em style={s.em}>Scorecards</em></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:"1rem",marginBottom:"2.5rem"}}>
          {P.map(p=>(
            <div key={p.name} style={{background:"#162038",border:`1px solid ${p.iq?"rgba(201,168,76,.4)":"rgba(255,255,255,.07)"}`,borderRadius:16,padding:"1.2rem",position:"relative",overflow:"hidden"}}>
              {p.iq&&<div style={{position:"absolute",top:0,right:0,background:"linear-gradient(135deg,#c9a84c,#e8c96a)",color:"#0a1628",fontSize:".58rem",fontWeight:900,padding:".2rem .65rem",borderRadius:"0 0 0 10px"}}>BEST FOR INDIA</div>}
              <div style={{display:"flex",alignItems:"center",gap:".7rem",marginBottom:".8rem"}}>
                <span style={{fontSize:"1.5rem"}}>{p.flag}</span>
                <div><div style={{fontSize:".92rem",fontWeight:800,color:"#fff"}}>{p.name}</div><div style={{fontSize:".72rem",color:"#8a9bb5"}}>{p.rating}★ · {p.price}</div></div>
                <div style={{marginLeft:"auto",fontFamily:"'Playfair Display',serif",fontSize:"1.3rem",fontWeight:900,color:p.iq?"#c9a84c":p.score>=70?"#4a9eff":"#8a9bb5"}}>{p.score}</div>
              </div>
              <div style={{marginBottom:".6rem"}}>{p.pros.map(t=><div key={t} style={{fontSize:".73rem",color:"#f5f0e8",padding:".15rem 0",display:"flex",gap:".35rem"}}><span style={{color:"#4ecb71",flexShrink:0}}>✅</span>{t}</div>)}</div>
              <div style={{paddingTop:".6rem",borderTop:"1px solid rgba(255,255,255,.05)"}}>{p.cons.map(t=><div key={t} style={{fontSize:".73rem",color:"#8a9bb5",padding:".15rem 0",display:"flex",gap:".35rem"}}><span style={{color:"#e05c5c",flexShrink:0}}>❌</span>{t}</div>)}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={s.sh}>Full <em style={s.em}>Feature Table</em></div>
        <div style={{overflowX:"auto",borderRadius:16,border:"1px solid rgba(255,255,255,.07)",marginBottom:"2.5rem"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:800}}>
            <thead><tr>
              <th style={{background:"#162038",padding:".8rem 1rem",fontSize:".7rem",fontWeight:800,textAlign:"left",borderBottom:"2px solid rgba(255,255,255,.07)",color:"#8a9bb5",textTransform:"uppercase",minWidth:180}}>Feature</th>
              {P.map(p=><th key={p.name} style={{background:p.iq?"rgba(201,168,76,.1)":"#162038",padding:".8rem .7rem",fontSize:".68rem",fontWeight:800,textAlign:"center",borderBottom:`2px solid ${p.iq?"#c9a84c":"rgba(255,255,255,.07)"}`,color:p.iq?"#c9a84c":"#8a9bb5",whiteSpace:"nowrap"}}>{p.flag} {p.name.split(" ")[0]}</th>)}
            </tr></thead>
            <tbody>
              {ROWS.map((cat,ci)=>(
                <React.Fragment key={ci}>
                  <tr><td colSpan={8} style={{background:"#1a2640",fontSize:".68rem",fontWeight:800,textTransform:"uppercase",color:"#c9a84c",padding:".45rem 1rem",letterSpacing:".07em"}}>{cat.cat}</td></tr>
                  {cat.rows.map((row,ri)=>(
                    <tr key={ri}>
                      <td style={{padding:".7rem 1rem",fontSize:".82rem",borderBottom:"1px solid rgba(255,255,255,.04)",fontWeight:600,color:"#f5f0e8"}}>{row.f}</td>
                      {row.v.map((v,vi)=><td key={vi} style={{padding:".7rem .7rem",fontSize:".82rem",borderBottom:"1px solid rgba(255,255,255,.04)",textAlign:"center",background:P[vi].iq?"rgba(201,168,76,.03)":"transparent"}}>{rv(v)}</td>)}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* FAQ */}
        <div style={{...s.sh,textAlign:"center"}}>Frequently Asked <em style={s.em}>Questions</em></div>
        <div style={{display:"flex",flexDirection:"column",gap:".7rem",maxWidth:800,margin:"1rem auto 2.5rem"}}>
          {FAQS.map((f,i)=>(
            <div key={i} style={{background:"#162038",border:`1px solid ${faq===i?"rgba(201,168,76,.3)":"rgba(255,255,255,.07)"}`,borderRadius:12,overflow:"hidden"}}>
              <div onClick={()=>setFaq(faq===i?null:i)} style={{padding:"1rem 1.2rem",fontSize:".9rem",fontWeight:700,color:"#fff",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:"1rem"}}>
                {f.q}<span style={{color:faq===i?"#c9a84c":"#8a9bb5",transition:"transform .2s",transform:faq===i?"rotate(180deg)":"none",flexShrink:0}}>▼</span>
              </div>
              {faq===i&&<div style={{padding:"0 1.2rem 1rem",fontSize:".85rem",color:"#8a9bb5",lineHeight:1.75,paddingTop:".8rem",borderTop:"1px solid rgba(255,255,255,.05)"}}>{f.a}</div>}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{background:"linear-gradient(135deg,#162038,#0a1628)",border:"1px solid rgba(201,168,76,.25)",borderRadius:20,padding:"2.5rem",textAlign:"center",marginBottom:"2rem"}}>
          <h2 style={{...s.sh,fontSize:"clamp(1.4rem,3vw,1.9rem)",textAlign:"center"}}>Start with the <em style={s.em}>Best Platform</em> for India</h2>
          <p style={{...s.sub,maxWidth:480,margin:".5rem auto 1.5rem"}}>After comparing 15 global platforms — IQ Pathshala covers every board, every exam, at the lowest price, with a free demo class.</p>
          <div style={{display:"flex",gap:".8rem",justifyContent:"center",flexWrap:"wrap"}}>
            <Link to="/book-tutor" style={{background:"linear-gradient(135deg,#c9a84c,#e8c96a)",color:"#0a1628",fontSize:".9rem",fontWeight:800,padding:".7rem 1.8rem",borderRadius:50,textDecoration:"none"}}>🎁 Book Free Demo</Link>
            <Link to="/tutor-request" style={{background:"transparent",border:"1px solid rgba(255,255,255,.15)",color:"#f5f0e8",fontSize:".88rem",fontWeight:600,padding:".7rem 1.5rem",borderRadius:50,textDecoration:"none"}}>🏠 Find Home Tutor</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
