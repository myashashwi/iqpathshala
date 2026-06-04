import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout, isAuth } = useAuth();
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const loc = useLocation();
  const nav = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [loc]);

  const links = [
    { to:"/learn",          label:"🎓 Learn"   },
    { to:"/tutors",         label:"👨‍🏫 Tutors"  },
    { to:"/quiz",           label:"🧠 Quiz"    },
    { to:"/kids",           label:"🎮 Kids"    },
    { to:"/english",        label:"🇬🇧 English" },
    { to:"/study-material", label:"📚 Study"   },
    { to:"/compare",        label:"⚖️ Compare" },
    { to:"/payment",        label:"💳 Pricing" },
  ];

  const navStyle = {
    position: "sticky", top: 0, zIndex: 200,
    background: scrolled ? "rgba(10,22,40,.99)" : "rgba(10,22,40,.92)",
    backdropFilter: "blur(18px)",
    borderBottom: "1px solid rgba(255,255,255,.07)",
    padding: scrolled ? ".7rem 4%" : "1rem 4%",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    transition: "all .3s",
  };

  const handleLogout = () => { logout(); nav("/"); };

  return (
    <>
      <nav style={navStyle}>
        {/* Logo */}
        <Link to="/" style={{ display:"flex", alignItems:"center", gap:".6rem", textDecoration:"none" }}>
          <div style={{ width:36, height:36, borderRadius:9, background:"linear-gradient(135deg,#c9a84c,#e8c96a)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Playfair Display',serif", fontSize:".85rem", fontWeight:900, color:"#0a1628" }}>IQ</div>
          <div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.1rem", fontWeight:900, color:"#fff" }}>
              IQ <span style={{ color:"#4db84d" }}>Pathshala</span>
            </div>
            <div style={{ fontSize:".58rem", color:"#c9a84c", letterSpacing:".08em", textTransform:"uppercase" }}>Tutorial Services</div>
          </div>
        </Link>

        {/* Desktop links */}
        <ul style={{ listStyle:"none", display:"flex", alignItems:"center", gap:"1.8rem", margin:0, padding:0 }} className="desktop-nav">
          {links.map(l => (
            <li key={l.to}>
              <Link to={l.to} style={{ color: loc.pathname===l.to ? "#c9a84c" : "#8a9bb5", fontSize:".84rem", fontWeight:500, transition:"color .2s", textDecoration:"none" }}>
                {l.label}
              </Link>
            </li>
          ))}
          {isAuth ? (
            <>
              <li>
                <Link to={user?.role==="parent" ? "/parent-dashboard" : "/dashboard"}
                  style={{ color:"#8a9bb5", fontSize:".84rem", fontWeight:500, textDecoration:"none" }}>
                  📊 Dashboard
                </Link>
              </li>
              <li>
                <button onClick={handleLogout}
                  style={{ background:"rgba(224,92,92,.15)", border:"1px solid rgba(224,92,92,.3)", color:"#e87878", padding:".44rem 1rem", borderRadius:50, fontSize:".82rem", fontWeight:700, cursor:"pointer" }}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/book-tutor" style={{ background:"linear-gradient(135deg,#c9a84c,#e8c96a)", color:"#0a1628", fontWeight:800, fontSize:".82rem", padding:".44rem 1.1rem", borderRadius:50, textDecoration:"none" }}>
                Free Demo
              </Link>
            </li>
          )}
        </ul>

        {/* Hamburger button for mobile */}
        <button
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle mobile menu"
          className="hamburger-mobile-btn"
          style={{ background:"none", border:"none", cursor:"pointer", padding:4, display:"none", flexDirection:"column", gap:5 }}>
          <span style={{ display:"block", width:22, height:2, background:"#f5f0e8", borderRadius:2, transition:".3s", transform: mobileOpen ? "rotate(45deg) translate(5px,5px)" : "none" }}/>
          <span style={{ display:"block", width:22, height:2, background:"#f5f0e8", borderRadius:2, transition:".3s", opacity: mobileOpen ? 0 : 1 }}/>
          <span style={{ display:"block", width:22, height:2, background:"#f5f0e8", borderRadius:2, transition:".3s", transform: mobileOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }}/>
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="mobile-menu-overlay" style={{ position:"fixed", top:64, left:0, right:0, zIndex:199, background:"rgba(10,22,40,.99)", backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(255,255,255,.07)", display:"flex", flexDirection:"column", padding:".5rem 0 1rem" }}>
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{ padding:".8rem 5%", color: loc.pathname===l.to ? "#c9a84c" : "#8a9bb5", fontSize:".95rem", borderBottom:"1px solid rgba(255,255,255,.04)", textDecoration:"none" }}>
              {l.label}
            </Link>
          ))}
          {isAuth ? (
            <>
              <Link to={user?.role==="parent" ? "/parent-dashboard" : "/dashboard"} style={{ padding:".8rem 5%", color:"#8a9bb5", fontSize:".95rem", borderBottom:"1px solid rgba(255,255,255,.04)", textDecoration:"none" }}>📊 Dashboard</Link>
              <button onClick={handleLogout} style={{ margin:"1rem 5% 0", padding:".7rem", background:"rgba(224,92,92,.15)", border:"1px solid rgba(224,92,92,.3)", color:"#e87878", borderRadius:8, fontSize:".9rem", fontWeight:700, cursor:"pointer" }}>Logout</button>
            </>
          ) : (
            <Link to="/book-tutor" style={{ margin:"1rem 5% 0", padding:".7rem", background:"linear-gradient(135deg,#c9a84c,#e8c96a)", color:"#0a1628", borderRadius:8, display:"block", textAlign:"center", fontWeight:800, textDecoration:"none" }}>Book Free Demo</Link>
          )}
        </div>
      )}

      <style>{`
        @media(max-width:960px) {
          .desktop-nav { display: none !important; }
          .hamburger-mobile-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
