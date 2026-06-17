const links = ["Home", "About", "Experience", "Services", "Projects", "Contact"];

export default function Navbar({ active, setActive }) {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-10 py-4 bg-[#0a0a0a]/95 backdrop-blur border-b border-[#222]">
      
      {/* Logo */}
      <span className="font-barlow text-xl font-black tracking-widest uppercase">
        CODE<span className="text-[#c0392b]">BY</span>SAWERA
      </span>

      {/* Nav Links */}
      <div className="flex items-center gap-8">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => setActive(link)}
            className={`text-xs tracking-widest uppercase font-semibold transition-colors ${
              active === link
                ? "text-white"
                : "text-gray-500 hover:text-white"
            }`}
          >
            {link}
          </button>
        ))}

        {/* Hire Me Button */}
        <button
          onClick={() => setActive("Contact")}
          className="bg-[#c0392b] hover:bg-[#e74c3c] text-white px-4 py-2 text-xs tracking-widest uppercase font-bold transition-colors"
        >
          Hire Me
        </button>
      </div>
    </nav>
  );
}