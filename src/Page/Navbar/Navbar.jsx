import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="w-11/12 mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl md:text-2xl font-bold text-[#06B6D4] hover:text-[#0288a6] transition-colors"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Md. Shahid Hossain
        </Link>

        {/* Desktop Links */}
        <ul
          className="hidden md:flex gap-6 text-gray-800 font-medium text-base"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {navLinks.map((link, index) => (
            <motion.li
              key={index}
              whileHover={{ y: -2, color: "#06B6D4" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link to={link.path}>{link.name}</Link>
            </motion.li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <HiX className="w-5 h-5 text-[#06B6D4]" />
            ) : (
              <HiMenu className="w-5 h-5 text-[#06B6D4]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white flex flex-col items-center gap-4 py-3 text-gray-800 font-medium text-base"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="hover:text-[#06B6D4] transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}
