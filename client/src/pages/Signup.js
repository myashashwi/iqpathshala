import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const c = {
  page:  {minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"},
  card:  {background:"#162038",border:"1px solid rgba(255,255,255,.08)",borderRadius:22,padding:"2.2rem",width:"100%",maxWidth:460},
  logo:  {width:52,height:52,borderRadius:13,background:"linear-gradient(135deg,#c9a84c,#e8c96a)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display',serif",fontSize:"1.1rem",fontWeight:900,color:"#0a1628",margin:"0 auto .8rem"},
  h2:    {fontSize:"1.5rem",fontWeight:900,color:"#fff",textAlign:"center",marginBottom:".3rem",fontFamily:"'Playfair Display',serif"},
  sub:   {fontSize:".82rem",color:"#8a9bb5",textAlign:"center",marginBottom:"1.4rem"},
  tab:   (a)=>({flex:1,padding:".45rem",borderRadius:8,border:`1.5px solid ${a?"rgba(201,168,76,.35)":"rgba(255,255,255,.08)"}`,background:a?"rgba(201,168,76,.12)":"transparent",color:a?"#c9a84c":"#8a9bb5",fontSize:".75rem",fontWeight:700,cursor:"pointer"}),
  lbl:   {fontSize:".72rem",fontWeight:700,color:"#8a9bb5",textTransform:"uppercase",letterSpacing:".06em",marginBottom:".35rem",display:"block"},
  inp:   {width:"100%",background:"rgba(255,255,255,.05)",border:"1.5px solid rgba(255,255,255,.08)",borderRadius:10,color:"#f5f0e8",fontFamily:"inherit",fontSize:".88rem",padding:".65rem 1rem",outline:"none",boxSizing:"border-box"},
  sel:   {width:"100%",background:"#0d1f3c",border:"1.5px solid rgba(255,255,255,.08)",borderRadius:10,color:"#f5f0e8",fontFamily:"inherit",fontSize:".86rem",padding:".65rem 1rem",outline:"none",cursor:"pointer",boxSizing:"border-box"},
  btn:   {width:"100%",background:"linear-gradient(135deg,#c9a84c,#e8c96a)",color:"#0a1628",fontSize:".95rem",fontWeight:800,padding:".78rem",borderRadius:50,border:"none",cursor:"pointer",marginTop:".8rem"},
  row2:  {display:"grid",gridTemplateColumns:"1fr 1fr",gap:".8rem"},
  line:  {flex:1,height:1,background:"rgba(255,255,255,.07)"},
  wa:    {width:"100%",background:"rgba(37,211,102,.1)",border:"1px solid rgba(37,211,102,.25)",borderRadius:50,padding:".62rem",fontSize:".85rem",color:"#4ade80",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:".5rem",fontWeight:600,textDecoration:"none"},
};

export default function Signup() {
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({name:"",email:"",phone:"",password:"",confirmPassword:"",studentClass:""});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const nav = useNavigate();
  const upd = e => setForm(p=>({...p,[e.target.name]:e.target.value}));

  const submit = async e => {
    e.preventDefault();
    if(form.password !== form.confirmPassword){toast.error("Passwords do not match");return;}
    if(form.password.length < 6){toast.error("Password must be at least 6 characters");return;}
    setLoading(true);
    try {
      const user = await register({...form,role});
      toast.success(`Welcome to IQ Pathshala, ${user.name}! 🎉`);
      nav(role==="parent"?"/parent-dashboard":role==="tutor"?"/tutor-dashboard":"/dashboard");
    } catch(err){toast.error(err.response?.data?.message||"Registration failed");}
    finally{setLoading(false);}
  };

  const CLASSES = ["Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12","JEE Preparation","NEET Preparation","IB Diploma","Cambridge IGCSE","A-Levels"];

  return (
    <div style={c.page}>
      <div style={c.card}>
        <div style={c.logo}>IQ</div>
        <h2 style={c.h2}>Join IQ Pathshala 🚀</h2>
        <p style={c.sub}>Free account · Free demo class · 500+ expert tutors</p>

        <div style={{display:"flex",gap:".5rem",marginBottom:"1.2rem"}}>
          {[["student","🎓 Student"],["parent","👪 Parent"],["tutor","👨‍🏫 Tutor"]].map(([r,l])=>(
            <button key={r} onClick={()=>setRole(r)} style={c.tab(role===r)}>{l}</button>
          ))}
        </div>

        <form onSubmit={submit} style={{display:"flex",flexDirection:"column",gap:".85rem"}}>
          <div><label style={c.lbl}>Full Name *</label><input style={c.inp} name="name" value={form.name} onChange={upd} placeholder="Arjun Kumar" required/></div>
          <div style={c.row2}>
            <div><label style={c.lbl}>Email *</label><input style={c.inp} name="email" type="email" value={form.email} onChange={upd} placeholder="you@email.com" required/></div>
            <div><label style={c.lbl}>WhatsApp *</label><input style={c.inp} name="phone" value={form.phone} onChange={upd} placeholder="+91 98765 43210" required/></div>
          </div>
          {role==="student"&&(
            <div><label style={c.lbl}>Class</label>
              <select style={c.sel} name="studentClass" value={form.studentClass} onChange={upd}>
                <option value="">Select your class…</option>
                {CLASSES.map(cl=><option key={cl}>{cl}</option>)}
              </select>
            </div>
          )}
          <div><label style={c.lbl}>Password *</label><input style={c.inp} name="password" type="password" value={form.password} onChange={upd} placeholder="Min 6 characters" required/></div>
          <div><label style={c.lbl}>Confirm Password *</label><input style={c.inp} name="confirmPassword" type="password" value={form.confirmPassword} onChange={upd} placeholder="Repeat password" required/></div>
          <label style={{display:"flex",alignItems:"flex-start",gap:".6rem",fontSize:".78rem",color:"#8a9bb5",cursor:"pointer",lineHeight:1.6}}>
            <input type="checkbox" required style={{accentColor:"#c9a84c",width:15,height:15,marginTop:2,flexShrink:0}}/>
            I agree to IQ Pathshala's <Link to="/terms" style={{color:"#c9a84c"}}>Terms</Link> &amp; <Link to="/privacy" style={{color:"#c9a84c"}}>Privacy Policy</Link>
          </label>
          <button type="submit" disabled={loading} style={{...c.btn,opacity:loading?.7:1}}>
            {loading?"Creating account…":"Create Free Account →"}
          </button>
        </form>

        <div style={{display:"flex",alignItems:"center",gap:".8rem",margin:"1rem 0"}}>
          <div style={c.line}/><span style={{fontSize:".72rem",color:"#8a9bb5"}}>or</span><div style={c.line}/>
        </div>
        <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" style={c.wa}>💬 Register via WhatsApp</a>
        <p style={{textAlign:"center",fontSize:".8rem",color:"#8a9bb5",marginTop:"1.2rem"}}>
          Already have an account? <Link to="/login" style={{color:"#c9a84c",fontWeight:700}}>Sign In →</Link>
        </p>
        <div style={{display:"flex",justifyContent:"center",gap:"1.2rem",marginTop:".8rem",flexWrap:"wrap"}}>
          {["🎁 Free demo","🔒 Secure","✅ 10K+ students"].map(t=><span key={t} style={{fontSize:".65rem",color:"#8a9bb5"}}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}
