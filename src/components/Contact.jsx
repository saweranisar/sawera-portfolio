import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div style={{ padding: "60px 40px" }}>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ color: "#c0392b", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "bold", marginBottom: "12px" }}
      >
        Get In Touch
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        style={{ fontSize: "52px", fontWeight: "900", textTransform: "uppercase", color: "white", marginBottom: "50px" }}
      >
        LETS <span style={{ color: "#c0392b" }}>TALK</span>
      </motion.h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", maxWidth: "900px" }}>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p style={{ color: "#aaa", fontSize: "14px", lineHeight: "1.8", marginBottom: "36px" }}>
            Have a project in mind? I am always open to conversations that turn ideas into real products.
          </p>

          <motion.div whileHover={{ x: 6 }} style={{ display: "flex", gap: "16px", paddingBottom: "20px", marginBottom: "20px", borderBottom: "1px solid #222" }}>
            <div style={{ width: "42px", height: "42px", background: "#111", border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: "0" }}>
              📧
            </div>
            <div>
              <p style={{ fontSize: "10px", textTransform: "uppercase", color: "#555", marginBottom: "4px" }}>Email</p>
              <p style={{ fontSize: "14px", color: "#ddd" }}>nisarsawera213@gmail.com</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ x: 6 }} style={{ display: "flex", gap: "16px", paddingBottom: "20px", marginBottom: "20px", borderBottom: "1px solid #222" }}>
            <div style={{ width: "42px", height: "42px", background: "#111", border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: "0" }}>
              📍
            </div>
            <div>
              <p style={{ fontSize: "10px", textTransform: "uppercase", color: "#555", marginBottom: "4px" }}>Location</p>
              <p style={{ fontSize: "14px", color: "#ddd" }}>Lahore, Pakistan</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ x: 6 }} style={{ display: "flex", gap: "16px", paddingBottom: "20px", marginBottom: "20px", borderBottom: "1px solid #222" }}>
            <div style={{ width: "42px", height: "42px", background: "#111", border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: "0" }}>
              🎓
            </div>
            <div>
              <p style={{ fontSize: "10px", textTransform: "uppercase", color: "#555", marginBottom: "4px" }}>Degree</p>
              <p style={{ fontSize: "14px", color: "#ddd" }}>BBIT Student</p>
            </div>
          </motion.div>

          <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
            <motion.a
              whileHover={{ scale: 1.1, borderColor: "#c0392b" }}
              href="https://www.linkedin.com/in/sawera-nisar-3178883a5/"
              target="_blank"
              rel="noreferrer"
              style={{ width: "42px", height: "42px", background: "#111", border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: "13px", textDecoration: "none" }}
            >
              Li
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, borderColor: "#c0392b" }}
              href="mailto:nisarsawera213@gmail.com"
              style={{ width: "42px", height: "42px", background: "#111", border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "13px", textDecoration: "none" }}
            >
              📧
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={{ fontSize: "10px", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>Your Name</label>
              <input type="text" placeholder="Your full name" style={{ width: "100%", background: "#111", border: "1px solid #333", color: "white", padding: "10px 14px", fontSize: "13px", outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: "10px", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>Email</label>
              <input type="email" placeholder="you@example.com" style={{ width: "100%", background: "#111", border: "1px solid #333", color: "white", padding: "10px 14px", fontSize: "13px", outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: "10px", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>Service Needed</label>
            <select style={{ width: "100%", background: "#111", border: "1px solid #333", color: "#aaa", padding: "10px 14px", fontSize: "13px", outline: "none", fontFamily: "inherit" }}>
              <option>Select a service</option>
              <option>Web Development</option>
              <option>UI / UX Design</option>
              <option>Database Design</option>
              <option>Frontend Development</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: "10px", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>Message</label>
            <textarea placeholder="Tell me about your project..." rows={5} style={{ width: "100%", background: "#111", border: "1px solid #333", color: "white", padding: "10px 14px", fontSize: "13px", outline: "none", fontFamily: "inherit", resize: "vertical" }} />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.location.href = "mailto:nisarsawera213@gmail.com"}
            style={{ background: "#c0392b", color: "white", border: "none", padding: "14px", fontSize: "12px", textTransform: "uppercase", fontWeight: "bold", letterSpacing: "2px", cursor: "pointer", width: "100%" }}
          >
            Send Message
          </motion.button>

        </motion.div>
      </div>
    </div>
  );
}