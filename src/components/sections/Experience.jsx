import { motion } from "framer-motion";
export default function Experience() {
  return (
    <motion.section
      id="experience"
      className="py-28 px-6 bg-white"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <h2 className="text-4xl font-bold text-cyan-600 mb-16 text-center">
          Experience
        </h2>
        

        {/* Timeline Container */}
        <div className="relative border-l border-slate-800 pl-10">

          {/* TCS Internship */}
          <div className="mb-16 relative">

            {/* Timeline Dot */}
            <div className="absolute -left-[11px] top-2 w-5 h-5 bg-cyan-600 rounded-full"></div>

            {/* Card */}
            <div className="bg-white p-8 rounded-xl border border-slate-800 shadow-xl hover:shadow-cyan-500/10 transition duration-300">

              <h3 className="text-2xl font-semibold text-white">
                AI Intern
              </h3>
<h3 className="text-lg font-semibold text-grey-600 mb-4">
  Tata Consultancy Services (TCS)
  <span className="text-gray-500 font-normal ml-2">
    | May 2025 – July 2025
  </span>
</h3>
<div className="flex flex-wrap gap-2 mt-6">

  <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded">
    CrewAI
  </span>

  <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded">
    Multi-Agent Systems
  </span>

  <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded">
    AI Automation
  </span>

  <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded">
    Python
  </span>

</div>
              <ul className="mt-6 space-y-4 text-gray-600 leading-relaxed list-disc list-inside">
                <li>
                  Developed an AI-based automated help center framework using CrewAI for intelligent email classification and response generation.
                </li>
                <li>
                  Implemented multi-agent coordination architecture to simulate real-world support workflows.
                </li>
                <li>
                  Optimized agent interaction processes to improve complaint handling efficiency and response accuracy.
                </li>
                <li>
                  Conducted research on agentic AI systems and autonomous decision-making models.
                </li>
              </ul>

            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
}