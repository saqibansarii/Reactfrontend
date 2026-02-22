import { useState, useEffect } from "react";
import { DATA } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const links = ["about", "skills", "projects", "contact"];

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(8,12,20,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid #1a2235" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        
        {/* Logo */}
        <button
          onClick={() => scrollTo("hero")}
          style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "20px", fontWeight: 700, color: "white", letterSpacing: "-0.03em" }}
        >
          JD<span style={{ color: "#00d4ff" }}>.</span>
        </button>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: "36px" }} className="hidden-mobile">
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className="nav-link"
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontSize: "14px", fontWeight: 500, color: "#94a3b8", letterSpacing: "0.04em", textTransform: "capitalize" }}
            >
              {l}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            style={{
              background: "transparent", border: "1px solid #00d4ff", color: "#00d4ff",
              padding: "8px 20px", borderRadius: "8px", fontSize: "13px", fontWeight: 600,
              cursor: "pointer", fontFamily: "'Manrope', sans-serif",
              transition: "all 0.2s ease",
            }}
            onMouseOver={(e) => { e.target.style.background = "#00d4ff"; e.target.style.color = "#080c14"; }}
            onMouseOut={(e) => { e.target.style.background = "transparent"; e.target.style.color = "#00d4ff"; }}
          >
            Hire Me
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", fontSize: "22px", display: "none" }}
          className="show-mobile"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: "#0e1420", borderTop: "1px solid #1a2235", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Manrope', sans-serif", fontSize: "15px", color: "#94a3b8", textAlign: "left", textTransform: "capitalize" }}
            >
              {l}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 641px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
