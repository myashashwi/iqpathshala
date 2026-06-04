import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
    <footer style={{background:"rgba(255,255,255,.018)",borderTop:"1px solid rgba(255,255,255,.05)",padding:"3rem 4% 1.5rem",display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:"3rem"}}>
      <div>
        <div style={{display:"flex",alignItems:"center",gap:".6rem",marginBottom:".8rem"}}>
          <div style={{width:36,height:36,borderRadius:9,background:"linear-gradient(135deg,#c9a84c,#e8c96a)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:".85rem",color:"#0a1628"}}>IQ</div>
          <span style={{fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:"1.05rem",color:"#fff"}}>IQ <span style={{color:"#4db84d"}}>Pathshala</span></span>
        </div>
        <p style={{color:"#8a9bb5",fontSize:".8rem",lineHeight:1.7,maxWidth:220,marginBottom:".9rem"}}>India's premier tutorial services — expert tutors, live classes, and proven results from Class 1 to competitive exams.</p>
        <div style={{display:"flex",gap:".5rem",flexWrap:"wrap"}}>
          <a href="https://wa.me/919569363985" target="_blank" rel="noreferrer" style={{background:"#25d366",color:"#fff",fontSize:".76rem",fontWeight:700,padding:".32rem .8rem",borderRadius:50}}>💬 WhatsApp</a>
          <a href="tel:+919569363985" style={{background:"rgba(255,255,255,.07)",color:"#f5f0e8",fontSize:".76rem",fontWeight:700,padding:".32rem .8rem",borderRadius:50}}>📞 Call Us</a>
        </div>
      </div>
      {[
        { head:"Learn", links:[{to:"/learn",l:"All Classes"},{to:"/learn",l:"JEE Prep"},{to:"/learn",l:"NEET Prep"},{to:"/quiz",l:"Quiz & MCQs"},{to:"/study-material",l:"Study Material"},{to:"/library",l:"Free Library"},{to:"/english",l:"English Grammar"}] },
        { head:"Services", links:[{to:"/tutors",l:"Find a Tutor"},{to:"/book-tutor",l:"Book Demo"},{to:"/kids",l:"Kids Zone"},{to:"/lesson",l:"Live Lessons"},{to:"/tutor-apply",l:"Become a Tutor"},{to:"/compare",l:"Compare"}] },
        { head:"Support", links:[{to:"/login",l:"Login / Register"},{to:"/dashboard",l:"Dashboard"},{to:"/parent-dashboard",l:"Parent Portal"},{to:"/payment",l:"Pricing"},{to:"/",l:"WhatsApp Support"}] },
      ].map(col => (
        <div key={col.head}>
          <h4 style={{fontFamily:"'Playfair Display',serif",color:"#fff",fontSize:".9rem",marginBottom:"1rem"}}>{col.head}</h4>
          <ul style={{listStyle:"none"}}>
            {col.links.map(lk=>(
              <li key={lk.l} style={{marginBottom:".5rem"}}>
                <Link to={lk.to} style={{color:"#8a9bb5",fontSize:".82rem",transition:"color .2s"}}
                  onMouseOver={e=>e.target.style.color="#c9a84c"}
                  onMouseOut={e=>e.target.style.color="#8a9bb5"}>
                  {lk.l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <style>{`@media(max-width:768px){footer{grid-template-columns:1fr;gap:1.5rem}}`}</style>
    </footer>
    <div style={{padding:"1.2rem 4%",borderTop:"1px solid rgba(255,255,255,.045)",display:"flex",justifyContent:"space-between",alignItems:"center",color:"#8a9bb5",fontSize:".76rem",flexWrap:"wrap",gap:".5rem"}}>
      <span>© 2026 IQ Pathshala. All rights reserved.</span>
      <span>📞 +91 9569363985 · hello@iqpathshala.in</span>
      <span>Learn · Grow · Succeed</span>
    </div>
    <a className="wa-float" href="https://wa.me/919569363985" target="_blank" rel="noreferrer">💬 Chat on WhatsApp</a>
    </>
  );
}
