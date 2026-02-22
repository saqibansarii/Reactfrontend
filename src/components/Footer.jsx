import { DATA } from "../data";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #1a2235", padding: "32px 24px", background: "#080c14" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "18px", fontWeight: 700, color: "white", letterSpacing: "-0.03em" }}>
          JD<span style={{ color: "#00d4ff" }}>.</span>
        </span>
        <p style={{ fontSize: "13px", color: "#4a5568" }}>
          © {new Date().getFullYear()} {DATA.name}. Built with React & Vite.
        </p>
        <div style={{ display: "flex", gap: "20px" }}>
          {[
            { label: "GitHub",   href: DATA.github },
            { label: "LinkedIn", href: DATA.linkedin },
            { label: "Twitter",  href: DATA.twitter },
          ].map(({ label, href }) => (
            <a
              key={label} href={href} target="_blank" rel="noreferrer"
              style={{ fontSize: "13px", color: "#4a5568", textDecoration: "none", transition: "color 0.2s" }}
              onMouseOver={(e) => (e.target.style.color = "#00d4ff")}
              onMouseOut={(e) => (e.target.style.color = "#4a5568")}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
