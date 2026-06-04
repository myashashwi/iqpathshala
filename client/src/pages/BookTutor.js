import React, { useState } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";

const TUTORS = [
  { id:"1", name:"Dr. Anita Sharma", subj:"Mathematics · JEE", qual:"IIT Delhi", rate:"₹800/hr", rating:4.9, avatar:"👩‍🏫" },
  { id:"2", name:"Mr. Rahul Verma",  subj:"Physics · Chemistry", qual:"IIT Bombay", rate:"₹1,000/hr", rating:4.8, avatar:"👨‍🔬" },
  { id:"3", name:"Ms. Kavya Reddy",  subj:"Mathematics · Class 6–10", qual:"NIT Trichy", rate:"₹500/hr", rating:4.9, avatar:"👩‍🏫" },
];
const SLOTS = ["9:00 AM","11:00 AM","2:00 PM","3:00 PM","5:00 PM","6:00 PM","7:00 PM"];
const DATES = ["Today","Tomorrow","Day after","Thu","Fri"];

// 4-step booking wizard: Details → Tutor → Slot → Confirm
export default function BookTutor() {
  const [step,  setStep]  = useState(1);
  const [form,  setForm]  = useState({ studentName:"", phone:"", email:"", studentClass:"", subject:"", goals:"", mode:"online" });
  const [tutor, setTutor] = useState(null);
  const [date,  setDate]  = useState(null);
  const [slot,  setSlot]  = useState(null);
  const [done,  setDone]  = useState(false);
  const [loading,setLoading]=useState(false);

  const upd = e => setForm(p=>({...p,[e.target.name]:e.target.value}));

  const step1ok = form.studentName && form.phone && form.email;
  const step2ok = tutor !== null;
  const step3ok = slot !== null;

  const confirm = async () => {
    setLoading(true);
    try {
      await api.post("/contact/book-demo", {
        studentName: form.studentName, phone: form.phone, email: form.email,
        studentClass: form.studentClass, subject: form.subject,
        tutorName: TUTORS.find(t=>t.id===tutor)?.name,
        slot: `${DATES[date]} · ${SLOTS[slot]}`, goals: form.goals, mode: form.mode,
      });
    } catch { /* ignore — offline */ }
    finally {
      setLoading(false);
      setDone(true);
      toast.success("Demo booked! Check WhatsApp for confirmation 🎉");
    }
  };

  const steps = ["① Details","② Tutor","③ Slot","④ Confirm"];
  const pill = (i) => ({
    display:"flex",alignItems:"center",gap:".5rem",padding:".45rem 1rem",borderRadius:50,fontSize:".8rem",fontWeight:700,
    border: step===i+1?"1.5px solid rgba(201,168,76,.35)":i<step-1?"1.5px solid rgba(78,203,113,.3)":"1.5px solid rgba(255,255,255,.08)",
    color:  step===i+1?"#c9a84c":i<step-1?"#4ecb71":"#8a9bb5",
    background: step===i+1?"rgba(201,168,76,.12)":i<step-1?"rgba(78,203,113,.08)":"transparent",
  });

  if (done) return (
    <section className="sec" style={{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{textAlign:"center",maxWidth:440}}>
        <div style={{fontSize:"4rem",marginBottom:"1rem"}}>🎉</div>
        <h2 style={{color:"#fff",marginBottom:".8rem"}}>Demo Booked!</h2>
        <p style={{color:"#8a9bb5",lineHeight:1.75,marginBottom:"2rem"}}>Your free 45-minute demo session with <strong style={{color:"#c9a84c"}}>{TUTORS.find(t=>t.id===tutor)?.name}</strong> has been booked for <strong style={{color:"#fff"}}>{DATES[date]} · {SLOTS[slot]}</strong>.<br/>You'll receive a WhatsApp confirmation and Zoom link shortly.</p>
        <a href="https://wa.me/919569363985" target="_blank" rel="noreferrer" className="btn-green">💬 Open WhatsApp</a>
      </div>
    </section>
  );

  return (
    <div>
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>📅 Free Demo Session</div>
        <h1 style={{color:"#fff",marginBottom:".6rem"}}>Book Your <em style={{color:"#c9a84c"}}>Free Demo</em></h1>
        <p style={{color:"#8a9bb5"}}>No payment required · 45 minutes · Cancel anytime</p>
      </section>

      <section className="sec">
        {/* Step bar */}
        <div style={{display:"flex",gap:".6rem",flexWrap:"wrap",marginBottom:"2.5rem",alignItems:"center"}}>
          {steps.map((s,i)=>(
            <React.Fragment key={s}>
              <div style={pill(i)}>{i<step-1?"✓ ":""}{s}</div>
              {i<steps.length-1 && <span style={{color:"rgba(255,255,255,.15)",fontSize:"1.2rem"}}>›</span>}
            </React.Fragment>
          ))}
        </div>

        <div style={{maxWidth:620}}>
          {/* STEP 1 */}
          {step===1 && (
            <div>
              <h3 style={{color:"#fff",marginBottom:"1.2rem"}}>Tell Us About the Student</h3>
              <div style={{display:"flex",flexDirection:"column",gap:".85rem"}}>
                <div className="frow">
                  <div className="fg"><label>Student Name *</label><input name="studentName" value={form.studentName} onChange={upd} placeholder="Riya Kapoor" required/></div>
                  <div className="fg"><label>Parent's Phone *</label><input name="phone" value={form.phone} onChange={upd} placeholder="+91 98765 43210" required/></div>
                </div>
                <div className="fg"><label>Email *</label><input name="email" type="email" value={form.email} onChange={upd} placeholder="riya@example.com" required/></div>
                <div className="frow">
                  <div className="fg"><label>Class / Level</label>
                    <select name="studentClass" value={form.studentClass} onChange={upd}>
                      <option value="">Select class…</option>
                      {["Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12","JEE","NEET","IB/IGCSE"].map(c=><option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="fg"><label>Subject</label>
                    <select name="subject" value={form.subject} onChange={upd}>
                      <option value="">Select subject…</option>
                      {["Mathematics","Physics","Chemistry","Biology","English","Social Science","Accountancy","Computer Science","Multiple","Other"].map(s=><option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="fg"><label>Mode</label>
                  <select name="mode" value={form.mode} onChange={upd}>
                    <option value="online">Online (Video Call)</option>
                    <option value="offline">In-Person / Home Tuition</option>
                    <option value="either">Either works</option>
                  </select>
                </div>
                <div className="fg"><label>Goals / Weak Areas</label><textarea name="goals" value={form.goals} onChange={upd} placeholder="e.g. Struggling with trigonometry, want 90% in boards…" style={{minHeight:80}}/></div>
                <button className="btn-gold" onClick={()=>step1ok?setStep(2):toast.error("Please fill all required fields")} style={{alignSelf:"flex-start"}}>Next: Choose Tutor →</button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step===2 && (
            <div>
              <h3 style={{color:"#fff",marginBottom:".5rem"}}>Pick Your Tutor</h3>
              <p style={{color:"#8a9bb5",fontSize:".86rem",marginBottom:"1.2rem"}}>Matched to your subject and class. All tutors offer a free demo.</p>
              {TUTORS.map(t=>(
                <div key={t.id} onClick={()=>setTutor(t.id)}
                  style={{background: tutor===t.id?"rgba(201,168,76,.08)":"#162038",border: tutor===t.id?"1.5px solid #c9a84c":"1.5px solid rgba(255,255,255,.07)",borderRadius:12,padding:"1.1rem",cursor:"pointer",display:"flex",alignItems:"center",gap:"1rem",marginBottom:".7rem",transition:"all .2s"}}>
                  <input type="radio" readOnly checked={tutor===t.id} style={{accentColor:"#c9a84c"}}/>
                  <div style={{width:50,height:50,borderRadius:"50%",background:"linear-gradient(135deg,#0a1628,#c9a84c)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem",flexShrink:0}}>{t.avatar}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,color:"#fff",fontSize:".9rem"}}>{t.name}</div>
                    <div style={{fontSize:".73rem",color:"#c9a84c"}}>{t.subj}</div>
                    <div style={{fontSize:".73rem",color:"#8a9bb5"}}>{t.qual} · ★{t.rating} · {t.rate}</div>
                  </div>
                </div>
              ))}
              <div style={{display:"flex",gap:".7rem",marginTop:"1.2rem"}}>
                <button className="btn-outline" onClick={()=>setStep(1)}>← Back</button>
                <button className="btn-gold" onClick={()=>step2ok?setStep(3):toast.error("Please select a tutor")}>Next: Pick Slot →</button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step===3 && (
            <div>
              <h3 style={{color:"#fff",marginBottom:".5rem"}}>Choose Date & Time</h3>
              <p style={{color:"#8a9bb5",fontSize:".86rem",marginBottom:"1.2rem"}}>Free 45-min demo. Pick what suits you.</p>
              <div style={{display:"flex",gap:".5rem",marginBottom:"1rem",flexWrap:"wrap"}}>
                {DATES.map((d,i)=>(
                  <div key={i} onClick={()=>setDate(i)}
                    style={{padding:".55rem 1rem",borderRadius:8,border: date===i?"1.5px solid #c9a84c":"1.5px solid rgba(255,255,255,.1)",background: date===i?"rgba(201,168,76,.12)":"rgba(255,255,255,.04)",color: date===i?"#c9a84c":"#8a9bb5",cursor:"pointer",fontSize:".84rem",fontWeight:600,textAlign:"center"}}>
                    {d}
                  </div>
                ))}
              </div>
              <p style={{fontSize:".78rem",color:"#8a9bb5",marginBottom:".8rem"}}>Available times (IST):</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))",gap:".6rem"}}>
                {SLOTS.map((s,i)=>(
                  <div key={i} onClick={()=>setSlot(i)}
                    style={{background: slot===i?"rgba(201,168,76,.12)":"rgba(255,255,255,.04)",border: slot===i?"1.5px solid #c9a84c":"1.5px solid rgba(255,255,255,.1)",borderRadius:8,padding:".6rem",textAlign:"center",cursor:"pointer",fontSize:".84rem",fontWeight:600,color: slot===i?"#c9a84c":"#8a9bb5"}}>
                    {s}
                  </div>
                ))}
              </div>
              <div style={{display:"flex",gap:".7rem",marginTop:"1.2rem"}}>
                <button className="btn-outline" onClick={()=>setStep(2)}>← Back</button>
                <button className="btn-gold" onClick={()=>step3ok?setStep(4):toast.error("Please select a time slot")}>Next: Confirm →</button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step===4 && (
            <div>
              <h3 style={{color:"#fff",marginBottom:"1rem"}}>✅ Confirm Your Demo</h3>
              <div style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"1.3rem",marginBottom:"1.2rem"}}>
                {[
                  ["Student",  form.studentName],
                  ["Subject",  form.subject||"—"],
                  ["Tutor",    TUTORS.find(t=>t.id===tutor)?.name||"—"],
                  ["Date & Time", date!==null&&slot!==null?`${DATES[date]} · ${SLOTS[slot]} IST`:"—"],
                  ["Mode",     form.mode],
                  ["Fee",      "FREE 🎉"],
                ].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:".5rem 0",borderBottom:"1px solid rgba(255,255,255,.05)",fontSize:".86rem"}}>
                    <span style={{color:"#8a9bb5"}}>{k}</span>
                    <span style={{color: k==="Tutor"?"#c9a84c":k==="Fee"?"#4ecb71":"#fff",fontWeight:600}}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{background:"rgba(78,203,113,.07)",border:"1px solid rgba(78,203,113,.2)",borderRadius:10,padding:".85rem",fontSize:".8rem",color:"#8a9bb5",marginBottom:"1.2rem"}}>
                📱 You will receive a WhatsApp confirmation and Zoom link 30 minutes before your session.
              </div>
              <div style={{display:"flex",gap:".7rem"}}>
                <button className="btn-outline" onClick={()=>setStep(3)}>← Back</button>
                <button className="btn-gold" onClick={confirm} disabled={loading} style={{flex:1,justifyContent:"center"}}>
                  {loading?"Booking…":"🎓 Confirm Free Demo Booking"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
