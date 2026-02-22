import { useState, useEffect } from "react";
import { DATA } from "../data";

const ROLES = ["Full-Stack Developer", "React Specialist", "UI Engineer", "Node.js Developer"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="grid-bg"
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "80px 24px 40px" }}
    >
      {/* Glow blobs */}
      <div style={{ position: "absolute", top: "15%", right: "10%", width: "360px", height: "360px", background: "rgba(0,212,255,0.06)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "20%", left: "5%", width: "300px", height: "300px", background: "rgba(124,58,237,0.06)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>

        {/* Badge */}
        <div className="animate-fade-up" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: "99px", padding: "6px 16px", marginBottom: "32px" }}>
          <span style={{ width: "7px", height: "7px", background: "#4ade80", borderRadius: "50%", display: "inline-block", animation: "blink 2s ease-in-out infinite" }} />
          <span style={{ fontSize: "12px", color: "#00d4ff", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}>Available for work</span>
        </div>

        {/* Heading */}
        <div className="animate-fade-up-2">
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(44px, 7vw, 88px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.0, marginBottom: "16px", color: "white" }}>
            Hi, I'm<br />
            <span style={{ color: "white" }}>{DATA.name}</span>
          </h1>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(24px, 4vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: "24px", color: "#00d4ff", minHeight: "1.2em" }} className="cursor">
            {displayed}
          </h2>
        </div>

        {/* Tagline */}
        <p className="animate-fade-up-3" style={{ fontSize: "clamp(16px, 2vw, 18px)", color: "#94a3b8", lineHeight: 1.7, maxWidth: "520px", marginBottom: "40px" }}>
          {DATA.tagline} 5+ years turning complex problems into elegant digital experiences.
        </p>

        {/* Buttons */}
        <div className="animate-fade-up-4" style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginBottom: "72px" }}>
          <button
            onClick={() => scrollTo("projects")}
            className="glow-accent"
            style={{ background: "#00d4ff", color: "#080c14", fontWeight: 700, padding: "13px 32px", borderRadius: "10px", border: "none", cursor: "pointer", fontSize: "15px", fontFamily: "'Manrope', sans-serif", transition: "all 0.2s ease" }}
            onMouseOver={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.background = "#33ddff"; }}
            onMouseOut={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.background = "#00d4ff"; }}
          >
            View Projects
          </button>
          <button
            onClick={() => scrollTo("contact")}
            style={{ background: "transparent", color: "#e2e8f0", fontWeight: 600, padding: "13px 32px", borderRadius: "10px", border: "1px solid #1a2235", cursor: "pointer", fontSize: "15px", fontFamily: "'Manrope', sans-serif", transition: "all 0.2s ease" }}
            onMouseOver={(e) => { e.target.style.borderColor = "#00d4ff"; e.target.style.color = "#00d4ff"; }}
            onMouseOut={(e) => { e.target.style.borderColor = "#1a2235"; e.target.style.color = "#e2e8f0"; }}
          >
            Get In Touch
          </button>
        </div>

        {/* Stats */}
        <div className="animate-fade-up-5" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "16px", maxWidth: "560px" }}>
          {DATA.stats.map(({ value, label }) => (
            <div
              key={label}
              className="card-hover"
              style={{ background: "#0e1420", border: "1px solid #1a2235", borderRadius: "14px", padding: "20px 16px", textAlign: "center" }}
            >
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "30px", fontWeight: 700, color: "white", letterSpacing: "-0.03em" }}>{value}</div>
              <div style={{ fontSize: "11px", color: "#4a5568", marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
