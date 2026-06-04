import React, { useState } from "react";
import toast from "react-hot-toast";

const MATERIALS = [
  { title:"Maths Class 10 — Full Notes",         icon:"📝", tags:["FREE","PDF","148 pages","Class 10"], cat:"notes",   free:true  },
  { title:"CBSE Board Papers 2015–2024",          icon:"📋", tags:["FREE","PDF","10 Papers","Class 10"], cat:"paper",   free:true  },
  { title:"Physics Formula Sheet — Class 12",    icon:"🔢", tags:["FREE","PDF","8 pages","Class 12"],  cat:"formula",  free:true  },
  { title:"Biology Mind Maps — NEET",            icon:"🧠", tags:["PREMIUM","PDF","60 maps","NEET"],    cat:"mindmap",  free:false },
  { title:"NCERT Solutions — Chemistry Class 11",icon:"📖", tags:["FREE","PDF","14 chapters","Class 11"],cat:"ncert",  free:true  },
  { title:"JEE Mains PYQ 2018–2024",             icon:"📋", tags:["PREMIUM","PDF","7 Years","JEE"],     cat:"paper",   free:false },
  { title:"Maths Formulae — Class 10",           icon:"📐", tags:["FREE","PDF","6 pages","Class 10"],  cat:"formula",  free:true  },
  { title:"Biology Notes — Class 12 Full",       icon:"🌿", tags:["FREE","PDF","16 chapters","Class 12"],cat:"notes",  free:true  },
  { title:"History Mind Maps — Class 10 SST",    icon:"🗺️", tags:["FREE","PDF","5 maps","Class 10"],   cat:"mindmap",  free:true  },
];

export default function StudyMaterial() {
  const [filter, setFilter] = useState("all");
  const [q,      setQ]      = useState("");

  const shown = MATERIALS.filter(m => {
    const matchC = filter==="all" || m.cat===filter;
    const matchQ = !q || m.title.toLowerCase().includes(q.toLowerCase());
    return matchC && matchQ;
  });

  const dl = (title, free) => {
    if (!free) { toast("🔒 Premium plan required. See Pricing →"); return; }
    toast.success(`✓ "${title}" download started!`);
  };

  return (
    <div>
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>📚 Free & Premium Resources</div>
        <h1 style={{color:"#fff",marginBottom:".6rem"}}>Study <em style={{color:"#c9a84c"}}>Material Library</em></h1>
        <p style={{color:"#8a9bb5",marginBottom:"1.5rem"}}>NCERT notes, past papers, mind maps, formula sheets — all in one place.</p>
        <div style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:50,padding:".65rem 1.2rem",display:"flex",alignItems:"center",gap:".6rem",maxWidth:520}}>
          <span>🔍</span>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search notes, papers, formulas…"
            style={{flex:1,background:"transparent",border:"none",color:"#f5f0e8",fontSize:".88rem",outline:"none"}}/>
        </div>
      </section>
      <section className="sec">
        <div style={{display:"flex",gap:".5rem",flexWrap:"wrap",marginBottom:"2rem"}}>
          {[["all","All"],["notes","📝 Notes"],["paper","📋 Papers"],["formula","🔢 Formulas"],["mindmap","🧠 Mind Maps"],["ncert","📖 NCERT"]].map(([v,l])=>(
            <button key={v} onClick={()=>setFilter(v)} className="chip"
              style={{color: v===filter?"#c9a84c":"#8a9bb5",background: v===filter?"rgba(201,168,76,.12)":"rgba(255,255,255,.05)",borderColor: v===filter?"rgba(201,168,76,.35)":"rgba(255,255,255,.1)"}}>
              {l}
            </button>
          ))}
        </div>
        <div className="grid-auto">
          {shown.map((m,i)=>(
            <div key={i} className="card" style={{display:"flex",flexDirection:"column",gap:".5rem"}}>
              <div style={{fontSize:"1.8rem"}}>{m.icon}</div>
              <h3 style={{fontSize:"1rem",color:"#fff"}}>{m.title}</h3>
              <div style={{display:"flex",gap:".4rem",flexWrap:"wrap",margin:".3rem 0"}}>
                {m.tags.map(t=>(
                  <span key={t} style={{fontSize:".68rem",padding:".17rem .55rem",borderRadius:50,background: t==="FREE"?"rgba(78,203,113,.12)":t==="PREMIUM"?"rgba(201,168,76,.12)":"rgba(255,255,255,.06)",color: t==="FREE"?"#4ecb71":t==="PREMIUM"?"#c9a84c":"#8a9bb5",border: t==="FREE"?"1px solid rgba(78,203,113,.25)":t==="PREMIUM"?"1px solid rgba(201,168,76,.25)":"none"}}>{t}</span>
                ))}
              </div>
              <button onClick={()=>dl(m.title,m.free)}
                style={{background: m.free?"rgba(201,168,76,.12)":"rgba(255,255,255,.05)",border:`1px solid ${m.free?"rgba(201,168,76,.35)":"rgba(255,255,255,.1)"}`,color: m.free?"#c9a84c":"#8a9bb5",fontSize:".78rem",fontWeight:700,padding:".4rem .9rem",borderRadius:50,cursor:"pointer",width:"fit-content",marginTop:".3rem"}}>
                {m.free?"⬇ Download Free":"🔒 Premium Only"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
