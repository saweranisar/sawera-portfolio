import { motion } from "framer-motion";

export default function Hero({ setActive }) {
  return (
    <div className="grid grid-cols-2 items-center gap-8 px-10 py-16 min-h-screen">

      {/* Left Side */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15 } },
        }}
      >
        {/* Badge */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 border border-red-700 px-4 py-1 text-red-600 text-xs uppercase font-bold mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          Available for Work
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.5 }}
          className="text-7xl font-black uppercase text-white mb-6 leading-none"
        >
          CODE &amp; DESIGN<br />
          IN MY{" "}
          <span className="text-red-600">BLOODLINE</span>
        </motion.h1>

        {/* Bio */}
        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.5 }}
          className="text-gray-400 text-base max-w-md mb-8 leading-relaxed"
        >
          Hi, I'm <span className="text-white font-semibold">Sawera Nisar</span> — a passionate
          Full Stack Developer & UI/UX Designer from Pakistan. I turn ideas
          into fast, beautiful, and functional web experiences. Currently
          pursuing BBIT and building real-world projects that make an impact.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.5 }}
          className="flex gap-4 mb-10"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActive("Projects")}
            className="bg-red-700 hover:bg-red-600 text-white px-6 py-3 text-xs uppercase font-bold transition-colors"
          >
            View My Work →
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActive("Contact")}
            className="border border-gray-700 hover:border-red-600 hover:text-red-600 text-white px-6 py-3 text-xs uppercase font-bold transition-all"
          >
            Let's Talk
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.5 }}
          className="flex gap-4"
        >
          {[
            ["2+", "Years Learning"],
            ["2+", "Projects Done"],
            ["10+", "Skills"],
            ["100%", "Dedication"],
          ].map(([num, label]) => (
            <motion.div
              key={label}
              whileHover={{ y: -5 }}
              className="bg-[#111] border-l-2 border-red-700 p-4 w-36"
            >
              <div className="text-3xl font-black text-red-600">{num}</div>
              <div className="text-xs text-gray-500 uppercase mt-1">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Right Side — Photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center"
      >
        <div className="w-80 h-[500px] border-2 border-red-700 relative overflow-hidden">
          <img
            src="/profile.jpg"
            alt="Sawera Nisar"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute bottom-4 right-4 bg-red-700 px-3 py-1 text-xs font-bold text-white">
            Full Stack Developer
          </div>
        </div>
      </motion.div>

    </div>
  );
}