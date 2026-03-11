import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink, FiFileText } from "react-icons/fi";

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const projects = [
    {
        id: "burnout",
      title: "EARLY-BURNOUT-RISK-DETECTION",
      short:
        "Hybrid ML + Transformer-based predictive intelligence platform.",
      description:
        "Early Burnout Risk Detection is a predictive analytics system developed to identify potential burnout patterns using a hybrid modeling approach. The system combines structured workforce indicators such as job satisfaction, work-life balance, workload factors, and tenure with contextual text embeddings generated from employee reflections using a pre-trained BERT model. By integrating quantitative organizational metrics with qualitative semantic signals, the framework enables more context-aware burnout risk assessment./n Overall, the system demonstrates how hybrid machine learning and transformer-based language models can be integrated into an accessible analytics platform to support data-driven workforce risk evaluation.",
      tech: [
        "Python",
        "Streamlit",
        "Scikit-Learn",
        "PyTorch",
        "HuggingFace",
        "BERT",
      ],
      image: "",
      github: "https://github.com/harshigoel1921/EARLY-BURNOUT-RISK-DETECTION.git",
      demo: "#",
      docs: "https://drive.google.com/file/d/1MxKseODE7PAFgrsHW9nr52o4z2MbKxWC/view?usp=drive_link",
      drive: "https://drive.google.com/drive/folders/1U37ZtzbSmL3hei_I5cMo2vR1XUn2RmX9?usp=drive_link",
    },
/*    {
        id: "journey",
      title: "Journey Jotter",
      short: "AI-assisted smart travel planning platform.",
      description:
        "Full-stack travel planner generating personalized itineraries with expense tracking and AI chatbot integration using MongoDB & Firebase.",
      tech: ["React", "Node.js", "MongoDB", "Firebase"],
      image: "/projects/journey.png",
      github: "#",
      demo: "#",
      docs: "#",
      drive: "",
    },*/
  ];

  return (
    <section id="projects" className="py-32 px-6 bg-white relative overflow-hidden">
      
      {/* Parallax Background Glow */}
      <motion.div
        style={{ y: yParallax }}
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Title */}
        <div className="text-center mb-24">
          <h2 className="text-5xl font-bold text-cyan-600">
            AI & Engineering Projects
          </h2>
          <p className="text-gray-600 mt-4">
            Intelligent systems built with ML, NLP & scalable architectures.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-16">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-2xl p-[2px] bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 animate-gradient-x"
            >
              {/* Card */}
              <div className="bg-white rounded-2xl overflow-hidden">

                {/* Screenshot */}
                <div className="h-60 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-blue mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-6">
                    {project.short}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs bg-slate-300 rounded-full text-black"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 flex-wrap">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-5 py-2 bg-cyan-400 text-black font-semibold rounded-lg hover:scale-105 transition"
                    >
                      View Details
                    </button>

                  </div>
                </div>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
      {/* ===== PROJECT MODAL ===== */}
{selectedProject && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 px-6"
  >
    <motion.div
      initial={{ scale: 0.8, y: 60 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="bg-white border border-slate-800 rounded-2xl max-w-4xl w-full p-10 relative overflow-y-auto max-h-[90vh]"
    >
      {/* Close Button */}
      <button
        onClick={() => setSelectedProject(null)}
        className="absolute top-4 right-4 text-gray-600 hover:text-cyan-600 text-xl"
      >
        ✕
      </button>

      {/* Project Image */}
      <img
        src={selectedProject.image}
        alt={selectedProject.title}
        className="w-full h-64 object-cover rounded-xl mb-10"
      />

      {/* Title */}
      <h3 className="text-3xl font-bold text-cyan-600 mb-6">
        {selectedProject.title}
      </h3>

      {/* Full Description */}
      <p className="text-gray-600 leading-relaxed mb-10">
        {selectedProject.description}
      </p>

      {/* Tech Stack */}
      <div className="mb-10">
        <h4 className="text-xl font-semibold text-blue mb-4">
          Tech Stack
        </h4>
        <div className="flex flex-wrap gap-3">
          {selectedProject.tech.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 text-sm bg-slate-300 rounded-full text-black"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-6">
        <a
          href={selectedProject.github}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-cyan-600 rounded-lg hover:bg-cyan-500 hover:text-black transition"
        >
          GitHub Repository
        </a>

        <a
          href={selectedProject.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-cyan-600 rounded-lg hover:bg-cyan-500 hover:text-black transition"
        >
          Demo Video
        </a>

        <a
          href={selectedProject.docs}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-cyan-600 rounded-lg hover:bg-cyan-500 hover:text-black transition"
        >
          Documentation
        </a>
        <a
          href={selectedProject.drive}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-cyan-600 rounded-lg hover:bg-cyan-500 hover:text-black transition"
        >
          Drive Link
        </a>
      </div>
    </motion.div>
  </motion.div>
)}
    </section>
  );
}