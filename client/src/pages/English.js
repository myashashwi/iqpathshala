import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

/* ══════════════════════════════════════════════════════
   CLASS-WISE ENGLISH CURRICULUM
══════════════════════════════════════════════════════ */
const CLASSES = [
  { id:"c6",  label:"Class 6",  emoji:"📗" },
  { id:"c7",  label:"Class 7",  emoji:"📘" },
  { id:"c8",  label:"Class 8",  emoji:"📙" },
  { id:"c9",  label:"Class 9",  emoji:"📕" },
  { id:"c10", label:"Class 10", emoji:"🏆" },
  { id:"c11", label:"Class 11", emoji:"🔬" },
  { id:"c12", label:"Class 12", emoji:"🎓" },
];

const CURRICULUM = {
  c6: {
    grammar:[
      "Noun & Pronoun","Verb & Tense (Simple Present, Simple Past)","Adjective & Adverb",
      "Articles (a, an, the)","Prepositions","Conjunction","Simple Sentences",
    ],
    literature:["Honeysuckle — Prose","A Pact with the Sun — Supplementary Reader","Poem Appreciation"],
    writing:["Paragraph Writing","Informal Letter","Notice Writing"],
    materials:[
      { title:"Noun & Pronoun Worksheet",            tag:"FREE",    icon:"📝", meta:"PDF · 8 pages"  },
      { title:"Simple Tense Rules & Examples",       tag:"FREE",    icon:"📋", meta:"PDF · 12 pages" },
      { title:"Articles Exercise Sheet",             tag:"FREE",    icon:"📝", meta:"PDF · 6 pages"  },
      { title:"Class 6 English Full Notes",          tag:"FREE",    icon:"📖", meta:"PDF · 55 pages" },
      { title:"Class 6 Sample Question Papers",      tag:"FREE",    icon:"📋", meta:"PDF · 5 papers" },
    ],
  },
  c7: {
    grammar:[
      "Tenses (Present Continuous, Past Continuous)","Modal Verbs (can, could, may, might)",
      "Active & Passive Voice (Intro)","Direct & Indirect Speech (Intro)",
      "Degrees of Comparison","Punctuation",
    ],
    literature:["Honeycomb — Prose & Poems","An Alien Hand — Supplementary"],
    writing:["Formal Letter","Diary Entry","Story Writing"],
    materials:[
      { title:"Modal Verbs Chart & Exercises",        tag:"FREE",    icon:"📝", meta:"PDF · 10 pages" },
      { title:"Present & Past Continuous Notes",      tag:"FREE",    icon:"📋", meta:"PDF · 14 pages" },
      { title:"Degrees of Comparison Worksheet",      tag:"FREE",    icon:"📝", meta:"PDF · 8 pages"  },
      { title:"Class 7 English Full Notes",           tag:"FREE",    icon:"📖", meta:"PDF · 60 pages" },
      { title:"Class 7 Past Year Papers",             tag:"FREE",    icon:"📋", meta:"PDF · 5 papers" },
    ],
  },
  c8: {
    grammar:[
      "All 12 Tenses — Complete","Active & Passive Voice","Direct & Indirect Speech",
      "Clauses (Main & Subordinate)","Reported Speech","Determiners","Non-finite Verbs",
    ],
    literature:["Honeydew — Prose & Poems","It So Happened — Supplementary"],
    writing:["Essay Writing","Email Writing","Report Writing"],
    materials:[
      { title:"All 12 Tenses — Formula Sheet",        tag:"FREE",    icon:"📝", meta:"PDF · 16 pages" },
      { title:"Active & Passive Voice Rules",         tag:"FREE",    icon:"📋", meta:"PDF · 14 pages" },
      { title:"Direct & Indirect Speech Notes",       tag:"FREE",    icon:"📝", meta:"PDF · 12 pages" },
      { title:"Class 8 English Full Notes",           tag:"FREE",    icon:"📖", meta:"PDF · 68 pages" },
      { title:"Class 8 Worksheet Booklet",            tag:"FREE",    icon:"📋", meta:"PDF · 40 pages" },
    ],
  },
  c9: {
    grammar:[
      "Tenses — Advanced Usage","Subject-Verb Agreement","Reported Speech — All Types",
      "Voice Change — All Tenses","Determiners & Quantifiers","Modals — Advanced",
      "Clauses — Noun, Adjective, Adverb",
    ],
    literature:["Beehive — Prose & Poems","Moments — Supplementary Reader"],
    writing:["Descriptive Essay","Formal & Informal Letters","Dialogue Writing","Article Writing"],
    materials:[
      { title:"Reported Speech — All Rules Chart",    tag:"FREE",    icon:"📝", meta:"PDF · 14 pages" },
      { title:"Subject-Verb Agreement Exercises",     tag:"FREE",    icon:"📋", meta:"PDF · 10 pages" },
      { title:"Voice Change — Tense-wise Table",      tag:"FREE",    icon:"📝", meta:"PDF · 12 pages" },
      { title:"Class 9 Grammar Full Notes",           tag:"FREE",    icon:"📖", meta:"PDF · 88 pages" },
      { title:"Class 9 Sample Papers 2024",           tag:"FREE",    icon:"📋", meta:"PDF · 5 papers" },
    ],
  },
  c10: {
    grammar:[
      "Tenses — Board Exam Focus","Editing & Omission","Gap Filling Exercises",
      "Voice Change — Board Pattern","Reported Speech — Board Pattern",
      "Transformation of Sentences","Sentence Reordering",
    ],
    literature:["First Flight — Prose & Poems","Footprints Without Feet — Supplementary"],
    writing:["Formal Letter","Article","Speech Writing","Debate Writing"],
    materials:[
      { title:"Editing & Omission Practice — 200 Qs", tag:"FREE",    icon:"📝", meta:"PDF · 30 pages" },
      { title:"Board-pattern Gap Filling Exercises",  tag:"FREE",    icon:"📋", meta:"PDF · 24 pages" },
      { title:"First Flight — Chapter Summary Notes", tag:"FREE",    icon:"📖", meta:"PDF · 50 pages" },
      { title:"CBSE Class 10 Board Papers 2015–2024", tag:"FREE",    icon:"📋", meta:"PDF · 10 papers"},
      { title:"Class 10 Grammar Full Notes",          tag:"FREE",    icon:"📖", meta:"PDF · 80 pages" },
      { title:"10 Full Mock Tests — Class 10 English",tag:"PREMIUM", icon:"📋", meta:"PDF · 10 papers"},
    ],
  },
  c11: {
    grammar:[
      "Determiners & Articles — Advanced","Tenses in Literature Context",
      "Clauses — All Types","Transformation of Sentences — Advanced",
      "Synthesis of Sentences","Common Errors","Idioms & Phrases",
    ],
    literature:["Hornbill — Prose & Poems","Snapshots — Supplementary"],
    writing:["Notice","Classified Advertisement","Letter to Editor","Report Writing"],
    materials:[
      { title:"Idioms & Phrases — 500 List",          tag:"FREE",    icon:"📝", meta:"PDF · 20 pages" },
      { title:"Sentence Transformation Exercises",    tag:"FREE",    icon:"📋", meta:"PDF · 18 pages" },
      { title:"Hornbill — Chapter-wise Notes",        tag:"FREE",    icon:"📖", meta:"PDF · 70 pages" },
      { title:"Class 11 Grammar Full Notes",          tag:"FREE",    icon:"📖", meta:"PDF · 90 pages" },
      { title:"Class 11 Sample Papers 2024",          tag:"FREE",    icon:"📋", meta:"PDF · 5 papers" },
    ],
  },
  c12: {
    grammar:[
      "Common Errors — Advanced","Editing Passage","Gap Filling — Advanced",
      "Rearrangement of Sentences","Vocabulary — Synonyms & Antonyms",
      "One-word Substitution","Idioms & Phrases — Board Level",
    ],
    literature:["Flamingo — Prose & Poems","Vistas — Supplementary"],
    writing:["Notice","Advertisement","Letter (Formal/Complaint/Job Application)","Article/Speech","Report"],
    materials:[
      { title:"One-word Substitution — 400 Words",    tag:"FREE",    icon:"📝", meta:"PDF · 18 pages" },
      { title:"Flamingo — All Chapter Summaries",     tag:"FREE",    icon:"📖", meta:"PDF · 65 pages" },
      { title:"Vistas — Chapter Notes",               tag:"FREE",    icon:"📖", meta:"PDF · 48 pages" },
      { title:"CBSE Board Papers 2018–2024 Class 12", tag:"FREE",    icon:"📋", meta:"PDF · 7 papers" },
      { title:"Class 12 Grammar Full Notes",          tag:"FREE",    icon:"📖", meta:"PDF · 95 pages" },
      { title:"Class 12 Writing Skills Master Pack",  tag:"PREMIUM", icon:"📋", meta:"PDF · 60 pages" },
    ],
  },
};

