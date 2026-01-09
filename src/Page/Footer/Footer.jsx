import { motion } from "framer-motion";
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-100 px-6 md:px-20 py-10 mt-16">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Logo / Name */}
        <motion.div
          className="text-2xl font-bold text-[#06B6D4]"
          style={{ fontFamily: "'Poppins', sans-serif" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Md. Shahid Hossain
        </motion.div>

        {/* Quick Links */}
        <motion.div
          className="flex gap-6 text-gray-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <a href="#hero" className="hover:text-[#06B6D4] transition-colors">Home</a>
          <a href="#about" className="hover:text-[#06B6D4] transition-colors">About</a>
          <a href="#projects" className="hover:text-[#06B6D4] transition-colors">Projects</a>
          <a href="#contact" className="hover:text-[#06B6D4] transition-colors">Contact</a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          className="flex gap-4 text-gray-700 text-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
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
        </motion.div>
      </div>

      {/* Divider */}
      <motion.div
        className="border-t border-gray-300 mt-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      ></motion.div>

      {/* Copyright */}
      <motion.p
        className="text-center text-gray-500 mt-4 text-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        &copy; {new Date().getFullYear()} Md. Shahid Hossain. All rights reserved.
      </motion.p>
    </footer>
  );
}
