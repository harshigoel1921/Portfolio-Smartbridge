import { motion } from "framer-motion";
import { FaPython, FaJava, FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiMongodb, SiMysql } from "react-icons/si";
export default function Skills() {
  const programmingSkills = [
  { name: "Python", level: 85 },
  { name: "Java", level: 80 },
  { name: "C", level: 75 },
  { name: "Data Structures & Algorithms", level: 80 },
];

const frontendSkills = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "JavaScript", level: 85 },
  { name: "React.js", level: 80 },
  { name: "Tailwind CSS", level: 85 },
];

const backendSkills = [
  { name: "Node.js", level: 75 },
  { name: "Express.js", level: 70 },
  { name: "MongoDB", level: 70 },
  { name: "MySQL", level: 70 },
  { name: "DBMS", level: 75 },
];
  return (
   <section id="skills" className="py-24 bg-white">
  <div className="max-w-6xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center text-cyan-600 mb-16">
      Skills & Technologies
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      {/* Programming */}
      <div className="p-8 border rounded-xl shadow-sm hover:shadow-lg transition">
        <h3 className="text-xl font-semibold text-cyan-600 mb-6">
          Programming
        </h3>

        <div className="space-y-4">
          {programmingSkills.map((skill, index) => (
            <div key={index}>

              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">{skill.name}</span>
                <span className="text-gray-600">{skill.level}%</span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className="bg-cyan-600 h-2 rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

            </div>
          ))}
        </div>
      </div>


      {/* Frontend */}
      <div className="p-8 border rounded-xl shadow-sm hover:shadow-lg transition">
        <h3 className="text-xl font-semibold text-cyan-600 mb-6">
          Frontend
        </h3>

        <div className="space-y-4">
          {frontendSkills.map((skill, index) => (
            <div key={index}>

              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">{skill.name}</span>
                <span className="text-gray-600">{skill.level}%</span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className="bg-cyan-600 h-2 rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

            </div>
          ))}
        </div>
      </div>


      {/* Backend */}
      <div className="p-8 border rounded-xl shadow-sm hover:shadow-lg transition">
        <h3 className="text-xl font-semibold text-cyan-600 mb-6">
          Backend
        </h3>

        <div className="space-y-4">
          {backendSkills.map((skill, index) => (
            <div key={index}>

              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">{skill.name}</span>
                <span className="text-gray-600">{skill.level}%</span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className="bg-cyan-600 h-2 rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>

  </div>
</section>
  );
}