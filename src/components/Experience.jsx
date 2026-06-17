import { motion } from "framer-motion";

const experience = [
  {
    period: "Oct 2025 — Nov 2025",
    role: "UI/UX Designer",
    company: "Elevvo Pathways",
    location: "Remote",
    desc: "Designed user interfaces and improved user experience for digital products. Created wireframes, prototypes, and high-fidelity designs using Figma.",
    tags: ["Figma", "UI Design", "UX Research", "Prototyping"],
  },
  {
    period: "Jun 2025 — Aug 2025",
    role: "UI/UX Designer & Basic Web Developer",
    company: "Stech.ai",
    location: "Islamabad, Pakistan",
    desc: "Worked as a UI/UX Designer and contributed to basic web development tasks. Designed clean interfaces and collaborated with the development team to bring designs to life.",
    tags: ["Figma", "UI Design", "HTML", "CSS", "Web Development"],
  },
];

export default function Experience() {
  return (
    <div style={{ padding: "60px 40px", minHeight: "100vh" }}>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ color: "#c0392b", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "bold", marginBottom: "12px" }}
      >
        My Journey
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        style={{ fontSize: "52px", fontWeight: "900", textTransform: "uppercase", color: "white", marginBottom: "50px", lineHeight: "1" }}
      >
        WORK <span style={{ color: "#c0392b" }}>EXPERIENCE</span>
      </motion.h2>

      <div style={{ maxWidth: "800px" }}>
        {experience.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ x: 6 }}
            style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "40px", marginBottom: "40px", paddingBottom: "40px", borderBottom: "1px solid #1a1a1a" }}
          >
            <div>
              <p style={{ fontSize: "12px", color: "#c0392b", fontWeight: "700", marginBottom: "6px" }}>{exp.period}</p>
              <p style={{ fontSize: "11px", color: "#555", textTransform: "uppercase", letterSpacing: "1px" }}>{exp.location}</p>
            </div>

            <div>
              <h3 style={{ fontSize: "20px", fontWeight: "800", textTransform: "uppercase", color: "white", marginBottom: "4px" }}>
                {exp.role}
              </h3>
              <p style={{ fontSize: "14px", color: "#c0392b", fontWeight: "600", marginBottom: "12px" }}>
                {exp.company}
              </p>
              <p style={{ fontSize: "13px", color: "#888", lineHeight: "1.8", marginBottom: "16px" }}>
                {exp.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {exp.tags.map((tag) => (
                  <span key={tag} style={{ border: "1px solid #333", color: "#666", padding: "4px 12px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}