import { motion } from "framer-motion";

const testimonials = [
  {
    name: "John Doe",
    role: "Project Manager",
    feedback: "Md. Shahid Hossain is an exceptional full-stack developer. His work on our project was outstanding and delivered ahead of time."
  },
  {
    name: "Jane Smith",
    role: "Team Lead",
    feedback: "Shahid is very skilled in React and Node.js. His professionalism and attention to detail are impressive."
  },
  {
    name: "Michael Johnson",
    role: "Client",
    feedback: "Working with Shahid was a pleasure. He created a modern, responsive, and fully functional web application for our business."
  },
];

export default function Testimonials() {
  return (
    <section className=" bg-gray-50 px-6 md:px-20 py-16">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-[#06B6D4] mb-12 text-center"
        style={{ fontFamily: "'Poppins', sans-serif" }}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Testimonials
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-2xl cursor-pointer relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.05, rotateY: 3 }}
          >
            {/* Floating Circle Background */}
            <motion.div
              className="absolute -top-10 -right-10 w-24 h-24 bg-[#06B6D4]/20 rounded-full blur-3xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, repeatType: "mirror" }}
            />

            {/* Feedback */}
            <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              "{testimonial.feedback}"
            </p>

            {/* Client Info */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{testimonial.name}</h3>
              <p className="text-gray-500 text-sm">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
