import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold text-cyan-600 mb-6">
          Contact
        </h2>

        <p className="text-gray-600 mb-12">
          I’m open to internships, collaborations, and AI-driven projects.
          Feel free to reach out — let’s build something impactful together.
        </p>

        <div className="border rounded-xl p-8 shadow-sm">

          <div className="space-y-6 text-left">

            {/* Email */}
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-cyan-600 text-xl" />
              <a
                href="mailto:harshigoel1921@gmail.com"
                className="text-gray-600 hover:text-cyan-600"
              >
                harshigoel1921@gmail.com
              </a>
            </div>

            {/* GitHub */}
            <div className="flex items-center gap-4">
              <FaGithub className="text-gray-600 text-xl" />
              <a
                href="https://github.com/harshigoel1921"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 hover:text-cyan-600 relative group"
              >
              github.com/harshigoel1921
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-600 transition-all group-hover:w-full"></span>
              </a>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center gap-4">
              <FaLinkedin className="text-cyan-600 text-xl" />
              <a
                href="https://www.linkedin.com/in/harshi-goel-155504251"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 hover:text-cyan-600 relative group"
              >
                linkedin.com/in/harshi-goel-155504251
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-600 transition-all group-hover:w-full"></span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}