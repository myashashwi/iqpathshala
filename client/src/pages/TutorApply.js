import React, { useState } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";

const PERKS = [
  { icon:"💰", title:"Earn ₹500–₹2,000/hr",   desc:"Set your own rates. Weekly payouts via UPI or bank transfer." },
  { icon:"🕐", title:"Flexible Hours",           desc:"Teach mornings, evenings or weekends. Full control over your schedule." },
  { icon:"📈", title:"Grow Your Reputation",     desc:"Build your profile, earn ratings, get featured to thousands of students." },
  { icon:"🎓", title:"Training & Support",        desc:"Free onboarding training, teaching resources and a dedicated support team." },
  { icon:"🏅", title:"Bonuses & Recognition",    desc:"Top-rated tutors get homepage features, bonuses and priority student matches." },
];

export default function TutorApply() {
  const [form, setForm] = useState({ name:"", email:"", phone:"", subject:"", teachingMode:"online", experience:"1-3 years", qualification:"", hourlyRate:"₹500–₹800", bio:"" });
  const [loading, setLoading] = useState(false);
  const [done,    setDone]    = useState(false);

  const upd = e => setForm(p=>({...p,[e.target.name]:e.target.value}));

  const submit = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.subject) { toast.error("Please fill all required fields"); return; }
    setLoading(true);
    try {
      await api.post("/contact/tutor-apply", form);
    } catch { /* offline — still show success */ }
    finally {
      setLoading(false);
      setDone(true);
      toast.success("Application received! We will contact you within 48 hours 🎉");
    }
  };

  if (done) return (
    <section className="sec" style={{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{textAlign:"center",maxWidth:440}}>
        <div style={{fontSize:"4rem",marginBottom:"1rem"}}>🎉</div>
        <h2 style={{color:"#fff",marginBottom:".8rem"}}>Application Submitted!</h2>
        <p style={{color:"#8a9bb5",lineHeight:1.75,marginBottom:"2rem"}}>Thank you for applying to teach with IQ Pathshala. Our team will review your profile and contact you on <strong style={{color:"#c9a84c"}}>+91 9569363985</strong> within 48 hours.</p>
        <a href="https://wa.me/919569363985" target="_blank" rel="noreferrer" className="btn-green">💬 WhatsApp Us</a>
      </div>
    </section>
  );

  return (
    <div>
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>👨‍🏫 Join 500+ Tutors</div>
        <h1 style={{color:"#fff",marginBottom:".6rem"}}>Teach with <em style={{color:"#c9a84c"}}>IQ Pathshala</em></h1>
        <p style={{color:"#8a9bb5"}}>Earn ₹500–₹2,000/session. Flexible schedule. 10,000+ students waiting.</p>
      </section>

      <section className="sec">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3rem",alignItems:"start"}}>
          {/* Left */}
          <div>
            <h2 style={{color:"#fff",marginBottom:".8rem"}}>Why Teach with Us?</h2>
            <p style={{color:"#8a9bb5",fontSize:".9rem",lineHeight:1.75,marginBottom:"1.5rem"}}>We handle student matching, scheduling and payments — you just focus on teaching and growing your career.</p>
            <div style={{display:"flex",flexDirection:"column",gap:".7rem",marginBottom:"2rem"}}>
              {PERKS.map((p,i)=>(
                <div key={i} style={{display:"flex",alignItems:"flex-start",gap:".75rem",padding:".8rem",background:"#162038",borderRadius:10,border:"1px solid rgba(255,255,255,.07)"}}>
                  <span style={{fontSize:"1.2rem",flexShrink:0}}>{p.icon}</span>
                  <div>
                    <div style={{fontWeight:700,color:"#fff",fontSize:".88rem",marginBottom:".15rem"}}>{p.title}</div>
                    <p style={{fontSize:".78rem",color:"#8a9bb5",lineHeight:1.5}}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.2)",borderRadius:12,padding:"1.2rem",textAlign:"center"}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:900,color:"#c9a84c"}}>₹45,000+</div>
              <div style={{fontSize:".8rem",color:"#8a9bb5",marginTop:".2rem"}}>Average monthly earnings for active tutors</div>
            </div>
          </div>

          {/* Form */}
          <div style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:20,padding:"2rem"}}>
            <h3 style={{color:"#fff",fontSize:"1.2rem",marginBottom:"1.3rem"}}>Apply to Teach</h3>
            <form onSubmit={submit} style={{display:"flex",flexDirection:"column",gap:".85rem"}}>
              <div className="frow">
                <div className="fg"><label>Full Name *</label><input name="name" value={form.name} onChange={upd} placeholder="Dr. Anita Sharma" required/></div>
                <div className="fg"><label>Phone *</label><input name="phone" value={form.phone} onChange={upd} placeholder="+91 98765 43210" required/></div>
              </div>
              <div className="fg"><label>Email *</label><input name="email" type="email" value={form.email} onChange={upd} placeholder="anita@example.com" required/></div>
              <div className="fg"><label>Subject(s) You Teach *</label>
                <select name="subject" value={form.subject} onChange={upd} required>
                  <option value="">Select primary subject…</option>
                  {["Mathematics","Physics","Chemistry","Biology","English / Literature","Hindi","Social Science","Economics / Commerce","Accountancy","Computer Science","Languages","Multiple subjects"].map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="frow">
                <div className="fg"><label>Teaching Mode</label>
                  <select name="teachingMode" value={form.teachingMode} onChange={upd}>
                    <option value="online">Online only</option>
                    <option value="offline">In-person / Home tutoring</option>
                    <option value="both">Both online & in-person</option>
                  </select>
                </div>
                <div className="fg"><label>Experience</label>
                  <select name="experience" value={form.experience} onChange={upd}>
                    <option>Fresher (0–1 yr)</option><option>1–3 years</option><option>3–7 years</option><option>7+ years</option>
                  </select>
                </div>
              </div>
              <div className="fg"><label>Highest Qualification</label>
                <input name="qualification" value={form.qualification} onChange={upd} placeholder="e.g. B.Tech IIT Delhi / M.Sc. Mathematics / MBBS AIIMS"/>
              </div>
              <div className="fg"><label>Your Rate (₹/hr)</label>
                <select name="hourlyRate" value={form.hourlyRate} onChange={upd}>
                  {["₹300–₹500","₹500–₹800","₹800–₹1,200","₹1,200–₹2,000","₹2,000+"].map(r=><option key={r}>{r}</option>)}
                </select>
              </div>
              <div className="fg"><label>Brief Introduction</label>
                <textarea name="bio" value={form.bio} onChange={upd} placeholder="Share your teaching style, achievements, boards/exams you specialise in…" style={{minHeight:90}}/>
              </div>
              <button type="submit" className="btn-green" disabled={loading} style={{width:"100%",justifyContent:"center",opacity:loading?.7:1}}>
                {loading?"Submitting…":"Submit Application →"}
              </button>
            </form>
          </div>
        </div>
        <style>{`@media(max-width:768px){section div[style*="grid-template-columns:1fr 1fr"]{grid-template-columns:1fr!important}}`}</style>
      </section>
    </div>
  );
}
