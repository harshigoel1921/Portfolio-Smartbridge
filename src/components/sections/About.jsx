import { motion } from "framer-motion";
export default function About() {
  return (
    <motion.section
        id="about"
        className="py-28 px-6 bg-white"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <h2 className="text-4xl font-bold text-cyan-600 mb-6">
            About Me
          </h2>
          

          <p className="text-gray-600 leading-relaxed mb-6">
            I am a B.Tech Artificial Intelligence student with strong
            foundations in Data Structures, Algorithms, and Full Stack
            Development. I have hands-on experience in building AI-driven
            systems and scalable web applications.
          </p>

          <p className="text-gray-600 leading-relaxed">
            During my internship at Tata Consultancy Services (TCS),
            I worked on AI-based automated help center systems using
            multi-agent architectures. I am passionate about building
            intelligent, efficient, and impactful solutions.
          </p>
        </div>

        {/* Right Side Card */}
        <div className="bg-white p-8 rounded-xl border border-slate-800 shadow-xl hover:shadow-cyan-500/10 transition duration-300">
          <h3 className="text-xl font-semibold text-cyan-600 mb-4">
            Quick Info
          </h3>

          <ul className="space-y-3 text-gray-600">
            <li>🎓 B.Tech in Artificial Intelligence</li>
            <li>🏢 AI Intern at TCS</li>
            <li>💻 Full Stack Developer</li>
            <li>📍 Uttar Pradesh, India</li>
          </ul>
        </div>

      </div>
    </motion.section>
  );
}