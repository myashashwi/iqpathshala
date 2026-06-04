import React from "react";
import { Link } from "react-router-dom";

const ROWS = [
  ["Starting Price",         "₹299/hr",       "₹400/hr", "₹500/hr", "₹350/hr", "₹300/hr"],
  ["Free Demo Session",      "✓ Free",         "Paid",    "Paid",    "✓",       "Partial"],
  ["1-on-1 Live Classes",    "✓",              "✓",       "✗",       "✓",       "✓"],
  ["Home Tuition Option",    "✓",              "✗",       "✗",       "✓",       "✓"],
  ["100% Verified Tutors",   "✓ All",          "Partial", "✓",       "✗",       "✗"],
  ["Parent Dashboard",       "✓",              "✓",       "✓",       "✗",       "✗"],
  ["Kids Zone Activities",   "✓ 11 Games",     "✗",       "Partial", "✗",       "✗"],
  ["MCQ Quiz Bank",          "✓ 50,000+",      "✓",       "✓",       "✗",       "✗"],
  ["Free Study Material",    "✓ PDF + Notes",  "Limited", "Limited", "✗",       "✗"],
  ["WhatsApp Doubt Support", "✓ 24/7",         "✗",       "✗",       "✗",       "✗"],
  ["IB / IGCSE / A-Level",   "✓",              "Limited", "✗",       "Limited", "Limited"],
  ["Free Tutor Switch",      "✓ Unlimited",    "Limited", "✗",       "✓",       "✓"],
  ["Cancel Anytime",         "✓ No lock-in",   "Monthly", "Annual",  "✓",       "✓"],
  ["Money-back Guarantee",   "✓ 3 sessions",   "Partial", "✗",       "✗",       "✗"],
  ["Avg Student Rating",     "4.9 ★",          "4.5 ★",   "4.1 ★",   "4.2 ★",   "4.3 ★"],
];

const COLS = ["Feature","⭐ IQ Pathshala","Vedantu","BYJU'S","UrbanPro","Superprof"];

export default function Compare() {
  return (
    <div>
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>⚖️ Honest Comparison</div>
        <h1 style={{color:"#fff",marginBottom:".6rem"}}>IQ Pathshala vs <em style={{color:"#c9a84c"}}>The Rest</em></h1>
        <p style={{color:"#8a9bb5"}}>See why thousands of families choose IQ Pathshala over other platforms.</p>
      </section>
      <section className="sec">
        <div style={{overflowX:"auto",marginBottom:"3rem"}}>
          <table style={{width:"100%",borderCollapse:"separate",borderSpacing:0,borderRadius:16,overflow:"hidden",minWidth:680}}>
            <thead>
              <tr>
                {COLS.map((c,i)=>(
                  <th key={c} style={{padding:".85rem 1rem",textAlign: i===0?"left":"center",background: i===1?"linear-gradient(135deg,rgba(201,168,76,.2),rgba(201,168,76,.05))":"#111a2e",color: i===1?"#c9a84c":"#fff",fontFamily:"'Playfair Display',serif",fontSize:".95rem",borderBottom: i===1?"2px solid rgba(201,168,76,.35)":"1px solid rgba(255,255,255,.07)"}}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row,ri)=>(
                <tr key={ri}>
                  {row.map((cell,ci)=>(
                    <td key={ci} style={{padding:".82rem 1rem",textAlign: ci===0?"left":"center",borderBottom:"1px solid rgba(255,255,255,.05)",background: ci===1?"rgba(201,168,76,.04)":"#162038",color: ci===0?"#f5f0e8":ci===1?cell.startsWith("✓")?"#c9a84c":"#f5f0e8":cell==="✓"?"#4ecb71":cell==="✗"?"#e05c5c":"#8a9bb5",fontWeight: ci===1?700:400,fontSize:".85rem"}}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid-4" style={{marginBottom:"3rem"}}>
          {[["🏆","Best Value","Starting at ₹299/hr — 40% cheaper than competitors with better tutor quality."],
            ["✅","100% Verified","Every tutor is degree-verified and background-checked — unlike most platforms."],
            ["🔄","No Lock-in","Cancel anytime, switch tutors freely. No annual contracts unlike BYJU'S."],
            ["💬","WhatsApp Support","24/7 doubt resolution on WhatsApp — no other platform offers this."]
          ].map(([icon,title,desc])=>(
            <div key={title} className="card" style={{textAlign:"center"}}>
              <div style={{fontSize:"2rem",marginBottom:".6rem"}}>{icon}</div>
              <h3 style={{fontSize:"1rem",color:"#fff",marginBottom:".4rem"}}>{title}</h3>
              <p style={{fontSize:".8rem",color:"#8a9bb5",lineHeight:1.65}}>{desc}</p>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center"}}>
          <h2 className="sec-title">Ready to Make the <em>Right Choice?</em></h2>
          <p style={{color:"#8a9bb5",marginBottom:"2rem",fontSize:".93rem"}}>Book your free demo — no commitment, no payment required.</p>
          <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
            <Link to="/book-tutor" className="btn-gold">📅 Book Free Demo</Link>
            <Link to="/payment"    className="btn-outline">💳 View Pricing</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
