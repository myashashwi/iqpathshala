import React, { useState } from "react";
import { Link } from "react-router-dom";

const stats = [
  { n:"500+", l:"Verified Tutors" },
  { n:"10K+", l:"Students" },
  { n:"4.9★", l:"Rating" },
  { n:"₹299", l:"From/hr" },
];
const features = [
  { icon:"📚", title:"CBSE Class 1–12",       desc:"All subjects, all chapters — live sessions, DPPs and weekly tests." },
  { icon:"⚛️", title:"JEE & NEET",            desc:"IIT & AIIMS-qualified tutors. 2-year programmes and crash courses." },
  { icon:"🌍", title:"IB / IGCSE / A-Levels", desc:"Cambridge, Edexcel and IB Diploma specialists." },
  { icon:"🎮", title:"Kids Zone (Class 1–5)", desc:"11 fun interactive activities — spelling, maths, phonics." },
  { icon:"🧠", title:"50,000+ MCQs",          desc:"Subject-wise quizzes with instant feedback and score tracking." },
  { icon:"💳", title:"Easy Payments",         desc:"UPI, cards, EMI. Razorpay secured. Cancel anytime." },
  { icon:"👨‍👩‍👧", title:"Parent Dashboard",    desc:"Track attendance, progress, scores and tutor feedback live." },
  { icon:"📊", title:"Student Dashboard",     desc:"Personal tracker, leaderboard, badges and learning analytics." },
  { icon:"🇬🇧", title:"English Grammar Hub",   desc:"All 12 tenses with formula, examples, quiz & study material — class-wise." },
];
const faqs = [
  { q:"How does IQ Pathshala work?", a:"Choose your class and subject, pick a tutor, book a free demo. After the demo, enrol in a plan and start learning — online or in-person." },
  { q:"How much does tutoring cost?", a:"Sessions start from ₹299/hr. Monthly plans from ₹999 for 1 subject to ₹6,499 for unlimited subjects. Free demo always included." },
  { q:"Are tutors verified?", a:"Yes. Every tutor goes through ID verification, degree check and a demo teaching evaluation before being listed." },
  { q:"Can I switch tutors?", a:"Absolutely. If unsatisfied within the first 3 sessions, we rematch you for free — no questions asked." },
  { q:"Do you offer home tutoring?", a:"Yes. We have tutors available for in-person home tuition in most major Indian cities. WhatsApp us to check availability." },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <div>
      {/* HERO */}
      <section style={{minHeight:"100vh",display:"flex",alignItems:"center",padding:"7rem 4% 4rem",position:"relative",overflow:"hidden",background:"linear-gradient(135deg,#08111f 0%,#0d1f3c 50%,#08111f 100%)"}}>
        <div style={{position:"absolute",inset:0,opacity:.032,backgroundImage:"linear-gradient(#c9a84c 1px,transparent 1px),linear-gradient(90deg,#c9a84c 1px,transparent 1px)",backgroundSize:"55px 55px"}}/>
        <div style={{position:"absolute",top:-80,right:-60,width:480,height:480,borderRadius:"50%",background:"radial-gradient(circle,rgba(30,63,126,.3) 0%,transparent 70%)",animation:"orbF 8s ease-in-out infinite"}}/>
        <div style={{position:"relative",zIndex:2,maxWidth:660}}>
          <div className="badge-pill" style={{marginBottom:"1.5rem"}}>🏆 India's #1 Online Tutoring Platform</div>
          <h1 style={{fontSize:"clamp(2.5rem,6vw,4.5rem)",fontWeight:900,color:"#fff",lineHeight:1.08,marginBottom:"1.1rem"}}>
            Expert <em style={{color:"#c9a84c"}}>Online Tutoring</em><br/>& Home Tuition<br/>in India
          </h1>
          <p style={{color:"#8a9bb5",fontSize:"1rem",lineHeight:1.75,marginBottom:"2rem",maxWidth:500}}>
            500+ verified tutors · CBSE Class 1–12 · JEE · NEET · IB · IGCSE · Free demo session
          </p>
          <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
            <Link to="/book-tutor" className="btn-gold">📅 Book Free Demo</Link>
            <Link to="/learn"      className="btn-outline">🎓 Explore Classes</Link>
          </div>
          <div style={{display:"flex",gap:"2.5rem",marginTop:"3rem",flexWrap:"wrap"}}>
            {stats.map(s=>(
              <div key={s.n}>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",fontWeight:900,color:"#c9a84c"}}>{s.n}</div>
                <div style={{fontSize:".7rem",color:"#8a9bb5",textTransform:"uppercase",letterSpacing:".06em",marginTop:".2rem"}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@keyframes orbF{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}`}</style>
      </section>

      {/* FEATURES */}
      <section className="sec">
        <div style={{textAlign:"center",marginBottom:"3rem"}}>
          <div className="sec-label">Why Choose Us</div>
          <h2 className="sec-title">Everything You Need to <em>Excel</em></h2>
        </div>
        <div className="grid-auto">
          {features.map(f=>(
            <div key={f.title} className="card">
              <div style={{fontSize:"2rem",marginBottom:".8rem"}}>{f.icon}</div>
              <h3 style={{fontSize:"1rem",color:"#fff",marginBottom:".3rem"}}>{f.title}</h3>
              <p style={{fontSize:".8rem",color:"#8a9bb5",lineHeight:1.65}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST */}
      <section className="sec-alt" style={{textAlign:"center"}}>
        <div className="sec-label">Trusted By</div>
        <h2 className="sec-title">Thousands of Families <em>Across India</em></h2>
        <div style={{display:"flex",gap:"1rem",flexWrap:"wrap",justifyContent:"center",marginTop:"1.5rem"}}>
          {["🏫 CBSE","🎓 ICSE","🌍 IB Diploma","⚛️ JEE Advanced","⚕️ NEET UG","📘 Cambridge IGCSE","🇬🇧 A-Levels","🏆 NTSE & Olympiads"].map(t=>(
            <span key={t} style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:50,padding:".38rem 1rem",fontSize:".78rem",color:"#8a9bb5"}}>{t}</span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <div className="sec-label">FAQ</div>
          <h2 className="sec-title">Frequently Asked <em>Questions</em></h2>
        </div>
        <div style={{maxWidth:720,margin:"0 auto"}}>
          {faqs.map((f,i)=>(
            <div key={i} style={{border:"1px solid rgba(255,255,255,.07)",borderRadius:14,marginBottom:".7rem",overflow:"hidden"}}>
              <div onClick={()=>setOpenFaq(openFaq===i?null:i)}
                style={{padding:"1rem 1.2rem",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",fontWeight:600,color:"#fff",fontSize:".9rem",background:"#162038"}}>
                <span>{f.q}</span><span style={{color:"#c9a84c",fontSize:"1.2rem",lineHeight:1}}>{openFaq===i?"−":"+"}</span>
              </div>
              {openFaq===i && (
                <div style={{padding:"1rem 1.2rem",color:"#8a9bb5",fontSize:".86rem",lineHeight:1.75,background:"rgba(255,255,255,.02)"}}>{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="sec-alt" style={{textAlign:"center"}}>
        <h2 className="sec-title">Start Your Learning Journey <em>Today</em></h2>
        <p style={{color:"#8a9bb5",marginBottom:"2rem",fontSize:".93rem"}}>Join 10,000+ students already achieving more with IQ Pathshala.</p>
        <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
          <Link to="/book-tutor" className="btn-gold">📅 Book Free Demo Session</Link>
          <a href="https://wa.me/919569363985" target="_blank" rel="noreferrer" className="btn-outline">💬 Chat on WhatsApp</a>
        </div>
      </section>
    </div>
  );
}
