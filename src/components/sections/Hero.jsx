import { motion } from "framer-motion";
import profile from "../../assets/profile.jpg";
import { TypeAnimation } from "react-type-animation";
export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 pt-20 py-24"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE TEXT */}
        <div>
          <motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-5xl md:text-6xl font-bold tracking-tight text-Blue"
  style={{ fontFamily: "Space Grotesk, sans-serif" }}
>
  Harshi Goel
</motion.h1>
<TypeAnimation
  sequence={[
    "Artificial Intelligence Engineer",
    2000,
    "Full Stack Developer",
    2000,
    "AI Enthusiast",
    2000,
  ]}
  wrapper="span"
  speed={50}
  repeat={Infinity}
  className="block text-xl md:text-2xl text-gray-700 mt-4"
/>

          <motion.p
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.8 }}
  className="text-lg md:text-xl text-gray-700 mt-6 max-w-xl leading-relaxed"
>
Building intelligent, scalable and future-ready digital solutions powered by AI and modern full-stack technologies.  Always exploring new technologies to build innovative solutions that are efficient, scalable, and impactful.
</motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 flex gap-6"
          >
            <a
              href="#projects"
              className="px-8 py-3 bg-cyan-400 text-black font-semibold rounded-lg hover:shadow-[0_0_25px_rgba(0,255,255,0.6)] transition duration-300"
            >
              View Projects
            </a>

          </motion.div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative flex justify-center items-center">
            <div className="absolute w-80 h-80 bg-blue-400 rounded-full blur-3xl opacity-30"></div>
            <img
              src={profile}
              alt="Harshi Goel"
              className="relative w-72 h-72 object-cover rounded-full shadow-xl border-4 border-white"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}