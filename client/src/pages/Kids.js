import React, { useState, useEffect, useRef } from "react";

const WORDS = [{word:"ELEPHANT",img:"🐘"},{word:"BUTTERFLY",img:"🦋"},{word:"RAINBOW",img:"🌈"},{word:"DOLPHIN",img:"🐬"}];
const MATHS = [{q:"8 × 7 = ?",ans:56},{q:"36 ÷ 6 = ?",ans:6},{q:"15 + 28 = ?",ans:43},{q:"100 − 37 = ?",ans:63}];
const ANIMALS = [{e:"🐬",name:"Dolphin",opts:["Dolphin","Shark","Whale","Seal"]},{e:"🦁",name:"Lion",opts:["Tiger","Cheetah","Lion","Leopard"]},{e:"🦋",name:"Butterfly",opts:["Moth","Dragonfly","Butterfly","Bee"]}];

function SpellGame() {
  const [wIdx,setWIdx]=useState(0);const [spelled,setSpelled]=useState([]);const [msg,setMsg]=useState("");
  const word=WORDS[wIdx];
  const letters=[...word.word].sort(()=>Math.random()-.5);
  const reset=()=>{setSpelled([]);setMsg("")};
  const add=(l,i)=>{
    const next=[...spelled,{l,i}];setSpelled(next);
    if(next.length===word.word.length){const guess=next.map(x=>x.l).join("");if(guess===word.word){setMsg("🎉 Correct!");setTimeout(()=>{setWIdx(w=>(w+1)%WORDS.length);setSpelled([]);setMsg("")},1400);}else{setMsg("❌ Try again!");setTimeout(reset,1000);}}
  };
  return (<div style={{textAlign:"center"}}>
    <div style={{fontSize:"3rem",marginBottom:".8rem"}}>{word.img}</div>
    <div style={{display:"flex",justifyContent:"center",gap:".4rem",marginBottom:".8rem"}}>
      {word.word.split("").map((_,i)=>(<div key={i} style={{width:36,height:36,borderRadius:8,border: i<spelled.length?"2px solid #2563eb":"2px dashed #d1d5db",display:"flex",alignItems:"center",justifyContent:"center",fontSize:".9rem",fontWeight:900,color:"#1e3a5f",background:"#f9fafb"}}>{i<spelled.length?spelled[i].l:""}</div>))}
    </div>
    <div style={{display:"flex",justifyContent:"center",gap:".4rem",flexWrap:"wrap"}}>
      {letters.map((l,i)=>{const used=spelled.some(s=>s.i===i);return(<button key={i} onClick={()=>!used&&add(l,i)} disabled={used} style={{width:36,height:36,borderRadius:8,background:["#ef4444","#f97316","#eab308","#22c55e","#3b82f6","#8b5cf6"][i%6],color:"#fff",border:"none",cursor:used?"not-allowed":"pointer",opacity:used?.3:1,fontSize:".9rem",fontWeight:900}}>{l}</button>);})}
    </div>
    {msg&&<div style={{marginTop:".7rem",fontWeight:700,color:msg.startsWith("🎉")?"#22c55e":"#ef4444"}}>{msg}</div>}
  </div>);
}

function MathGame() {
  const [idx,setIdx]=useState(0);const [msg,setMsg]=useState("");const q=MATHS[idx%MATHS.length];
  const opts=[q.ans,q.ans+1,q.ans-1,q.ans+2].sort(()=>Math.random()-.5).slice(0,4);
  const check=(o)=>{setMsg(o===q.ans?"🎉 Correct!":"❌ Try again!");setTimeout(()=>{setMsg("");setIdx(i=>i+1)},1200)};
  return (<div style={{textAlign:"center"}}>
    <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",fontWeight:900,color:"#1e3a5f",marginBottom:"1rem"}}>{q.q}</div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".5rem"}}>
      {opts.map(o=>(<button key={o} onClick={()=>check(o)} style={{padding:".7rem",borderRadius:10,border:"2px solid #e5e7eb",background:"#fff",fontSize:"1.1rem",fontWeight:900,color:"#1e3a5f",cursor:"pointer"}}>{o}</button>))}
    </div>
    {msg&&<div style={{marginTop:".7rem",fontWeight:700,color:msg.startsWith("🎉")?"#22c55e":"#ef4444"}}>{msg}</div>}
  </div>);
}

function AnimalGame() {
  const [idx,setIdx]=useState(0);const [msg,setMsg]=useState("");const a=ANIMALS[idx%ANIMALS.length];
  const opts=[...a.opts].sort(()=>Math.random()-.5);
  const check=(o)=>{setMsg(o===a.name?`🎉 It's a ${a.name}!`:"❌ Try again!");setTimeout(()=>{setMsg("");setIdx(i=>i+1)},1200)};
  return (<div style={{textAlign:"center"}}>
    <div style={{fontSize:"3.5rem",marginBottom:".8rem"}}>{a.e}</div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".4rem"}}>
      {opts.map(o=>(<button key={o} onClick={()=>check(o)} style={{padding:".5rem",borderRadius:8,border:"2px solid #e5e7eb",background:"#fff",fontSize:".85rem",fontWeight:700,color:"#1e3a5f",cursor:"pointer"}}>{o}</button>))}
    </div>
    {msg&&<div style={{marginTop:".7rem",fontWeight:700,color:msg.startsWith("🎉")?"#22c55e":"#ef4444"}}>{msg}</div>}
  </div>);
}

