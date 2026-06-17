import { motion } from "framer-motion";

const projects = [
  {
    emoji: "🗓️",
    tag: "Full Stack App",
    name: "Timetable Management System",
    desc: "A complete department timetable system that lets admins schedule classes, manage rooms, and handle faculty assignments — all in one place.",
    stack: ["React.js", "Node.js", "MySQL", "Tailwind CSS"],
  },
  {
    emoji: "🏅",
    tag: "Full Stack App",
    name: "Sports Inventory Management",
    desc: "An inventory system for the sports department to track equipment, manage stock levels, and handle requests from students and staff.",
    stack: ["React.js", "Node.js", "MySQL", "Figma"],
  },
  {
    emoji: "🌐",
    tag: "Portfolio Website",
    name: "Personal Portfolio",
    desc: "My personal portfolio website built with React.js and Tailwind CSS — showcasing my skills, projects, and services with a dark modern design.",
    stack: ["React.js", "Tailwind CSS", "Vite"],
  },
];

export default function Projects() {
  return (
    <div style={{ padding: "60px 40px", minHeight: "100vh" }}>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ color: "#c0392b", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "bold", marginBottom: "12px" }}
      >
        — My Work
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        style={{ fontSize: "52px", fontWeight: "900", textTransform: "uppercase", color: "white", marginBottom: "50px", lineHeight: "1" }}
      >
        RECENT <span style={{ color: "#c0392b" }}>PROJECTS</span>
      </motion.h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", maxWidth: "900px" }}>
        {projects.map(({ emoji, tag, name, desc, stack }, index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ y: -8, borderColor: "#c0392b" }}
            style={{ background: "#111", border: "1px solid #222", overflow: "hidden" }}
          >
            {/* Thumbnail */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              style={{ height: "140px", background: "#161616", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px", borderBottom: "1px solid #222", position: "relative" }}
            >
              {emoji}
            </motion.div>

            {/* Body */}
            <div style={{ padding: "20px" }}>
              <p style={{ color: "#c0392b", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "bold", marginBottom: "6px" }}>
                {tag}
              </p>
              <h3 style={{ fontSize: "18px", fontWeight: "800", textTransform: "uppercase", color: "white", marginBottom: "10px" }}>
                {name}
              </h3>
              <p style={{ fontSize: "12px", color: "#777", lineHeight: "1.7", marginBottom: "14px" }}>
                {desc}
              </p>

              {/* Stack */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {stack.map((s) => (
                  <span key={s} style={{ border: "1px solid #333", color: "#666", padding: "3px 8px", fontSize: "10px" }}>
                    {s}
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