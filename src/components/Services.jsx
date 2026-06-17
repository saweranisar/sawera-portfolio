import { motion } from "framer-motion";

const services = [
  {
    icon: "💻",
    name: "Web Development",
    desc: "Full-stack web apps built with React.js, Node.js, and MySQL. Fast, scalable, and production-ready from day one.",
  },
  {
    icon: "🎨",
    name: "UI / UX Design",
    desc: "User-centred interfaces designed in Figma — wireframes, prototypes, and polished high-fidelity designs that convert.",
  },
  {
    icon: "🗄️",
    name: "Database Design",
    desc: "Structured, normalized MySQL databases with clean schemas and optimized queries for your applications.",
  },
  {
    icon: "⚡",
    name: "Frontend Development",
    desc: "Pixel-perfect, responsive UIs using React and Tailwind CSS — every component crafted with attention to detail.",
  },
];

export default function Services() {
  return (
    <div style={{ padding: "60px 40px", minHeight: "100vh" }}>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ color: "#c0392b", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "bold", marginBottom: "12px" }}
      >
        — What I Offer
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        style={{ fontSize: "52px", fontWeight: "900", textTransform: "uppercase", color: "white", marginBottom: "50px", lineHeight: "1" }}
      >
        MY <span style={{ color: "#c0392b" }}>SERVICES</span>
      </motion.h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", maxWidth: "800px" }}>
        {services.map(({ icon, name, desc }, index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ y: -8, borderColor: "#c0392b" }}
            style={{ background: "#111", border: "1px solid #222", padding: "28px" }}
          >
            <motion.div
              whileHover={{ scale: 1.2, rotate: 5 }}
              transition={{ duration: 0.3 }}
              style={{ fontSize: "32px", marginBottom: "16px", display: "inline-block" }}
            >
              {icon}
            </motion.div>
            <h3 style={{ fontSize: "18px", fontWeight: "800", textTransform: "uppercase", color: "white", marginBottom: "10px", letterSpacing: "1px" }}>
              {name}
            </h3>
            <p style={{ fontSize: "13px", color: "#777", lineHeight: "1.7" }}>
              {desc}
            </p>
          </motion.div>
        ))}
      </div>

    </div>
  );
}