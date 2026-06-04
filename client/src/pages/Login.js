import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const [tab,  setTab]  = useState("login");
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ name:"", email:"", phone:"", password:"", studentClass:"", confirmPassword:"" });
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || "/dashboard";

  const update = e => setForm(p=>({...p,[e.target.name]:e.target.value}));

  const handleSubmit = async e => {
    e.preventDefault();
    if (tab==="register" && form.password !== form.confirmPassword) {
      toast.error("Passwords do not match"); return;
    }
    setLoading(true);
    try {
      if (tab==="login") {
        const user = await login(form.email, form.password);
        toast.success(`Welcome back, ${user.name}!`);
        nav(user.role==="parent" ? "/parent-dashboard" : "/dashboard");
      } else {
        const user = await register({ ...form, role });
        toast.success(`Welcome to IQ Pathshala, ${user.name}!`);
        nav(user.role==="parent" ? "/parent-dashboard" : "/dashboard");
      }
    } catch(err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally { setLoading(false); }
  };

  const box = { background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:20,padding:"2.5rem",width:"100%",maxWidth:420 };

  return (
    <div style={{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"6rem 4%"}}>
      <div style={box}>
        <div style={{textAlign:"center",marginBottom:"1.8rem"}}>
          <div style={{width:52,height:52,borderRadius:13,background:"linear-gradient(135deg,#c9a84c,#e8c96a)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display',serif",fontSize:"1.1rem",fontWeight:900,color:"#0a1628",margin:"0 auto .8rem"}}>IQ</div>
          <h2 style={{fontSize:"1.5rem",color:"#fff",marginBottom:".3rem"}}>{tab==="login"?"Welcome Back":"Create Account"}</h2>
          <p style={{fontSize:".82rem",color:"#8a9bb5"}}>{tab==="login"?"Sign in to continue learning":"Join 10,000+ students today"}</p>
        </div>

        {/* Tab */}
        <div style={{display:"flex",gap:".5rem",marginBottom:"1.4rem"}}>
          {["login","register"].map(t=>(
            <button key={t} onClick={()=>setTab(t)}
              style={{flex:1,padding:".5rem",borderRadius:8,border: t===tab?"1.5px solid rgba(201,168,76,.35)":"1.5px solid rgba(255,255,255,.08)",background: t===tab?"rgba(201,168,76,.12)":"transparent",color: t===tab?"#c9a84c":"#8a9bb5",fontSize:".82rem",fontWeight:700,cursor:"pointer",textTransform:"capitalize"}}>
              {t==="login"?"Sign In":"Register"}
            </button>
          ))}
        </div>

        {/* Role (register only) */}
        {tab==="register" && (
          <div style={{display:"flex",gap:".5rem",marginBottom:"1.2rem"}}>
            {[["student","🎓 Student"],["parent","👪 Parent"],["tutor","👨‍🏫 Tutor"]].map(([r,l])=>(
              <button key={r} onClick={()=>setRole(r)}
                style={{flex:1,padding:".45rem .3rem",borderRadius:8,border: r===role?"1.5px solid rgba(201,168,76,.35)":"1.5px solid rgba(255,255,255,.08)",background: r===role?"rgba(201,168,76,.12)":"transparent",color: r===role?"#c9a84c":"#8a9bb5",fontSize:".75rem",fontWeight:700,cursor:"pointer"}}>
                {l}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{display:"flex",flexDirection:"column",gap:".85rem"}}>
          {tab==="register" && (
            <>
              <div className="fg"><label>Full Name *</label><input name="name" value={form.name} onChange={update} placeholder="Riya Kapoor" required/></div>
              <div className="fg"><label>Phone *</label><input name="phone" value={form.phone} onChange={update} placeholder="+91 98765 43210" required/></div>
              {role==="student" && (
                <div className="fg">
                  <label>Class</label>
                  <select name="studentClass" value={form.studentClass} onChange={update}>
                    <option value="">Select class…</option>
                    {["Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12","JEE","NEET"].map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
              )}
            </>
          )}
          <div className="fg"><label>Email *</label><input name="email" type="email" value={form.email} onChange={update} placeholder="riya@example.com" required/></div>
          <div className="fg"><label>Password *</label><input name="password" type="password" value={form.password} onChange={update} placeholder="Min 6 characters" required/></div>
          {tab==="register" && (
            <div className="fg"><label>Confirm Password *</label><input name="confirmPassword" type="password" value={form.confirmPassword} onChange={update} placeholder="Repeat password" required/></div>
          )}

          <button type="submit" className="btn-gold" disabled={loading} style={{width:"100%",justifyContent:"center",marginTop:".3rem",opacity:loading?.7:1}}>
            {loading ? "Please wait…" : tab==="login" ? "Sign In →" : "Create Account →"}
          </button>
        </form>

        <div style={{display:"flex",alignItems:"center",gap:".8rem",margin:"1.2rem 0"}}>
          <div style={{flex:1,height:1,background:"rgba(255,255,255,.07)"}}/>
          <span style={{fontSize:".75rem",color:"#8a9bb5"}}>or</span>
          <div style={{flex:1,height:1,background:"rgba(255,255,255,.07)"}}/>
        </div>

        <a href="https://wa.me/919569363985" target="_blank" rel="noreferrer"
          style={{background:"rgba(37,211,102,.1)",border:"1px solid rgba(37,211,102,.25)",borderRadius:50,padding:".62rem",fontSize:".85rem",color:"#4ade80",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:".5rem",fontWeight:600}}>
          💬 Continue with WhatsApp
        </a>

        <p style={{textAlign:"center",fontSize:".8rem",color:"#8a9bb5",marginTop:"1.3rem"}}>
          {tab==="login" ? "New here? " : "Already have an account? "}
          <button onClick={()=>setTab(tab==="login"?"register":"login")}
            style={{background:"none",border:"none",color:"#c9a84c",fontWeight:700,cursor:"pointer",fontSize:".8rem"}}>
            {tab==="login"?"Register →":"Sign In →"}
          </button>
        </p>
      </div>
    </div>
  );
}
