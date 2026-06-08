import React, { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const SUBJECTS = ["Mathematics","Physics","Chemistry","Biology","English","Social Science","Economics"];
const CLASSES  = ["6","7","8","9","10","11","12","JEE","NEET"];

export default function AITutor() {
  const { user } = useAuth();
  const [messages, setMessages]   = useState([
    { role:"assistant", content:"👋 Hi! I'm your IQ Pathshala AI Tutor powered by Claude.\n\nAsk me anything — doubts, concepts, step-by-step solutions, practice questions. I follow NCERT/CBSE curriculum and love helping students learn! 😊" }
  ]);
  const [input,    setInput]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const [cls,      setCls]      = useState(user?.studentClass || "10");
  const [subject,  setSubject]  = useState("Mathematics");
  const [stepMode, setStepMode] = useState(false);
  const [hindiMode,setHindiMode]= useState(false);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");

    const userMsg = { role:"user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    // Add empty assistant message to stream into
    setMessages(prev => [...prev, { role:"assistant", content:"" }]);

    try {
      const token = localStorage.getItem("iqp_token");
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          cls, subject, stepMode, hindiMode,
          maxTokens: 2048,
        }),
      });

      if (!res.ok) throw new Error("Server error " + res.status);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      streamRef.current = reader;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop();

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const { text } = JSON.parse(line.slice(6));
            if (text) {
              setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = {
                  ...updated[updated.length - 1],
                  content: updated[updated.length - 1].content + text,
                };
                return updated;
              });
            }
          } catch {}
        }
      }
    } catch (err) {
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "❌ Sorry, I couldn't connect to the AI server. Please check your internet connection or try again. If the issue persists, the ANTHROPIC_API_KEY may not be set in Vercel environment variables.",
        };
        return updated;
      });
      toast.error("AI Tutor connection failed");
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    setMessages([{ role:"assistant", content:"Chat cleared! Ask me your next question 😊" }]);
  };

  const quickAsk = (q) => { setInput(q); inputRef.current?.focus(); };

  // Render markdown-like content
  const renderContent = (text) => {
    return text
      .split("\n")
      .map((line, i) => {
        if (line.startsWith("## ")) return <h3 key={i} style={{color:"#c9a84c",fontFamily:"'Playfair Display',serif",margin:".6rem 0 .3rem"}}>{line.slice(3)}</h3>;
        if (line.startsWith("**") && line.endsWith("**")) return <strong key={i} style={{color:"#fff"}}>{line.slice(2,-2)}</strong>;
        if (line.startsWith("• ") || line.startsWith("- ")) return <div key={i} style={{paddingLeft:"1rem",color:"#ccc",marginBottom:".2rem"}}>• {line.slice(2)}</div>;
        if (line.trim() === "") return <br key={i}/>;
        return <span key={i}>{line}<br/></span>;
      });
  };

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100vh",paddingTop:58,background:"#0a1628"}}>

      {/* Header */}
      <div style={{padding:".875rem 1.5rem",background:"#111a2e",borderBottom:"1px solid rgba(255,255,255,.07)",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:".75rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:"1rem"}}>
          <div style={{width:40,height:40,borderRadius:10,background:"linear-gradient(135deg,#c9a84c,#e8c96a)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"}}>🤖</div>
          <div>
            <div style={{fontFamily:"'Playfair Display',serif",fontWeight:700,color:"#fff",fontSize:".95rem"}}>IQ Pathshala AI Tutor</div>
            <div style={{fontSize:".7rem",color:"#4ecb71",display:"flex",alignItems:"center",gap:".3rem"}}><span style={{width:6,height:6,background:"#4ecb71",borderRadius:"50%",display:"inline-block"}}></span>Powered by Claude · Always online</div>
          </div>
        </div>

        {/* Controls */}
        <div style={{display:"flex",alignItems:"center",gap:".6rem",flexWrap:"wrap"}}>
          <select value={cls} onChange={e=>setCls(e.target.value)}
            style={{padding:".4rem .7rem",borderRadius:8,border:"1px solid rgba(255,255,255,.1)",background:"#162038",color:"#f5f0e8",fontSize:".78rem",outline:"none"}}>
            {CLASSES.map(c=><option key={c}>{c}</option>)}
          </select>
          <select value={subject} onChange={e=>setSubject(e.target.value)}
            style={{padding:".4rem .7rem",borderRadius:8,border:"1px solid rgba(255,255,255,.1)",background:"#162038",color:"#f5f0e8",fontSize:".78rem",outline:"none"}}>
            {SUBJECTS.map(s=><option key={s}>{s}</option>)}
          </select>
          <button onClick={()=>setStepMode(p=>!p)}
            style={{padding:".4rem .8rem",borderRadius:8,border:`1px solid ${stepMode?"rgba(201,168,76,.4)":"rgba(255,255,255,.1)"}`,background:stepMode?"rgba(201,168,76,.12)":"transparent",color:stepMode?"#c9a84c":"#8a9bb5",fontSize:".75rem",fontWeight:600,cursor:"pointer"}}>
            📊 Steps
          </button>
          <button onClick={()=>setHindiMode(p=>!p)}
            style={{padding:".4rem .8rem",borderRadius:8,border:`1px solid ${hindiMode?"rgba(78,203,113,.4)":"rgba(255,255,255,.1)"}`,background:hindiMode?"rgba(78,203,113,.1)":"transparent",color:hindiMode?"#4ecb71":"#8a9bb5",fontSize:".75rem",fontWeight:600,cursor:"pointer"}}>
            🇮🇳 Hindi
          </button>
          <button onClick={clearChat}
            style={{padding:".4rem .8rem",borderRadius:8,border:"1px solid rgba(255,255,255,.1)",background:"transparent",color:"#8a9bb5",fontSize:".75rem",cursor:"pointer"}}>
            🗑️ Clear
          </button>
        </div>
      </div>

      {/* Quick prompts */}
      {messages.length <= 1 && (
        <div style={{padding:"1rem 1.5rem",borderBottom:"1px solid rgba(255,255,255,.05)"}}>
          <div style={{fontSize:".72rem",color:"#8a9bb5",marginBottom:".6rem",textTransform:"uppercase",letterSpacing:".07em"}}>Quick Questions</div>
          <div style={{display:"flex",gap:".5rem",flexWrap:"wrap"}}>
            {[
              "Explain quadratic formula with examples",
              "What is photosynthesis? Simple explanation",
              "Newton's 3 laws with real examples",
              "Solve: 2x² + 5x - 3 = 0",
              "Difference between mitosis and meiosis",
              "Integration by parts formula and example",
            ].map(q=>(
              <button key={q} onClick={()=>quickAsk(q)}
                style={{padding:".4rem .9rem",borderRadius:50,border:"1px solid rgba(255,255,255,.1)",background:"rgba(255,255,255,.03)",color:"#8a9bb5",fontSize:".75rem",cursor:"pointer",transition:"all .2s"}}
                onMouseOver={e=>{e.target.style.borderColor="rgba(201,168,76,.3)";e.target.style.color="#c9a84c";}}
                onMouseOut={e=>{e.target.style.borderColor="rgba(255,255,255,.1)";e.target.style.color="#8a9bb5";}}>
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div style={{flex:1,overflowY:"auto",padding:"1.25rem 1.5rem",display:"flex",flexDirection:"column",gap:"1rem"}}>
        {messages.map((msg, i) => (
          <div key={i} style={{display:"flex",gap:".75rem",flexDirection:msg.role==="user"?"row-reverse":"row",alignItems:"flex-start"}}>
            <div style={{
              width:36,height:36,borderRadius:"50%",flexShrink:0,
              background:msg.role==="user"?"linear-gradient(135deg,#c9a84c,#e8c96a)":"linear-gradient(135deg,#162038,#1a2640)",
              border:msg.role==="assistant"?"1px solid rgba(201,168,76,.25)":"none",
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:".9rem",
            }}>
              {msg.role==="user"?(user?.name?.[0]||"S"):"🤖"}
            </div>
            <div style={{
              maxWidth:"80%",
              padding:".875rem 1.1rem",
              borderRadius:msg.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px",
              background:msg.role==="user"?"linear-gradient(135deg,#c9a84c,#e8c96a)":"#162038",
              border:msg.role==="assistant"?"1px solid rgba(255,255,255,.07)":"none",
              color:msg.role==="user"?"#0a1628":"#f5f0e8",
              fontSize:".875rem",lineHeight:1.65,
            }}>
              {msg.role==="assistant" ? renderContent(msg.content) : msg.content}
              {i===messages.length-1 && loading && msg.role==="assistant" && msg.content==="" && (
                <div style={{display:"flex",gap:4}}>
                  {[0,1,2].map(d=>(
                    <div key={d} style={{width:6,height:6,borderRadius:"50%",background:"#c9a84c",animation:`bounce 1.2s ${d*0.2}s infinite`}}/>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef}/>
      </div>

      {/* Input */}
      <div style={{padding:".875rem 1.5rem",background:"#111a2e",borderTop:"1px solid rgba(255,255,255,.07)"}}>
        <div style={{display:"flex",gap:".75rem",alignItems:"flex-end",maxWidth:900,margin:"0 auto"}}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e=>setInput(e.target.value)}
            onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();}}}
            placeholder={`Ask anything about ${subject} (Class ${cls})… Press Enter to send`}
            rows={1}
            style={{
              flex:1,background:"#162038",border:"1px solid rgba(255,255,255,.1)",
              borderRadius:12,padding:".75rem 1rem",color:"#f5f0e8",
              fontSize:".875rem",fontFamily:"'DM Sans',sans-serif",
              outline:"none",resize:"none",minHeight:46,maxHeight:140,
              lineHeight:1.5,transition:"border .2s",
            }}
            onFocus={e=>e.target.style.borderColor="rgba(201,168,76,.35)"}
            onBlur={e=>e.target.style.borderColor="rgba(255,255,255,.1)"}
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()}
            style={{
              width:46,height:46,borderRadius:12,flexShrink:0,
              background:loading||!input.trim()?"rgba(201,168,76,.2)":"linear-gradient(135deg,#c9a84c,#e8c96a)",
              border:"none",cursor:loading||!input.trim()?"not-allowed":"pointer",
              color:loading||!input.trim()?"rgba(201,168,76,.5)":"#0a1628",
              fontSize:"1.1rem",display:"flex",alignItems:"center",justifyContent:"center",
              transition:"all .2s",
            }}>
            {loading ? "⏳" : "➤"}
          </button>
        </div>
        <div style={{textAlign:"center",marginTop:".5rem",fontSize:".68rem",color:"rgba(138,155,181,.5)"}}>
          Shift+Enter for new line · Class {cls} · {subject} · {stepMode?"Step-by-step on · ":""}{hindiMode?"Hindi mode on · ":""}Powered by Claude
        </div>
      </div>

      <style>{`
        @keyframes bounce { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }
        textarea::-webkit-scrollbar{width:3px}
        textarea::-webkit-scrollbar-thumb{background:#2a3f5a;border-radius:2px}
      `}</style>
    </div>
  );
}
