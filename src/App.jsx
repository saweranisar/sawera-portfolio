import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const [active, setActive] = useState("Home");

  const renderSection = () => {
    switch (active) {
      case "Home": return <Hero setActive={setActive} />;
      case "About": return <About setActive={setActive} />;
      case "Experience": return <Experience />;
      case "Services": return <Services />;
      case "Projects": return <Projects />;
      case "Contact": return <Contact />;
      default: return <Hero setActive={setActive} />;
    }
  };

  return (
    <div style={{ backgroundColor: "#0a0a0a", minHeight: "100vh", color: "white" }}>
      <Navbar active={active} setActive={setActive} />
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}