import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "emailjs-com";

export default function ContactPage() {
    const [showPopup, setShowPopup] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            user_name: e.target.name.value,
            user_email: e.target.email.value,
            message: e.target.message.value,
        };

        emailjs
            .send(
                "service_40071ew",      // <-- Replace
                "template_fm5k84j",     // <-- Replace
                formData,
                "_uiFpR0GKoz7Szwma"       // <-- Replace
            )
            .then(() => {
                setShowPopup(true);
                setTimeout(() => setShowPopup(false), 3000);
                e.target.reset();
            })
            .catch((error) => console.log(error));
    };

    return (
        <section
            id="contact"
            className="min-h-screen flex items-center justify-center px-6 md:px-16 py-20 relative bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden"
        >
            {/* Floating Background Shapes */}
            <motion.div
                className="absolute top-10 left-10 w-40 h-40 bg-[#06B6D4] opacity-20 blur-3xl rounded-full"
                animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-10 right-10 w-40 h-40 bg-purple-400 opacity-20 blur-3xl rounded-full"
                animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Contact Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, type: "spring" }}
                className="backdrop-blur-xl bg-white/30 shadow-2xl border border-white/40 rounded-2xl p-10 w-full max-w-2xl relative"
            >
                <h1
                    className="text-4xl font-bold text-center mb-6"
                    style={{ fontFamily: "'Poppins', sans-serif", color: "#06B6D4" }}
                >
                    Contact Me
                </h1>

                <p
                    className="text-center text-gray-700 mb-10"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                >
                    Feel free to reach out for collaborations, projects, or just to say hello.
                </p>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <motion.input
                        name="name"
                        type="text"
                        placeholder="Your Name"
                        required
                        whileFocus={{ scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="w-full px-5 py-3 rounded-xl bg-white/70 shadow-md outline-none border border-gray-200 focus:border-[#06B6D4]"
                    />

                    <motion.input
                        name="email"
                        type="email"
                        placeholder="Your Email"
                        required
                        whileFocus={{ scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="w-full px-5 py-3 rounded-xl bg-white/70 shadow-md outline-none border border-gray-200 focus:border-[#06B6D4]"
                    />

                    <motion.textarea
                        name="message"
                        placeholder="Your Message"
                        required
                        rows="5"
                        whileFocus={{ scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="w-full px-5 py-3 rounded-xl bg-white/70 shadow-md outline-none border border-gray-200 focus:border-[#06B6D4]"
                    ></motion.textarea>

                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full py-3 bg-[#06B6D4] text-white font-semibold rounded-xl shadow-lg hover:bg-[#0598b0] transition-all"
                    >
                        Send Message
                    </motion.button>
                </form>
            </motion.div>

            {/* SUCCESS POPUP */}
            <AnimatePresence>
                {showPopup && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 30, scale: 0.8 }}
                        transition={{ duration: 0.5 }}
                        className="fixed bottom-10 right-10 bg-white shadow-2xl px-6 py-4 rounded-xl border-l-4 border-[#06B6D4]"
                    >
                        <button type="submit" className="text-gray-700 font-medium hover:cursor-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
                            ✅ Message sent successfully!
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
