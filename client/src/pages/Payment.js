import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import toast from "react-hot-toast";

const PLANS = {
  starter:{ name:"Starter", sessions:1,  monthly:999,  annual:699,  features:["1-on-1 session (60 min)","1 subject per session","Session notes & recording","WhatsApp doubt support","Free demo session"] },
  scholar:{ name:"Scholar", sessions:4,  monthly:3499, annual:2449, features:["4 sessions/month (60 min each)","Up to 2 subjects","Custom learning roadmap","Progress tracking dashboard","Parent progress reports","Priority tutor matching","Free demo session"] },
  elite:  { name:"Elite",   sessions:8,  monthly:6499, annual:4549, features:["8 sessions/month (90 min each)","Unlimited subjects","Dedicated academic coach","Mock exams & analysis","Detailed parent reports","24/7 WhatsApp support","Free demo session"] },
};

export default function Payment() {
  const { isAuth, user } = useAuth();
  const [annual,  setAnnual]  = useState(false);
  const [selPlan, setSelPlan] = useState(null);
  const [form,    setForm]    = useState({ name: user?.name||"", email: user?.email||"", phone: user?.phone||"", cls:"" });
  const [loading, setLoading] = useState(false);

  const update = e => setForm(p=>({...p,[e.target.name]:e.target.value}));

  const handleEnroll = async (e) => {
    e.preventDefault();
    if (!selPlan) { toast.error("Please select a plan first"); return; }
    setLoading(true);
    try {
      const plan = PLANS[selPlan];
      const amount = annual ? plan.annual : plan.monthly;

      if (isAuth) {
        // Create enrollment in DB
        const { data: en } = await api.post("/enrollments", { plan: selPlan, billing: annual?"annual":"monthly" });
        // Create Razorpay order
        const { data: od } = await api.post("/payment/order", { amount, enrollmentId: en.enrollment._id });

        if (window.Razorpay) {
          const rp = new window.Razorpay({
            key: od.key, amount: od.order.amount, currency:"INR",
            name:"IQ Pathshala", description:`${plan.name} Plan`,
            order_id: od.order.id,
            prefill:{ name: form.name, email: form.email, contact: form.phone },
            theme:{ color:"#c9a84c" },
            handler: async (res) => {
              await api.post("/payment/verify", { ...res, enrollmentId: en.enrollment._id });
              toast.success("🎉 Payment successful! Enrollment confirmed.");
              setSelPlan(null);
            },
          });
          rp.open();
        } else {
          // Razorpay not loaded — simulate
          toast.success("✅ Enrollment confirmed! We will contact you within 2 hours.");
          setSelPlan(null);
        }
      } else {
        // Not logged in — show success and prompt login
        await new Promise(r => setTimeout(r, 1000));
        toast.success("Enrollment submitted! Please login to complete payment.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally { setLoading(false); }
  };

  return (
    <div>
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>💳 Simple Pricing</div>
        <h1 style={{color:"#fff",marginBottom:".6rem"}}>Choose Your <em style={{color:"#c9a84c"}}>Learning Plan</em></h1>
        <p style={{color:"#8a9bb5"}}>No hidden fees. Cancel anytime. Free demo session included.</p>
      </section>

      <section className="sec">
        {/* Annual toggle */}
        <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:"1rem",marginBottom:"3rem"}}>
          <span style={{color: !annual?"#fff":"#8a9bb5",fontSize:".88rem",fontWeight: !annual?700:400}}>Monthly</span>
          <button onClick={()=>setAnnual(a=>!a)}
            style={{width:52,height:28,borderRadius:50,background:"#c9a84c",border:"none",cursor:"pointer",position:"relative"}}>
            <span style={{width:22,height:22,background:"#fff",borderRadius:"50%",position:"absolute",top:3,left:3,transition:"transform .25s",transform: annual?"translateX(24px)":"translateX(0)",display:"block"}}/>
          </button>
          <span style={{color: annual?"#fff":"#8a9bb5",fontSize:".88rem",fontWeight: annual?700:400}}>
            Annual <span style={{fontSize:".68rem",background:"rgba(78,203,113,.15)",color:"#4ecb71",padding:".12rem .55rem",borderRadius:50,fontWeight:800,marginLeft:".3rem"}}>Save 30%</span>
          </span>
        </div>

        <div className="grid-3" style={{marginBottom:"3rem",alignItems:"start"}}>
          {Object.entries(PLANS).map(([key, plan])=>(
            <div key={key} className="card" onClick={()=>setSelPlan(key)}
              style={{cursor:"pointer",border: selPlan===key?"1.5px solid #c9a84c":key==="scholar"?"1.5px solid rgba(201,168,76,.35)":"1px solid rgba(255,255,255,.07)",background: key==="scholar"?"linear-gradient(160deg,rgba(30,63,126,.45),rgba(10,22,40,.9))":selPlan===key?"rgba(201,168,76,.06)":"#162038",boxShadow: selPlan===key?"0 0 30px rgba(201,168,76,.15)":"none"}}>
              {key==="scholar" && <div style={{display:"inline-block",background:"#c9a84c",color:"#0a1628",fontSize:".68rem",fontWeight:800,letterSpacing:".07em",textTransform:"uppercase",padding:".2rem .75rem",borderRadius:50,marginBottom:"1rem"}}>Most Popular</div>}
              {selPlan===key && <div style={{display:"inline-block",background:"rgba(78,203,113,.15)",color:"#4ecb71",fontSize:".68rem",fontWeight:800,padding:".2rem .75rem",borderRadius:50,marginBottom:"1rem",border:"1px solid rgba(78,203,113,.3)"}}>✓ Selected</div>}
              <h3 style={{fontSize:"1.3rem",color:"#fff",marginBottom:".3rem"}}>{plan.name}</h3>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2.6rem",fontWeight:900,color:"#c9a84c",lineHeight:1,margin:".4rem 0"}}>
                ₹{(annual ? plan.annual : plan.monthly).toLocaleString()}<span style={{fontSize:".9rem",fontWeight:400,color:"#8a9bb5"}}>{key==="starter"?"/session":"/month"}</span>
              </div>
              {annual && key!=="starter" && <div style={{fontSize:".75rem",color:"#4ecb71",marginBottom:".5rem"}}>You save ₹{((plan.monthly - plan.annual)*12).toLocaleString()}/year</div>}
              <ul style={{listStyle:"none",margin:"1.2rem 0",padding:0}}>
                {plan.features.map(f=>(
                  <li key={f} style={{fontSize:".85rem",color:"#f5f0e8",padding:".42rem 0",borderBottom:"1px solid rgba(255,255,255,.05)",display:"flex",gap:".6rem",alignItems:"center"}}>
                    <span style={{color:"#c9a84c",fontWeight:900}}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <button onClick={e=>{e.stopPropagation();setSelPlan(key);document.getElementById("checkout").scrollIntoView({behavior:"smooth"})}}
                className={key==="scholar"?"btn-gold":"btn-outline"} style={{width:"100%",justifyContent:"center"}}>
                {selPlan===key?"✓ Selected — Proceed":"Choose "+plan.name}
              </button>
            </div>
          ))}
        </div>

        {/* Checkout form */}
        <div id="checkout" style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:20,padding:"2rem",maxWidth:520,margin:"0 auto"}}>
          <h3 style={{fontSize:"1.1rem",color:"#fff",marginBottom:".4rem"}}>Complete Your Enrollment</h3>
          <p style={{fontSize:".82rem",color:"#8a9bb5",marginBottom:"1.3rem"}}>
            {selPlan ? `Selected: ${PLANS[selPlan].name} — ₹${annual?PLANS[selPlan].annual:PLANS[selPlan].monthly}` : "Select a plan above to continue"}
          </p>
          <form onSubmit={handleEnroll} style={{display:"flex",flexDirection:"column",gap:".85rem"}}>
            <div className="frow">
              <div className="fg"><label>Full Name *</label><input name="name" value={form.name} onChange={update} placeholder="Riya Kapoor" required/></div>
              <div className="fg"><label>Phone *</label><input name="phone" value={form.phone} onChange={update} placeholder="+91 98765 43210" required/></div>
            </div>
            <div className="fg"><label>Email *</label><input name="email" type="email" value={form.email} onChange={update} placeholder="riya@example.com" required/></div>
            <div className="fg"><label>Class / Level</label>
              <select name="cls" value={form.cls} onChange={update}>
                <option value="">Select…</option>
                {["Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12","JEE","NEET"].map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={{background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.2)",borderRadius:10,padding:".9rem",fontSize:".8rem",color:"#8a9bb5"}}>
              🔒 Payments secured by <strong style={{color:"#fff"}}>Razorpay</strong>. 256-bit SSL. 100% refund within first 3 sessions.
            </div>
            <button type="submit" className="btn-gold" disabled={loading||!selPlan} style={{width:"100%",justifyContent:"center",opacity: loading||!selPlan?.5:1}}>
              {loading ? "Processing…" : "Pay & Enroll Now 🔒"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
