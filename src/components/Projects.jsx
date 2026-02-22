import { useEffect, useRef } from "react";
import { DATA } from "../data";

function ProjectCard({ project, index }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            e.target.style.opacity = "1";
            e.target.style.transform = "translateY(0)";
          }, index * 100);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="card-hover"
      style={{
        background: "#0e1420", border: "1px solid #1a2235", borderRadius: "16px",
        overflow: "hidden", opacity: 0, transform: "translateY(24px)",
        transition: "opacity 0.6s ease, transform 0.6s ease, border-color 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      {/* Top accent bar */}
      <div style={{ height: "3px", background: `linear-gradient(90deg, ${project.accent}, transparent)` }} />
      
      <div style={{ padding: "26px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "19px", fontWeight: 600, color: "white", letterSpacing: "-0.02em" }}>{project.title}</h3>
          <span style={{ fontSize: "11px", color: "#4a5568", fontFamily: "monospace", marginTop: "3px" }}>{project.year}</span>
        </div>
        <p style={{ fontSize: "14px", color: "#94a3b8", lineHeight: 1.7, marginBottom: "20px" }}>{project.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{ fontSize: "11px", background: "#080c14", color: "#94a3b8", padding: "4px 10px", borderRadius: "6px", border: "1px solid #1a2235" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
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
    <section id="projects" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={ref} className="section-reveal">
          <p style={{ fontSize: "12px", color: "#00d4ff", textTransform: "uppercase", letterSpacing: "0.25em", fontWeight: 600, marginBottom: "12px" }}>My Work</p>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 700, color: "white", letterSpacing: "-0.03em", marginBottom: "60px" }}>
            Selected Projects
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {DATA.projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
