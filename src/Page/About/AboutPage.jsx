import { motion } from "framer-motion";
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import myPhoto from "../../assets/myPhoto/profile LinkedIn .jpg";

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-white px-6 md:px-20 py-16">
      {/* Page Title */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-[#06B6D4] mb-12 text-center"
        style={{ fontFamily: "'Poppins', sans-serif" }}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* Left: Photo */}
        <motion.div
          className="flex-1 flex justify-center md:justify-start perspective-1000"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, type: "spring", stiffness: 80 }}
        >
          <div className="relative">
            <div className="absolute w-48 sm:w-56 md:w-72 h-48 sm:h-56 md:h-72 rounded-full bg-gradient-to-r from-[#06B6D4]/40 to-[#0EA5E9]/40 blur-3xl animate-pulse"></div>
            <motion.img
              src={myPhoto}
              alt="Md. Shahid Hossain"
              className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full object-cover shadow-2xl"
              animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ rotateY: 15, rotateX: 10, scale: 1.05 }}
            />
          </div>
        </motion.div>

        {/* Right: Information */}
        <motion.div
          className="flex-1 flex flex-col gap-6"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Name */}
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Md. Shahid Hossain
          </h3>

          {/* Short Description */}
          <p className="text-gray-700 leading-relaxed text-base md:text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>
            I am a full-stack web developer specializing in building modern, responsive, and high-performance web applications using React, Next.js, Tailwind CSS, Node.js, MongoDB, Firebase, and TanStack Query.
          </p>

          {/* Skills / Tech Stack */}
          <div>
            <h4 className="text-lg font-semibold mb-2 text-[#06B6D4]">Skills & Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "MongoDB", "Firebase", "TanStack Query"].map((tech, i) => (
                <motion.span
                  key={i}
                  className="bg-[#06B6D4]/20 text-[#06B6D4] font-medium px-3 py-1 rounded-full"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Educational Info */}
          <div>
            <h4 className="text-lg font-semibold mb-2 text-[#06B6D4]">Education</h4>
            <motion.ul className="list-disc list-inside text-gray-700 space-y-1">
              <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>B.Sc in Computer Science – XYZ University</motion.li>
              <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>Higher Secondary Education – ABC College</motion.li>
              <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>Secondary Education – DEF School</motion.li>
            </motion.ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-lg font-semibold mb-2 text-[#06B6D4]">Address</h4>
            <p className="text-gray-700">Satkhira, Bangladesh</p>
          </div>

          {/* Work Experience / Related Info */}
          <div>
            <h4 className="text-lg font-semibold mb-2 text-[#06B6D4]">Work Experience</h4>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>Full Stack Web Developer – Freelance Projects</motion.li>
              <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>Internship – XYZ IT Company</motion.li>
            </ul>
          </div>

          {/* Other Skills */}
          <div>
            <h4 className="text-lg font-semibold mb-2 text-[#06B6D4]">Other Skills</h4>
            <div className="flex flex-wrap gap-2">
              {["Microsoft Excel", "PowerPoint", "Word", "Figma", "Git", "Docker"].map((skill, i) => (
                <motion.span
                  key={i}
                  className="bg-[#06B6D4]/20 text-[#06B6D4] font-medium px-3 py-1 rounded-full"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mt-4 text-gray-700 text-2xl">
            <motion.a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#06B6D4] transition-colors" whileHover={{ scale: 1.2 }}>
              <FaFacebook />
            </motion.a>
            <motion.a href="https://github.com/shahidca" target="_blank" rel="noopener noreferrer" className="hover:text-[#06B6D4] transition-colors" whileHover={{ scale: 1.2 }}>
              <FaGithub />
            </motion.a>
            <motion.a href="https://www.linkedin.com/in/md-shahid-hossain-41477a390/" target="_blank" rel="noopener noreferrer" className="hover:text-[#06B6D4] transition-colors" whileHover={{ scale: 1.2 }}>
              <FaLinkedin />
            </motion.a>
            <motion.a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#06B6D4] transition-colors" whileHover={{ scale: 1.2 }}>
              <FaTwitter />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
