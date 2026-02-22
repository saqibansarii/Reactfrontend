import { useEffect, useRef, useState } from "react";
import { DATA } from "../data";

function SkillBar({ name, level, delay }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setTimeout(() => setWidth(level), delay); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div ref={ref}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#e2e8f0" }}>{name}</span>
        <span style={{ fontSize: "12px", color: "#00d4ff", fontFamily: "monospace" }}>{level}%</span>
      </div>
      <div style={{ height: "4px", background: "#1a2235", borderRadius: "99px", overflow: "hidden" }}>
        <div
          className="skill-bar-fill"
          style={{ height: "100%", borderRadius: "99px", background: "linear-gradient(90deg, #00d4ff, #7c3aed)", width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" style={{ padding: "100px 24px", background: "rgba(14,20,32,0.5)" }}>
      <div ref={ref} className="section-reveal" style={{ maxWidth: "1100px", margin: "0 auto" }}>

        <p style={{ fontSize: "12px", color: "#00d4ff", textTransform: "uppercase", letterSpacing: "0.25em", fontWeight: 600, marginBottom: "12px" }}>Expertise</p>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 700, color: "white", letterSpacing: "-0.03em", marginBottom: "60px" }}>
          My Skills
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px" }}>
          {/* Skill bars */}
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {DATA.skills.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 80} />
            ))}
          </div>

          {/* Tech stack tags */}
          <div>
            <p style={{ fontSize: "13px", color: "#4a5568", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "20px", fontWeight: 600 }}>Full Tech Stack</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {DATA.techStack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    background: "#0e1420", border: "1px solid #1a2235",
                    borderRadius: "8px", padding: "8px 14px",
                    fontSize: "13px", fontWeight: 500, color: "#94a3b8",
                    transition: "all 0.2s ease", cursor: "default",
                  }}
                  onMouseOver={(e) => { e.target.style.borderColor = "rgba(0,212,255,0.4)"; e.target.style.color = "#00d4ff"; }}
                  onMouseOut={(e) => { e.target.style.borderColor = "#1a2235"; e.target.style.color = "#94a3b8"; }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
