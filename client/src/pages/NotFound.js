import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section style={{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"6rem 4%",textAlign:"center"}}>
      <div>
        <div style={{fontSize:"6rem",lineHeight:1,marginBottom:"1rem"}}>😕</div>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2rem,8vw,5rem)",fontWeight:900,color:"#c9a84c",marginBottom:".5rem"}}>404</h1>
        <h2 style={{color:"#fff",fontSize:"1.5rem",marginBottom:".8rem"}}>Page Not Found</h2>
        <p style={{color:"#8a9bb5",maxWidth:420,margin:"0 auto 2rem",lineHeight:1.75}}>The page you are looking for doesn't exist or has been moved. Let's get you back on track.</p>
        <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
          <Link to="/"      className="btn-gold">🏠 Go to Homepage</Link>
          <Link to="/learn" className="btn-outline">🎓 Browse Classes</Link>
        </div>
        <div style={{marginTop:"2rem",display:"flex",gap:".8rem",justifyContent:"center",flexWrap:"wrap"}}>
          {[["Find Tutors","/tutors"],["Take a Quiz","/quiz"],["Book Demo","/book-tutor"],["WhatsApp Us","https://wa.me/919569363985"]].map(([l,to])=>(
            <Link key={l} to={to} style={{color:"#8a9bb5",fontSize:".82rem"}}
              onMouseOver={e=>e.target.style.color="#c9a84c"}
              onMouseOut={e=>e.target.style.color="#8a9bb5"}>
              {l}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
