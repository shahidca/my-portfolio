import { motion } from "framer-motion";
import { SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiMongodb, SiFirebase } from "react-icons/si";

const techStack = [
  { name: "JavaScript", icon: <SiJavascript size={50} color="#F7DF1E" /> },
  { name: "TypeScript", icon: <SiTypescript size={50} color="#3178C6" /> },
  { name: "React", icon: <SiReact size={50} color="#61DAFB" /> },
  { name: "Next.js", icon: <SiNextdotjs size={50} color="#000000" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={50} color="#06B6D4" /> },
  { name: "Node.js", icon: <SiNodedotjs size={50} color="#339933" /> },
  { name: "MongoDB", icon: <SiMongodb size={50} color="#47A248" /> },
  { name: "Firebase", icon: <SiFirebase size={50} color="#FFCA28" /> },
];

export default function TechStack() {
  return (
    <section className="pt-6 md:pt-16 flex flex-col justify-center items-center px-6 md:px-20 ">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-[#06B6D4] mb-10"
        style={{ fontFamily: "'Poppins', sans-serif" }}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        My Tech Stack
      </motion.h2>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-4 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {techStack.map((tech, index) => (
          <motion.div
            key={tech.name}
            className="flex flex-col items-center justify-center bg-gray-50 p-6 rounded-xl shadow-2xl cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.1, rotateY: 15, rotateX: 10 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {tech.icon}
            <span className="mt-2 text-gray-800 font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
              {tech.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
