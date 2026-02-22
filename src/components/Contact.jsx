import { useState, useEffect, useRef } from "react";
import { DATA } from "../data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const inputStyle = {
    width: "100%", background: "#0e1420", border: "1px solid #1a2235",
    borderRadius: "10px", padding: "13px 16px", color: "white",
    fontSize: "14px", outline: "none", fontFamily: "'Manrope', sans-serif",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" style={{ padding: "100px 24px", background: "rgba(14,20,32,0.5)" }}>
      <div ref={ref} className="section-reveal" style={{ maxWidth: "600px", margin: "0 auto" }}>

        <p style={{ fontSize: "12px", color: "#00d4ff", textTransform: "uppercase", letterSpacing: "0.25em", fontWeight: 600, marginBottom: "12px", textAlign: "center" }}>Get In Touch</p>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 700, color: "white", letterSpacing: "-0.03em", marginBottom: "12px", textAlign: "center" }}>
          Let's Work Together
        </h2>
        <p style={{ fontSize: "16px", color: "#94a3b8", textAlign: "center", marginBottom: "48px", lineHeight: 1.7 }}>
          Have a project in mind or want to chat? Drop me a message — I usually reply within 24 hours.
        </p>

        {/* Social links */}
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginBottom: "48px" }}>
          {[
            { label: "GitHub",   href: DATA.github   },
            { label: "LinkedIn", href: DATA.linkedin  },
            { label: "Twitter",  href: DATA.twitter   },
            { label: "Email",    href: `mailto:${DATA.email}` },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#0e1420", border: "1px solid #1a2235", color: "#94a3b8",
                padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: 500,
                textDecoration: "none", transition: "all 0.2s",
              }}
              onMouseOver={(e) => { e.target.style.borderColor = "rgba(0,212,255,0.4)"; e.target.style.color = "#00d4ff"; }}
              onMouseOut={(e) => { e.target.style.borderColor = "#1a2235"; e.target.style.color = "#94a3b8"; }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "36px" }}>
          <div style={{ flex: 1, height: "1px", background: "#1a2235" }} />
          <span style={{ fontSize: "12px", color: "#4a5568", textTransform: "uppercase", letterSpacing: "0.1em" }}>Or send a message</span>
          <div style={{ flex: 1, height: "1px", background: "#1a2235" }} />
        </div>

        {/* Form */}
        {sent ? (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div style={{ fontSize: "52px", marginBottom: "16px" }}>✅</div>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "22px", fontWeight: 600, color: "white", marginBottom: "10px" }}>Message Sent!</h3>
            <p style={{ color: "#94a3b8" }}>Thanks for reaching out. I'll get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#4a5568", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "8px", fontWeight: 600 }}>Name</label>
                <input
                  type="text" required placeholder="John Smith"
                  value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,255,0.5)")}
                  onBlur={(e) => (e.target.style.borderColor = "#1a2235")}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#4a5568", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "8px", fontWeight: 600 }}>Email</label>
                <input
                  type="email" required placeholder="john@example.com"
                  value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,255,0.5)")}
                  onBlur={(e) => (e.target.style.borderColor = "#1a2235")}
                />
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "11px", color: "#4a5568", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "8px", fontWeight: 600 }}>Message</label>
              <textarea
                required rows={5} placeholder="Tell me about your project..."
                value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                style={{ ...inputStyle, resize: "vertical", minHeight: "130px" }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,255,0.5)")}
                onBlur={(e) => (e.target.style.borderColor = "#1a2235")}
              />
            </div>
            <button
              type="submit"
              className="glow-accent"
              style={{ background: "#00d4ff", color: "#080c14", fontWeight: 700, padding: "14px", borderRadius: "10px", border: "none", cursor: "pointer", fontSize: "15px", fontFamily: "'Manrope', sans-serif", transition: "all 0.2s ease" }}
              onMouseOver={(e) => { e.target.style.background = "#33ddff"; e.target.style.transform = "translateY(-1px)"; }}
              onMouseOut={(e) => { e.target.style.background = "#00d4ff"; e.target.style.transform = "translateY(0)"; }}
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