/* ══════════════════════════════════════════════════════
   TENSE DATA — structured like the video reference
══════════════════════════════════════════════════════ */
const TENSES = [
  {
    id:"simple-present", name:"Simple Present Tense", emoji:"📌",
    structure:{ pos:"Subject + V1 (s/es for He/She/It)", neg:"Subject + do/does + not + V1", q:"Do/Does + Subject + V1 ?" },
    uses:["Habits & routines: I wake up at 6 AM.","Universal truths: The sun rises in the east.","Permanent facts: She lives in Delhi."],
    keywords:["always","usually","often","sometimes","never","every day","daily","generally","regularly"],
    examples:[
      { s:"I play cricket every day.",       n:"I do not play cricket every day.",       q:"Do I play cricket every day?" },
      { s:"She teaches English.",            n:"She does not teach English.",             q:"Does she teach English?" },
      { s:"They go to school.",              n:"They do not go to school.",               q:"Do they go to school?" },
    ],
    quiz:[
      { q:"She ___ to school every day. (go)",        opts:["go","goes","gone","going"],          ans:1 },
      { q:"They ___ not play football. (do/does)",    opts:["does","do","did","have"],            ans:1 },
      { q:"___ he work here? (Do/Does)",              opts:["Do","Does","Did","Has"],             ans:1 },
      { q:"The sun ___ in the west. (set)",           opts:["set","sets","setting","has set"],    ans:1 },
    ],
  },
  {
    id:"present-continuous", name:"Present Continuous Tense", emoji:"🔄",
    structure:{ pos:"Subject + is/am/are + V1+ing", neg:"Subject + is/am/are + not + V1+ing", q:"Is/Am/Are + Subject + V1+ing ?" },
    uses:["Action happening right now: She is reading.","Temporary action: I am staying at a hotel.","Future plan: We are leaving tomorrow."],
    keywords:["now","right now","at this moment","currently","at present","look","listen"],
    examples:[
      { s:"I am reading a book.",            n:"I am not reading a book.",               q:"Am I reading a book?" },
      { s:"She is cooking food.",            n:"She is not cooking food.",               q:"Is she cooking food?" },
      { s:"They are playing cricket.",       n:"They are not playing cricket.",           q:"Are they playing cricket?" },
    ],
    quiz:[
      { q:"She ___ a letter right now. (write)",      opts:["writes","wrote","is writing","has written"],  ans:2 },
      { q:"They ___ not watching TV. (is/am/are)",    opts:["is","am","are","were"],                       ans:2 },
      { q:"___ he sleeping? (Is/Are/Am)",             opts:["Are","Am","Is","Was"],                        ans:2 },
      { q:"Look! The baby ___. (cry)",                opts:["cries","cried","is crying","was crying"],     ans:2 },
    ],
  },
  {
    id:"present-perfect", name:"Present Perfect Tense", emoji:"✅",
    structure:{ pos:"Subject + have/has + V3 (Past Participle)", neg:"Subject + have/has + not + V3", q:"Have/Has + Subject + V3 ?" },
    uses:["Completed action at unspecified time: I have eaten mango.","Life experience: She has visited Paris.","Just completed: The train has just left.","Since/For duration: She has lived here for 5 years."],
    keywords:["just","already","yet","ever","never","since","for","recently","so far","till now","up to now","lately","once","twice"],
    examples:[
      { s:"I have finished my homework.",    n:"I have not finished my homework.",       q:"Have I finished my homework?" },
      { s:"She has gone to the market.",     n:"She has not gone to the market.",        q:"Has she gone to the market?" },
      { s:"They have played cricket.",       n:"They have not played cricket.",           q:"Have they played cricket?" },
    ],
    quiz:[
      { q:"She ___ already ___ her lunch. (eat)",     opts:["has/eaten","have/ate","has/ate","have/eaten"],    ans:0 },
      { q:"They ___ not ___ the match yet. (win)",    opts:["have/won","has/win","have/win","has/won"],        ans:0 },
      { q:"___ he ___ to Delhi before? (go)",         opts:["Has/gone","Have/went","Has/went","Have/gone"],    ans:0 },
      { q:"I ___ never ___ sushi. (eat)",             opts:["have/eaten","has/eat","have/ate","has/eaten"],    ans:0 },
    ],
  },
  {
    id:"present-perfect-cont", name:"Present Perfect Continuous", emoji:"⏳",
    structure:{ pos:"Subject + have/has + been + V1+ing", neg:"Subject + have/has + not + been + V1+ing", q:"Have/Has + Subject + been + V1+ing ?" },
    uses:["Action started in past, still continuing: She has been studying for 3 hours.","Continuous action with present result: I am tired because I have been running."],
    keywords:["since","for","how long","all day","all morning","all week"],
    examples:[
      { s:"I have been reading since morning.",       n:"I have not been reading since morning.",  q:"Have I been reading since morning?" },
      { s:"She has been teaching for 10 years.",      n:"She has not been teaching for 10 years.", q:"Has she been teaching for 10 years?" },
      { s:"They have been waiting for an hour.",      n:"They have not been waiting for an hour.", q:"Have they been waiting for an hour?" },
    ],
    quiz:[
      { q:"She ___ been working since 8 AM. (have/has)",  opts:["have","has","had","is"],         ans:1 },
      { q:"They ___ been playing for 2 hours.",           opts:["has","is","have","are"],          ans:2 },
      { q:"How long ___ you been waiting?",               opts:["had","have","has","are"],         ans:1 },
      { q:"I ___ been studying all night. (have/has)",    opts:["has","is","am","have"],           ans:3 },
    ],
  },
  {
    id:"simple-past", name:"Simple Past Tense", emoji:"⏪",
    structure:{ pos:"Subject + V2 (Past form)", neg:"Subject + did + not + V1", q:"Did + Subject + V1 ?" },
    uses:["Completed action in the past: She went to school.","Series of past actions: He came, sat, and ate.","Past habit: He played cricket every day (when young)."],
    keywords:["yesterday","last week","last year","ago","in 2010","once","then","before","at that time"],
    examples:[
      { s:"I played cricket yesterday.",     n:"I did not play cricket yesterday.",      q:"Did I play cricket yesterday?" },
      { s:"She wrote a letter.",             n:"She did not write a letter.",            q:"Did she write a letter?" },
      { s:"They went to the park.",          n:"They did not go to the park.",           q:"Did they go to the park?" },
    ],
    quiz:[
      { q:"She ___ to school yesterday. (go)",    opts:["goes","go","went","gone"],       ans:2 },
      { q:"They ___ not come yesterday. (did/do)", opts:["do","does","did","have"],       ans:2 },
      { q:"___ he finish his work? (Did/Does)",    opts:["Does","Do","Did","Has"],        ans:2 },
      { q:"I ___ him last week. (see)",            opts:["see","sees","seen","saw"],      ans:3 },
    ],
  },
  {
    id:"past-continuous", name:"Past Continuous Tense", emoji:"📽️",
    structure:{ pos:"Subject + was/were + V1+ing", neg:"Subject + was/were + not + V1+ing", q:"Was/Were + Subject + V1+ing ?" },
    uses:["Action in progress at a past time: I was sleeping at 9 PM.","Two simultaneous past actions: While she was cooking, he was reading.","Interrupted past action: I was walking when it rained."],
    keywords:["while","when","at that time","at 9 PM yesterday","all morning (yesterday)"],
    examples:[
      { s:"I was sleeping at 9 PM.",         n:"I was not sleeping at 9 PM.",            q:"Was I sleeping at 9 PM?" },
      { s:"She was cooking food.",           n:"She was not cooking food.",              q:"Was she cooking food?" },
      { s:"They were playing cricket.",      n:"They were not playing cricket.",          q:"Were they playing cricket?" },
    ],
    quiz:[
      { q:"She ___ cooking when I arrived. (was/were)",  opts:["were","is","was","been"],           ans:2 },
      { q:"They ___ not studying last night.",           opts:["was","is","were","are"],            ans:2 },
      { q:"___ he sleeping when you called?",            opts:["Were","Are","Is","Was"],            ans:3 },
      { q:"While I ___ reading, she called.",            opts:["was","is","were","am"],             ans:0 },
    ],
  },
  {
    id:"past-perfect", name:"Past Perfect Tense", emoji:"🕰️",
    structure:{ pos:"Subject + had + V3", neg:"Subject + had + not + V3", q:"Had + Subject + V3 ?" },
    uses:["Action completed before another past action: He had eaten before she came.","First of two past actions uses Past Perfect."],
    keywords:["before","after","already","just","by the time","when","no sooner...than","hardly...when"],
    examples:[
      { s:"He had eaten before she came.",   n:"He had not eaten before she came.",      q:"Had he eaten before she came?" },
      { s:"She had left when I arrived.",    n:"She had not left when I arrived.",       q:"Had she left when I arrived?" },
      { s:"They had finished the work.",     n:"They had not finished the work.",        q:"Had they finished the work?" },
    ],
    quiz:[
      { q:"She ___ already left before I came. (had/has)",  opts:["has","have","had","was"],       ans:2 },
      { q:"He ___ not finished work when she came.",        opts:["has","have","had","was"],       ans:2 },
      { q:"___ they eaten before we arrived?",              opts:["Has","Have","Had","Were"],      ans:2 },
      { q:"By the time I reached, the train ___ left.",     opts:["has","have","had","was"],       ans:2 },
    ],
  },
  {
    id:"simple-future", name:"Simple Future Tense", emoji:"🚀",
    structure:{ pos:"Subject + will + V1", neg:"Subject + will + not + V1", q:"Will + Subject + V1 ?" },
    uses:["Future action/event: She will come tomorrow.","Promise: I will help you.","Prediction: It will rain today.","Spontaneous decision: I will answer the phone."],
    keywords:["tomorrow","next week","next year","soon","in future","later","shortly","definitely"],
    examples:[
      { s:"I will go to school tomorrow.",   n:"I will not go to school tomorrow.",      q:"Will I go to school tomorrow?" },
      { s:"She will cook food.",             n:"She will not cook food.",               q:"Will she cook food?" },
      { s:"They will play cricket.",         n:"They will not play cricket.",            q:"Will they play cricket?" },
    ],
    quiz:[
      { q:"She ___ come tomorrow. (will/shall)",   opts:["shall","would","will","is"],          ans:2 },
      { q:"They ___ not go there.",                opts:["won't","doesn't","isn't","hadn't"],   ans:0 },
      { q:"___ he help us? (Will/Would)",          opts:["Would","Shall","Will","Is"],          ans:2 },
      { q:"I promise I ___ finish this today.",    opts:["am","have","will","was"],             ans:2 },
    ],
  },
];

