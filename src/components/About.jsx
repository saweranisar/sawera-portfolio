const skills = [
  "React.js", "Node.js", "JavaScript",
  "HTML/CSS", "Tailwind CSS", "MySQL",
  "Figma", "C++", "DSA" , "Wordpress"
];

export default function About({ setActive }) {
  return (
    <div className="grid grid-cols-2 gap-12 px-10 py-16 min-h-screen items-center">
      
      {/* Left — Photo */}
      <div className="flex flex-col items-center gap-6">
        <div className="w-72 h-80 border-2 border-red-700 overflow-hidden relative">
          <img
            src="/sawera nisar.jpg"
            alt="Sawera Nisar"
           className="w-full h-full object-cover"
style={{ objectPosition: "80% top" }}
          />
         
        </div>

        {/* Small tags */}
        <div className="flex flex-wrap gap-2 justify-center">
          {["React", "Figma", "Node.js", "MySQL"].map((s) => (
            <span key={s} className="border border-gray-700 px-3 py-1 text-xs uppercase text-gray-400">
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Right — Info */}
      <div>
        {/* Label */}
        <p className="text-red-600 text-xs uppercase tracking-widest font-bold mb-3 flex items-center gap-2">
          <span className="w-8 h-px bg-red-600 inline-block" />
          About Me
        </p>

        {/* Name */}
        <h2 className="text-5xl font-black uppercase text-white mb-2">
          HI, I'M{" "}
          <span className="text-red-600">SAWERA NISAR</span>
        </h2>

        {/* Location */}
        <p className="text-gray-500 text-sm tracking-widest mb-6">
          📍 Lahore,Pakistan &nbsp;·&nbsp; Full Stack Developer &nbsp;·&nbsp; UI/UX Designer
        </p>

        {/* Bio */}
        <p className="text-gray-400 text-sm leading-loose mb-4">
          I'm a passionate Full Stack Developer and UI/UX Designer currently
          pursuing my BBIT degree. I build high-quality web applications and
          design stunning interfaces — from concept to deployment, every line
          of code is written with purpose.
        </p>
        <p className="text-gray-400 text-sm leading-loose mb-6">
          My goal is simple — deliver clean code, beautiful design, and
          real results. When I'm not coding, I'm designing wireframes in
          Figma or sharpening my problem-solving skills with DSA in C++.
        </p>

        {/* Checklist */}
        <ul className="space-y-3 mb-6">
          {[
            "Full Stack Web Development",
            "UI/UX Design with Figma",
            "Database Design with MySQL",
            "DSA Problem Solving with C++",
          ].map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-gray-300">
              <span className="w-2 h-2 rounded-full bg-red-600 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>

        {/* Skills */}
        <div className="mb-8">
          <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold mb-3">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span
                key={s}
                className="border border-gray-700 hover:border-red-600 hover:text-red-600 px-3 py-1 text-xs uppercase text-gray-400 transition-colors cursor-default"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Button */}
        <button
          onClick={() => setActive("Contact")}
          className="bg-red-700 hover:bg-red-600 text-white px-6 py-3 text-xs uppercase font-bold transition-colors"
        >
          Work With Me →
        </button>
      </div>

    </div>
  );
}
