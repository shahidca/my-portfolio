import { motion } from "framer-motion";
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import yourPhoto from "../assets/profile LinkedIn .jpg";
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center px-6 md:px-20 bg-gradient-to-br from-white via-gray-100 to-gray-50 overflow-hidden">

      {/* Left Content: Text */}
      <motion.div
        className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left mb-10 md:mb-0"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, type: "spring", stiffness: 80 }}
      >
        {/* Name */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#06B6D4] mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Hi, I’m Md. Shahid Hossain
        </h1>

        {/* Short Intro */}
        <p className="text-gray-700 text-base sm:text-lg md:text-lg mb-6 max-w-md md:max-w-xl leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
          I build modern, responsive, and high-performance web applications using JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, MongoDB, Firebase, and TanStack Query.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <motion.a
            href="#projects"
            className="px-6 py-3 bg-[#06B6D4] hover:bg-[#0288a6] text-white font-medium rounded-lg shadow-lg transition-all transform hover:scale-105 text-center"
            whileHover={{ scale: 1.05 }}
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            className="px-6 py-3 border-2 border-[#06B6D4] text-[#06B6D4] hover:bg-[#06B6D4] hover:text-white font-medium rounded-lg shadow-lg transition-all transform hover:scale-105 text-center"
            whileHover={{ scale: 1.05 }}
          >
            Contact Me
          </motion.a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 text-gray-700 justify-center md:justify-start text-2xl">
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

      {/* Right Content: Circular 3D Photo */}
      <motion.div
        className="flex-1 flex justify-center md:justify-end items-center perspective-1000"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.2, type: "spring", stiffness: 80 }}
      >
        <div className="relative">
          {/* Glowing background */}
          <div className="absolute w-48 sm:w-56 md:w-72 h-48 sm:h-56 md:h-72 rounded-full bg-gradient-to-r from-[#06B6D4]/40 to-[#0EA5E9]/40 blur-3xl animate-pulse"></div>
          {/* Photo */}
          <motion.img
            src={yourPhoto}
            alt="Md. Shahid Hossain"
            className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full object-cover shadow-2xl"
            animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ rotateY: 15, rotateX: 10, scale: 1.05 }}
          />
        </div>
      </motion.div>

      {/* Floating shapes for background */}
      <motion.div
        className="absolute top-10 left-10 w-24 h-24 sm:w-32 sm:h-32 bg-[#06B6D4] rounded-full opacity-20"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 sm:bottom-10 sm:right-20 w-20 h-20 sm:w-24 sm:h-24 bg-[#06B6D4] rounded-full opacity-20"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, repeatType: "mirror" }}
      />
    </section>
  );
}