/* ══════════════════════════════════════════════════════
   QUIZ COMPONENT
══════════════════════════════════════════════════════ */
function QuizBlock({ questions }) {
  const [idx,setIdx]=useState(0); const [score,setScore]=useState(0);
  const [sel,setSel]=useState(null); const [ans,setAns]=useState(false); const [done,setDone]=useState(false);
  const cur=questions[idx]; const pct=Math.round((score/questions.length)*100);
  const pick=(i)=>{ if(ans)return; setSel(i); setAns(true); if(i===cur.ans)setScore(s=>s+1); };
  const next=()=>{ if(idx+1<questions.length){setIdx(i=>i+1);setSel(null);setAns(false);}else setDone(true); };
  const reset=()=>{ setIdx(0);setScore(0);setSel(null);setAns(false);setDone(false); };
  if(done)return(
    <div style={{textAlign:"center",padding:"1.5rem"}}>
      <div style={{width:80,height:80,borderRadius:"50%",background:`conic-gradient(#c9a84c ${pct}%,rgba(255,255,255,.08) 0)`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto .8rem",position:"relative"}}>
        <div style={{position:"absolute",inset:7,background:"#162038",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",fontWeight:900,color:"#c9a84c"}}>{pct}%</div>
      </div>
      <p style={{color:"#fff",fontWeight:700,marginBottom:".3rem"}}>{score}/{questions.length} Correct</p>
      <p style={{color:"#8a9bb5",fontSize:".82rem",marginBottom:"1rem"}}>{pct>=80?"🏆 Excellent!":pct>=60?"👍 Good job!":"📚 Keep practising!"}</p>
      <button className="btn-gold" onClick={reset} style={{fontSize:".82rem"}}>🔁 Try Again</button>
    </div>
  );
  return(
    <div>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:".75rem",color:"#8a9bb5",marginBottom:".5rem"}}>
        <span>Q {idx+1}/{questions.length}</span><span>Score: <strong style={{color:"#c9a84c"}}>{score}</strong></span>
      </div>
      <div style={{height:4,background:"rgba(255,255,255,.08)",borderRadius:50,overflow:"hidden",marginBottom:"1rem"}}>
        <div style={{height:"100%",width:`${(idx/questions.length)*100}%`,background:"linear-gradient(90deg,#c9a84c,#e8c96a)",borderRadius:50}}/>
      </div>
      <p style={{color:"#fff",fontWeight:700,fontSize:".92rem",marginBottom:"1rem",lineHeight:1.5}}>{cur.q}</p>
      {cur.opts.map((o,i)=>(
        <button key={i} onClick={()=>pick(i)} disabled={ans}
          style={{width:"100%",textAlign:"left",padding:".65rem .95rem",marginBottom:".42rem",borderRadius:9,fontFamily:"inherit",fontSize:".86rem",cursor:ans?"not-allowed":"pointer",
            border:!ans?"1.5px solid rgba(255,255,255,.1)":i===cur.ans?"1.5px solid #22c55e":i===sel?"1.5px solid #ef4444":"1.5px solid rgba(255,255,255,.06)",
            background:!ans?"rgba(255,255,255,.04)":i===cur.ans?"rgba(34,197,94,.1)":i===sel?"rgba(239,68,68,.1)":"rgba(255,255,255,.02)",
            color:!ans?"#f5f0e8":i===cur.ans?"#4ade80":i===sel?"#f87171":"#8a9bb5"}}>
          {String.fromCharCode(65+i)}.  {o}
        </button>
      ))}
      {ans&&(
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:".6rem"}}>
          <span style={{fontSize:".82rem",fontWeight:700,color:sel===cur.ans?"#4ade80":"#f87171"}}>{sel===cur.ans?"✓ Correct!":"✗ Ans: "+String.fromCharCode(65+cur.ans)}</span>
          <button className="btn-gold" onClick={next} style={{fontSize:".78rem",padding:".4rem .9rem"}}>{idx+1<questions.length?"Next →":"Finish"}</button>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   TENSE LESSON PANEL
══════════════════════════════════════════════════════ */
function TenseLesson({ tense }) {
  const [tab,setTab]=useState("lesson");
  const TABS=[["lesson","📖 Lesson"],["examples","📋 Examples"],["quiz","🧠 Quiz"]];
  return(
    <div style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:16,padding:"1.5rem"}}>
      {/* Header */}
      <div style={{display:"flex",alignItems:"center",gap:".8rem",marginBottom:"1.2rem",flexWrap:"wrap"}}>
        <span style={{fontSize:"2rem"}}>{tense.emoji}</span>
        <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",color:"#fff"}}>{tense.name}</h3>
      </div>
      {/* Tab bar */}
      <div style={{display:"flex",gap:".2rem",borderBottom:"1px solid rgba(255,255,255,.07)",marginBottom:"1.3rem"}}>
        {TABS.map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)}
            style={{padding:".6rem 1rem",background:"transparent",border:"none",borderBottom:t===tab?"2px solid #c9a84c":"2px solid transparent",color:t===tab?"#c9a84c":"#8a9bb5",fontSize:".82rem",fontWeight:600,cursor:"pointer"}}>
            {l}
          </button>
        ))}
      </div>

      {/* LESSON */}
      {tab==="lesson"&&(
        <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
          {/* Structure Box */}
          <div style={{background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.25)",borderRadius:12,padding:"1.1rem"}}>
            <div style={{fontSize:".7rem",color:"#c9a84c",fontWeight:800,letterSpacing:".1em",textTransform:"uppercase",marginBottom:".7rem"}}>📐 Structure / Formula</div>
            {[["✅ Positive",tense.structure.pos,"#4ecb71","rgba(78,203,113,.08)"],
              ["❌ Negative",tense.structure.neg,"#f87171","rgba(239,68,68,.08)"],
              ["❓ Question",tense.structure.q,  "#4a9eff","rgba(74,158,255,.08)"]].map(([lbl,val,col,bg])=>(
              <div key={lbl} style={{background:bg,border:`1px solid ${col}33`,borderRadius:8,padding:".65rem .9rem",marginBottom:".5rem",display:"flex",gap:".8rem",alignItems:"flex-start"}}>
                <span style={{fontSize:".78rem",fontWeight:800,color:col,flexShrink:0,minWidth:70}}>{lbl}</span>
                <span style={{fontFamily:"monospace",fontSize:".88rem",color:"#f5f0e8",lineHeight:1.5}}>{val}</span>
              </div>
            ))}
          </div>
          {/* Uses */}
          <div>
            <div style={{fontSize:".72rem",color:"#8a9bb5",fontWeight:700,textTransform:"uppercase",letterSpacing:".08em",marginBottom:".6rem"}}>📌 When to Use</div>
            {tense.uses.map((u,i)=>(
              <div key={i} style={{display:"flex",gap:".7rem",padding:".55rem 0",borderBottom:"1px solid rgba(255,255,255,.05)"}}>
                <span style={{color:"#c9a84c",fontWeight:900,flexShrink:0}}>→</span>
                <span style={{fontSize:".85rem",color:"#f5f0e8",lineHeight:1.55}}>{u}</span>
              </div>
            ))}
          </div>
          {/* Keywords */}
          <div>
            <div style={{fontSize:".72rem",color:"#8a9bb5",fontWeight:700,textTransform:"uppercase",letterSpacing:".08em",marginBottom:".6rem"}}>🔑 Signal Words / Keywords</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:".4rem"}}>
              {tense.keywords.map(k=>(
                <span key={k} style={{background:"rgba(74,158,255,.1)",border:"1px solid rgba(74,158,255,.25)",color:"#4a9eff",fontSize:".76rem",fontWeight:700,padding:".2rem .7rem",borderRadius:50}}>{k}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EXAMPLES */}
      {tab==="examples"&&(
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:500}}>
            <thead>
              <tr>
                {["✅ Positive","❌ Negative","❓ Question"].map(h=>(
                  <th key={h} style={{padding:".7rem .8rem",background:"rgba(255,255,255,.04)",color:"#c9a84c",fontSize:".78rem",fontWeight:700,textAlign:"left",borderBottom:"1px solid rgba(255,255,255,.1)"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tense.examples.map((ex,i)=>(
                <tr key={i} style={{borderBottom:"1px solid rgba(255,255,255,.05)"}}>
                  <td style={{padding:".7rem .8rem",fontSize:".83rem",color:"#4ade80"}}>{ex.s}</td>
                  <td style={{padding:".7rem .8rem",fontSize:".83rem",color:"#f87171"}}>{ex.n}</td>
                  <td style={{padding:".7rem .8rem",fontSize:".83rem",color:"#60a5fa"}}>{ex.q}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* QUIZ */}
      {tab==="quiz"&&<QuizBlock questions={tense.quiz}/>}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════════ */
export default function English() {
  const [cls,     setCls]     = useState("c10");
  const [section, setSection] = useState("grammar"); // grammar | tenses | literature | writing | material
  const [tenseId, setTenseId] = useState("present-perfect");

  const cur     = CURRICULUM[cls];
  const tense   = TENSES.find(t=>t.id===tenseId);

  const dl=(title,tag)=>{
    if(tag==="PREMIUM") toast("🔒 Premium plan required. See Pricing →");
    else toast.success(`✓ "${title}" download started!`);
  };

  const SECTIONS=[
    ["grammar",   "📐 Grammar Topics"],
    ["tenses",    "📅 All Tenses"],
    ["literature","📚 Literature"],
    ["writing",   "✍️ Writing Skills"],
    ["material",  "📥 Study Material"],
  ];

  return(
    <div>
      {/* HERO */}
      <section style={{padding:"6rem 4% 3rem",background:"linear-gradient(135deg,#08111f,#0d1f3c)"}}>
        <div className="badge-pill" style={{marginBottom:"1rem"}}>📚 English Language & Grammar</div>
        <h1 style={{color:"#fff",marginBottom:".7rem"}}>Master <em style={{color:"#c9a84c"}}>English Grammar</em></h1>
        <p style={{color:"#8a9bb5",fontSize:".95rem",maxWidth:560}}>
          Class-wise curriculum · All 12 tenses with formula, examples & quiz · Literature · Writing skills · Free study material downloads
        </p>
      </section>

      <section style={{padding:"2rem 4%",display:"grid",gridTemplateColumns:"230px 1fr",gap:"2rem",alignItems:"start"}}>

        {/* SIDEBAR */}
        <div style={{display:"flex",flexDirection:"column",gap:".8rem"}}>
          {/* Class selector */}
          <div style={{background:"#111a2e",border:"1px solid rgba(255,255,255,.07)",borderRadius:14,padding:"1.1rem"}}>
            <div style={{fontSize:".7rem",color:"#8a9bb5",textTransform:"uppercase",letterSpacing:".08em",marginBottom:".7rem",fontWeight:700}}>Select Class</div>
            {CLASSES.map(c=>(
              <div key={c.id} onClick={()=>{setCls(c.id);setSection("grammar");}}
                style={{padding:".52rem .8rem",borderRadius:8,fontSize:".84rem",cursor:"pointer",display:"flex",alignItems:"center",gap:".5rem",marginBottom:".2rem",color:cls===c.id?"#c9a84c":"#8a9bb5",background:cls===c.id?"rgba(201,168,76,.12)":"transparent",transition:"all .2s"}}>
                {c.emoji} {c.label}
              </div>
            ))}
          </div>
          {/* Sections */}
          <div style={{background:"#111a2e",border:"1px solid rgba(255,255,255,.07)",borderRadius:14,padding:"1.1rem"}}>
            <div style={{fontSize:".7rem",color:"#8a9bb5",textTransform:"uppercase",letterSpacing:".08em",marginBottom:".7rem",fontWeight:700}}>Sections</div>
            {SECTIONS.map(([id,label])=>(
              <div key={id} onClick={()=>setSection(id)}
                style={{padding:".52rem .8rem",borderRadius:8,fontSize:".84rem",cursor:"pointer",display:"flex",alignItems:"center",gap:".5rem",marginBottom:".2rem",color:section===id?"#c9a84c":"#8a9bb5",background:section===id?"rgba(201,168,76,.12)":"transparent",transition:"all .2s",fontWeight:section===id?700:400}}>
                {label}
              </div>
            ))}
            <div style={{marginTop:"1rem",paddingTop:".9rem",borderTop:"1px solid rgba(255,255,255,.06)"}}>
              <Link to="/book-tutor" className="btn-gold" style={{display:"block",textAlign:"center",fontSize:".8rem",padding:".5rem"}}>
                📅 Book English Tutor
              </Link>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div>
          {/* ── GRAMMAR TOPICS ── */}
          {section==="grammar"&&(
            <div>
              <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:".4rem"}}>
                📐 Grammar Topics — {CLASSES.find(c=>c.id===cls)?.label}
              </h2>
              <p style={{color:"#8a9bb5",fontSize:".88rem",marginBottom:"1.5rem"}}>Key grammar chapters in this class. Click a topic to explore lessons, examples and practice.</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:"1rem"}}>
                {cur.grammar.map((topic,i)=>(
                  <div key={i} className="card" style={{cursor:"pointer"}}
                    onClick={()=>{ if(topic.toLowerCase().includes("tense")){setSection("tenses");} }}>
                    <div style={{fontSize:"1.5rem",marginBottom:".6rem"}}>
                      {topic.includes("Tense")?"📅":topic.includes("Voice")?"🔄":topic.includes("Speech")?"💬":topic.includes("Noun")?"🔤":topic.includes("Article")?"📰":topic.includes("Modal")?"🔧":topic.includes("Clause")?"🔗":"📌"}
                    </div>
                    <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:".97rem",color:"#fff",marginBottom:".3rem"}}>{topic}</h3>
                    <p style={{fontSize:".76rem",color:"#8a9bb5"}}>Formula · Examples · Practice exercises · Quiz</p>
                    {topic.toLowerCase().includes("tense")&&(
                      <span style={{fontSize:".7rem",background:"rgba(201,168,76,.12)",color:"#c9a84c",border:"1px solid rgba(201,168,76,.25)",padding:".15rem .6rem",borderRadius:50,marginTop:".6rem",display:"inline-block",fontWeight:700}}>→ View All Tenses</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── ALL TENSES ── */}
          {section==="tenses"&&(
            <div>
              <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:".4rem"}}>📅 All 12 Tenses</h2>
              <p style={{color:"#8a9bb5",fontSize:".88rem",marginBottom:"1.3rem"}}>Click any tense to study its formula, uses, keywords, examples table and practice quiz.</p>
              {/* Tense selector */}
              <div style={{display:"flex",flexWrap:"wrap",gap:".45rem",marginBottom:"1.5rem"}}>
                {TENSES.map(t=>(
                  <button key={t.id} onClick={()=>setTenseId(t.id)}
                    style={{padding:".42rem 1rem",borderRadius:50,fontSize:".8rem",fontWeight:700,cursor:"pointer",border:"1.5px solid",
                      borderColor:tenseId===t.id?"rgba(201,168,76,.5)":"rgba(255,255,255,.1)",
                      background:tenseId===t.id?"rgba(201,168,76,.12)":"transparent",
                      color:tenseId===t.id?"#c9a84c":"#8a9bb5"}}>
                    {t.emoji} {t.name}
                  </button>
                ))}
              </div>
              {tense&&<TenseLesson tense={tense}/>}
            </div>
          )}

          {/* ── LITERATURE ── */}
          {section==="literature"&&(
            <div>
              <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:".4rem"}}>
                📚 Literature — {CLASSES.find(c=>c.id===cls)?.label}
              </h2>
              <p style={{color:"#8a9bb5",fontSize:".88rem",marginBottom:"1.5rem"}}>Prescribed textbooks, chapter summaries and literary devices for board exams.</p>
              <div style={{display:"flex",flexDirection:"column",gap:".8rem"}}>
                {cur.literature.map((item,i)=>(
                  <div key={i} style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"1.1rem",display:"flex",alignItems:"center",gap:"1rem"}}>
                    <span style={{fontSize:"1.5rem",flexShrink:0}}>📖</span>
                    <div style={{flex:1}}>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:".95rem",color:"#fff",marginBottom:".25rem"}}>{item}</div>
                      <div style={{fontSize:".76rem",color:"#8a9bb5"}}>Summary · Character analysis · Theme · Literary devices · Important questions</div>
                    </div>
                    <Link to="/book-tutor" style={{fontSize:".76rem",color:"#c9a84c",fontWeight:700,flexShrink:0}}>Get Help →</Link>
                  </div>
                ))}
              </div>
              <div style={{background:"rgba(74,158,255,.08)",border:"1px solid rgba(74,158,255,.2)",borderRadius:12,padding:"1.1rem",marginTop:"1.2rem"}}>
                <div style={{fontSize:".78rem",fontWeight:700,color:"#4a9eff",marginBottom:".4rem"}}>💡 Board Exam Tip</div>
                <p style={{fontSize:".83rem",color:"#f5f0e8",lineHeight:1.65}}>For literature, always learn the chapter theme, key character traits, 2–3 important quotes and expected long-answer questions. Our tutors provide chapter-wise notes and predicted board questions.</p>
              </div>
            </div>
          )}

          {/* ── WRITING SKILLS ── */}
          {section==="writing"&&(
            <div>
              <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:".4rem"}}>
                ✍️ Writing Skills — {CLASSES.find(c=>c.id===cls)?.label}
              </h2>
              <p style={{color:"#8a9bb5",fontSize:".88rem",marginBottom:"1.5rem"}}>Formats, marking schemes, sample answers and key phrases for each writing type.</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:"1rem"}}>
                {cur.writing.map((w,i)=>(
                  <div key={i} className="card">
                    <div style={{fontSize:"1.5rem",marginBottom:".6rem"}}>
                      {w.includes("Letter")?"✉️":w.includes("Essay")?"📄":w.includes("Notice")?"📌":w.includes("Report")?"📊":w.includes("Article")?"📰":w.includes("Speech")?"🎤":w.includes("Diary")?"📔":w.includes("Email")?"📧":w.includes("Debate")?"⚖️":w.includes("Dialogue")?"💬":w.includes("Paragraph")?"📝":"✍️"}
                    </div>
                    <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:".97rem",color:"#fff",marginBottom:".3rem"}}>{w}</h3>
                    <p style={{fontSize:".76rem",color:"#8a9bb5",marginBottom:".8rem"}}>Format · Word limit · Marking scheme · Sample answer · Key phrases</p>
                    <Link to="/book-tutor" style={{fontSize:".76rem",color:"#c9a84c",fontWeight:700}}>Practice with Tutor →</Link>
                  </div>
                ))}
              </div>
              <div style={{background:"rgba(78,203,113,.08)",border:"1px solid rgba(78,203,113,.2)",borderRadius:12,padding:"1.1rem",marginTop:"1.2rem"}}>
                <div style={{fontSize:".78rem",fontWeight:700,color:"#4ecb71",marginBottom:".4rem"}}>✅ Writing Tip</div>
                <p style={{fontSize:".83rem",color:"#f5f0e8",lineHeight:1.65}}>Always follow the exact format, stay within the word limit, and use topic-specific vocabulary. Our tutors will review your writing and give detailed feedback before your exams.</p>
              </div>
            </div>
          )}

          {/* ── STUDY MATERIAL ── */}
          {section==="material"&&(
            <div>
              <h2 style={{fontFamily:"'Playfair Display',serif",color:"#fff",marginBottom:".4rem"}}>
                📥 Free Study Material — {CLASSES.find(c=>c.id===cls)?.label} English
              </h2>
              <p style={{color:"#8a9bb5",fontSize:".88rem",marginBottom:"1.5rem"}}>Download notes, worksheets, past papers and formula sheets — all free.</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:"1rem"}}>
                {cur.materials.map((m,i)=>(
                  <div key={i} style={{background:"#162038",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"1.1rem",display:"flex",flexDirection:"column",gap:".5rem",transition:"border-color .2s"}}
                    onMouseOver={e=>e.currentTarget.style.borderColor="rgba(201,168,76,.3)"}
                    onMouseOut={e=>e.currentTarget.style.borderColor="rgba(255,255,255,.07)"}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <span style={{fontSize:"1.5rem"}}>{m.icon}</span>
                      <span style={{fontSize:".65rem",padding:".15rem .55rem",borderRadius:50,fontWeight:800,
                        background:m.tag==="FREE"?"rgba(78,203,113,.12)":"rgba(201,168,76,.12)",
                        color:m.tag==="FREE"?"#4ecb71":"#c9a84c",
                        border:m.tag==="FREE"?"1px solid rgba(78,203,113,.25)":"1px solid rgba(201,168,76,.25)"}}>
                        {m.tag}
                      </span>
                    </div>
                    <div style={{fontSize:".84rem",fontWeight:700,color:"#fff",lineHeight:1.35}}>{m.title}</div>
                    <div style={{fontSize:".72rem",color:"#8a9bb5"}}>{m.meta}</div>
                    <button onClick={()=>dl(m.title,m.tag)}
                      style={{marginTop:"auto",background:m.tag==="FREE"?"rgba(201,168,76,.12)":"rgba(255,255,255,.05)",border:`1px solid ${m.tag==="FREE"?"rgba(201,168,76,.3)":"rgba(255,255,255,.1)"}`,color:m.tag==="FREE"?"#c9a84c":"#8a9bb5",fontSize:".76rem",fontWeight:700,padding:".38rem .8rem",borderRadius:50,cursor:"pointer",width:"100%"}}>
                      {m.tag==="FREE"?"⬇ Download Free":"🔒 Premium Only"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <style>{`@media(max-width:900px){section[style*="230px"]{grid-template-columns:1fr!important}div[style*="sticky"]{position:static!important}}`}</style>
      </section>
    </div>
  );
}
