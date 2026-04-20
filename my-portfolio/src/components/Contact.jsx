

// export default Contact;
import { useEffect } from "react";
import { useState } from "react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
//    get contact me data from backend
const [data, setData] = useState([]);
useEffect(() => {
  fetch("http://localhost:8081/connectMe")
    .then((res) => res.json())
    .then((data) => setData(data));
}, []);

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const handleMailSubmit = async (e) => {
    e.preventDefault();
    alert("Message sent!");

    await fetch("http://localhost:8081/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    e.target.reset();
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-gray-950 to-gray-900 text-white">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-yellow-400">
          CONTACT ME
        </h2>
        <p className="text-gray-400 mt-3 text-lg">
          Let’s connect — I’m open to collaborations and new opportunities.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-12 px-6 md:px-16 lg:px-24">
        {/* Left Section */}
        <div className="md:w-1/2 space-y-5">
          <h3 className="text-2xl font-bold text-yellow-400">Let's Talk</h3>
          <p className="text-gray-300 leading-relaxed">
            {data[0]?.description}
          </p>

          {/* Social Media Icons */}
          <div className="flex gap-5 mt-6">
            <a
              href={data[0]?.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 hover:bg-blue-600 rounded-full text-2xl transition-all"
            >
              <FaGithub />
            </a>
            <a
              href={data[0]?.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 hover:bg-blue-600 rounded-full text-2xl transition-all"
            >
              <FaFacebook />
            </a>
            <a
              href={data[0]?.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 hover:bg-blue-600 rounded-full text-2xl transition-all"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <form
          onSubmit={handleMailSubmit}
          className="md:w-1/2 w-full bg-gray-800 rounded-2xl shadow-lg p-8 space-y-6"
        >
          <div>
            <label className="block mb-2 font-semibold text-gray-200">Full Name</label>
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 rounded-lg p-3 text-gray-100 placeholder-gray-400 outline-none"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-200">Email Address</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 rounded-lg p-3 text-gray-100 placeholder-gray-400 outline-none"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-200">Message</label>
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 rounded-lg p-3 text-gray-100 placeholder-gray-400 outline-none"
              placeholder="Write your message..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-lg shadow-md transition-all"
          >
            Send Message
          </button>
        </form>
      </div>

      <hr className="mt-16 border-gray-700 w-11/12 mx-auto" />
    </section>
  );
};

export default Contact;
