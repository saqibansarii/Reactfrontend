import { useEffect, useRef } from "react";
import { DATA } from "../data";

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const traits = [
    { icon: "⚡", title: "Performance First",  desc: "Lighthouse 95+ on every project" },
    { icon: "🎨", title: "Design Aware",        desc: "Bridging engineering & UX perfectly" },
    { icon: "🔒", title: "Security Minded",     desc: "Best practices from the ground up" },
    { icon: "📦", title: "Scalable by Default", desc: "Architecture that grows with you" },
  ];

  return (
    <section id="about" style={{ padding: "100px 24px" }}>
      <div ref={ref} className="section-reveal" style={{ maxWidth: "1100px", margin: "0 auto" }}>
        
        <p style={{ fontSize: "12px", color: "#00d4ff", textTransform: "uppercase", letterSpacing: "0.25em", fontWeight: 600, marginBottom: "12px" }}>About Me</p>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 700, color: "white", letterSpacing: "-0.03em", marginBottom: "60px" }}>
          Who I Am
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "60px", alignItems: "start" }}>
          
          {/* Text */}
          <div>
            <p style={{ fontSize: "16px", color: "#94a3b8", lineHeight: 1.8, marginBottom: "18px" }}>{DATA.bio1}</p>
            <p style={{ fontSize: "16px", color: "#94a3b8", lineHeight: 1.8, marginBottom: "32px" }}>{DATA.bio2}</p>
            <a
              href="#"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#00d4ff", fontSize: "14px", fontWeight: 600, textDecoration: "none", transition: "gap 0.2s" }}
              onMouseOver={(e) => { e.currentTarget.style.gap = "14px"; }}
              onMouseOut={(e) => { e.currentTarget.style.gap = "8px"; }}
            >
              Download Resume
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          </div>

          {/* Trait cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {traits.map((t) => (
              <div
                key={t.title}
                className="card-hover"
                style={{ background: "#0e1420", border: "1px solid #1a2235", borderRadius: "14px", padding: "22px 18px" }}
              >
                <div style={{ fontSize: "22px", marginBottom: "12px" }}>{t.icon}</div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "white", marginBottom: "6px" }}>{t.title}</div>
                <div style={{ fontSize: "12px", color: "#4a5568", lineHeight: 1.5 }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
