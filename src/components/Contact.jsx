import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Your Name",
          from_email: form.email,
          to_email: "your@email.com",
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);

          alert("Ahh, something went wrong. Please try again.");
        }
      );
  };

  return (
    <div className="xl:mt-12 flex xl:flex-row flex-col gap-10 overflow-hidden">
      {/* Contact Form */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.5] border-2 border-[#00d9a3] rounded-2xl p-8"
      >
        <h3 className="text-[#00d9a3] text-[28px] font-bold mb-8">Contact Form</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="bg-transparent border border-gray-600 py-3 px-4 placeholder:text-gray-500 text-white rounded-lg outline-none focus:border-[#00d9a3] transition-colors"
              required
            />
          </label>
          
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">Email Address</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="bg-transparent border border-gray-600 py-3 px-4 placeholder:text-gray-500 text-white rounded-lg outline-none focus:border-[#00d9a3] transition-colors"
              required
            />
          </label>
          
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">Message</span>
            <textarea
              rows={6}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Type your message here..."
              className="bg-transparent border border-gray-600 py-3 px-4 placeholder:text-gray-500 text-white rounded-lg outline-none focus:border-[#00d9a3] transition-colors resize-none"
              required
            />
          </label>

          <button
            type="submit"
            className="bg-[#00d9a3] py-3 px-8 rounded-lg text-black font-bold hover:bg-[#00bf8f] transition-colors w-full"
            disabled={loading}
          >
            {loading ? "Sending..." : "📤 Send Message"}
          </button>
        </form>
      </motion.div>

      {/* Let's Work Together */}
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="flex-[0.5] flex flex-col gap-8"
      >
        {/* Let's Work Together Section */}
        <div className="bg-[#0a1628] border border-gray-800 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#00d9a3] bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-[#00d9a3] text-xl">👥</span>
            </div>
            <h3 className="text-[#00d9a3] text-[24px] font-bold">Let's Work Together</h3>
          </div>

          <p className="text-gray-300 text-[16px] leading-relaxed mb-6">
            I'm currently open to new opportunities and would love to hear about
            any open positions that align with my skills in full-stack development.
          </p>

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="text-[#00d9a3]">💼</span>
              <span className="text-white font-medium">Full-time & Contract</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#00d9a3]">⏰</span>
              <span className="text-white font-medium">Available Immediately</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="bg-[#00d9a3] bg-opacity-10 border border-[#00d9a3] text-[#00d9a3] px-4 py-2 rounded-full text-sm">
              Technical Consulting
            </span>
            <span className="bg-[#00d9a3] bg-opacity-10 border border-[#00d9a3] text-[#00d9a3] px-4 py-2 rounded-full text-sm">
              Code Reviews
            </span>
            <span className="bg-[#00d9a3] bg-opacity-10 border border-[#00d9a3] text-[#00d9a3] px-4 py-2 rounded-full text-sm">
              Mentoring
            </span>
            <span className="bg-[#00d9a3] bg-opacity-10 border border-[#00d9a3] text-[#00d9a3] px-4 py-2 rounded-full text-sm">
              Freelance Projects
            </span>
          </div>
        </div>

        {/* Connect with Me Section */}
        <div className="bg-[#0a1628] border border-gray-800 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#00d9a3] bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-[#00d9a3] text-xl">🔗</span>
            </div>
            <h3 className="text-[#00d9a3] text-[24px] font-bold">Connect with Me</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0f1e35] border border-gray-700 rounded-lg p-4 flex flex-col items-center justify-center gap-2 hover:border-[#00d9a3] transition-colors"
            >
              <span className="text-[#00d9a3] text-2xl">📷</span>
              <span className="text-white text-sm">Instagram</span>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0f1e35] border border-gray-700 rounded-lg p-4 flex flex-col items-center justify-center gap-2 hover:border-[#00d9a3] transition-colors"
            >
              <span className="text-[#00d9a3] text-2xl">🐦</span>
              <span className="text-white text-sm">Twitter</span>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0f1e35] border border-gray-700 rounded-lg p-4 flex flex-col items-center justify-center gap-2 hover:border-[#00d9a3] transition-colors"
            >
              <span className="text-[#00d9a3] text-2xl">💻</span>
              <span className="text-white text-sm">Github</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0f1e35] border border-gray-700 rounded-lg p-4 flex flex-col items-center justify-center gap-2 hover:border-[#00d9a3] transition-colors"
            >
              <span className="text-[#00d9a3] text-2xl">💼</span>
              <span className="text-white text-sm">LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Ready to Start Section */}
        <div className="bg-[#0a1628] border border-[#00d9a3] rounded-2xl p-8 text-center">
          <h3 className="text-[#00d9a3] text-[22px] font-bold mb-3">
            Ready to start your project?
          </h3>
          <p className="text-gray-300 text-[15px]">
            Let's discuss how I can contribute to your organization's success.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
