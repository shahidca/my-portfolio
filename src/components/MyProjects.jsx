import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "University Website",
    description: "A fully responsive university website with React, Tailwind CSS, and Firebase.",
    tech: ["React", "Tailwind CSS", "Firebase", "Node.js"],
    live: "https://university-example.com",
    github: "https://github.com/shahidca/university-website"
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio website showcasing projects and skills.",
    tech: ["React", "Next.js", "Tailwind CSS"],
    live: "https://myportfolio.com",
    github: "https://github.com/shahidca/portfolio"
  },
  {
    title: "E-commerce App",
    description: "A full-stack e-commerce application with MongoDB, Node.js, and React.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    live: "https://ecommerce-example.com",
    github: "https://github.com/shahidca/ecommerce-app"
  },
];

export default function MyProjects() {
  return (
    <section className=" bg-white px-6 md:px-20 py-16">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-[#06B6D4] mb-12 text-center"
        style={{ fontFamily: "'Poppins', sans-serif" }}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-gray-50 rounded-2xl shadow-2xl p-6 cursor-pointer relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
          >
            {/* Project Title */}
            <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              {project.title}
            </h3>

            {/* Project Description */}
            <p className="text-gray-600 mb-4">{project.description}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="text-sm bg-[#06B6D4]/20 text-[#06B6D4] font-medium px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-[#06B6D4] hover:bg-[#0288a6] text-white rounded-lg shadow-md transition-all transform hover:scale-105"
              >
                Live <FaExternalLinkAlt />
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border-2 border-[#06B6D4] hover:bg-[#06B6D4] hover:text-white text-[#06B6D4] rounded-lg shadow-md transition-all transform hover:scale-105"
              >
                Code <FaGithub />
              </a>
            </div>

            {/* Subtle floating gradient effect */}
            <motion.div
              className="absolute -top-10 -right-10 w-24 h-24 bg-[#06B6D4]/20 rounded-full blur-3xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, repeatType: "mirror" }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