function DrawGame() {
  const canvasRef=useRef(null);const [color,setColor]=useState("#ef4444");const drawingRef=useRef(false);
  const getPos=(e,rect)=>e.touches?{x:e.touches[0].clientX-rect.left,y:e.touches[0].clientY-rect.top}:{x:e.offsetX,y:e.offsetY};
  useEffect(()=>{const c=canvasRef.current;if(!c)return;c.width=c.offsetWidth;c.height=160;const ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);},[]);
  const start=(e)=>{const c=canvasRef.current;const ctx=c.getContext("2d");const rect=c.getBoundingClientRect();const p=getPos(e,rect);drawingRef.current=true;ctx.beginPath();ctx.moveTo(p.x,p.y)};
  const draw=(e)=>{if(!drawingRef.current)return;const c=canvasRef.current;const ctx=c.getContext("2d");const rect=c.getBoundingClientRect();const p=getPos(e,rect);ctx.lineWidth=4;ctx.lineCap="round";ctx.strokeStyle=color;ctx.lineTo(p.x,p.y);ctx.stroke()};
  const stop=()=>{drawingRef.current=false};
  const clear=()=>{const c=canvasRef.current;const ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height)};
  return(<div>
    <canvas ref={canvasRef} style={{width:"100%",height:160,borderRadius:10,border:"2px solid #e5e7eb",cursor:"crosshair",touchAction:"none"}}
      onMouseDown={start} onMouseMove={draw} onMouseUp={stop} onMouseLeave={stop}
      onTouchStart={e=>{e.preventDefault();start(e)}} onTouchMove={e=>{e.preventDefault();draw(e)}} onTouchEnd={stop}/>
    <div style={{display:"flex",gap:".4rem",justifyContent:"center",flexWrap:"wrap",marginTop:".6rem"}}>
      {["#ef4444","#f97316","#eab308","#22c55e","#3b82f6","#8b5cf6","#ec4899","#1e3a5f"].map(c=>(
        <div key={c} onClick={()=>setColor(c)} style={{width:26,height:26,borderRadius:"50%",background:c,cursor:"pointer",border: c===color?"3px solid #1e3a5f":"2px solid transparent"}}/>
      ))}
      <button onClick={clear} style={{background:"#f3f4f6",border:"none",borderRadius:8,padding:".3rem .7rem",fontSize:".78rem",fontWeight:700,color:"#374151",cursor:"pointer",marginLeft:".3rem"}}>Clear</button>
    </div>
  </div>);
}

const GAMES = [
  { title:"Spell It Right!",  icon:"🐘", comp:<SpellGame/>,  desc:"Tap letters to spell the animal" },
  { title:"Maths Blaster!",   icon:"🔢", comp:<MathGame/>,   desc:"Pick the correct answer" },
  { title:"Animal Kingdom!",  icon:"🦁", comp:<AnimalGame/>, desc:"Name the animal from the emoji" },
  { title:"Colour & Draw!",   icon:"🎨", comp:<DrawGame/>,   desc:"Pick a colour and draw freely" },
];

export default function Kids() {
  const [stars,setStars]=useState(120);
  return(
    <div style={{background:"linear-gradient(180deg,#1e3a5f 0%,#0a1628 100%)",minHeight:"100vh"}}>
      <nav style={{background:"linear-gradient(135deg,#1e3a5f,#2563eb)",padding:".8rem 4%",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:".6rem"}}>
          <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#fbbf24,#f59e0b)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display',serif",fontWeight:900,color:"#1e3a5f",fontSize:".88rem"}}>IQ</div>
          <span style={{fontFamily:"'Playfair Display',serif",fontWeight:900,color:"#fff",fontSize:"1.05rem"}}>IQ Pathshala Kids</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"1rem"}}>
          <span style={{background:"rgba(255,255,255,.15)",padding:".3rem .8rem",borderRadius:50,fontSize:".82rem",color:"#fbbf24",fontWeight:900}}>⭐ {stars} Stars</span>
          <a href="/" style={{color:"#93c5fd",fontSize:".8rem"}}>← Main Site</a>
        </div>
      </nav>
      <section style={{textAlign:"center",padding:"3rem 4% 2rem"}}>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2rem,5vw,3.5rem)",fontWeight:900,color:"#fff",marginBottom:".7rem"}}>🎓 Fun Learning <span style={{color:"#fbbf24"}}>Zone!</span></h1>
        <p style={{color:"#93c5fd",fontSize:".9rem",marginBottom:"2rem"}}>Spelling, Maths, Animals, Colouring & more — 4 exciting games!</p>
      </section>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"1.3rem",maxWidth:1200,margin:"0 auto",padding:"0 4% 4rem"}}>
        {GAMES.map((g,i)=>(
          <div key={i} style={{background:"#fff",borderRadius:20,overflow:"hidden",boxShadow:"0 8px 30px rgba(0,0,0,.2)"}}>
            <div style={{padding:"1.3rem 1.3rem .8rem",textAlign:"center",borderBottom:"2px solid #f3f4f6"}}>
              <div style={{fontSize:"2.5rem",marginBottom:".5rem"}}>{g.icon}</div>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.1rem",fontWeight:900,color:"#1e3a5f",marginBottom:".25rem"}}>{g.title}</h3>
              <p style={{fontSize:".78rem",color:"#6b7280"}}>{g.desc}</p>
            </div>
            <div style={{padding:"1.1rem"}}>{g.comp}</div>
          </div>
        ))}
      </div>
      <div style={{textAlign:"center",padding:"2rem 4%",color:"#93c5fd",fontSize:".82rem",borderTop:"1px solid rgba(255,255,255,.1)"}}>
        🌟 Keep Learning · Keep Growing! 🌟
      </div>
    </div>
  );
}
