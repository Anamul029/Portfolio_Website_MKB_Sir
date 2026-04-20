

// export default Banner;
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Banner = () => {
  const [aboutData, setAboutData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/about")
      .then((res) => res.json())
      .then((data) => setAboutData(data));
  }, []);

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white"
    >
      {/* subtle animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-[300px] h-[300px] bg-blue-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[250px] h-[250px] bg-purple-600/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-12">
        {/* Left Section: Text Content */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{
            delay: 0.2,
            x: { type: "spring", stiffness: 50 },
            opacity: { duration: 0.6 },
            duration: 1,
          }}
          className="text-center md:text-left mt-10 md:mt-0"
        >
          <h3 className="text-xl md:text-2xl font-light text-gray-300 tracking-wide">
            {aboutData[0]?.title || "Frontend Developer"}
          </h3>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-2 leading-tight">
            Hello, I'm <br />
            <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              {aboutData[0]?.full_name || "Md. Anamul Haque"}
            </span>
          </h1>

          <p className="py-6 text-gray-300 max-w-lg mx-auto md:mx-0 leading-relaxed">
            {aboutData[0]?.description ||
              "Building dynamic, user-focused applications with modern technologies like React, Node.js, and Tailwind CSS."}
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 md:gap-6 flex-wrap">
            <a
              href="Anamul-Resume.pdf"
              download="Anamul-Resume.pdf"
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg shadow-blue-700/30"
            >
              Download Resume
            </a>

            <div className="flex gap-4 text-2xl">
              <a
                href="https://github.com/Anamul029"
                className="hover:text-blue-500 transition-transform hover:scale-110"
              >
                <FaGithub />
              </a>
              <a
                href="https://web.facebook.com/profile.php?id=100054799467994"
                className="hover:text-blue-400 transition-transform hover:scale-110"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.linkedin.com/in/md-anamul-haque15177/"
                className="hover:text-blue-300 transition-transform hover:scale-110"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Section: Image */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{
            delay: 0.3,
            x: { type: "spring", stiffness: 50 },
            opacity: { duration: 0.6 },
            duration: 1,
          }}
          className="relative"
        >
          <div className="relative w-[250px] md:w-[400px] group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-40 group-hover:opacity-70 transition-opacity"></div>
            <img
              src={
                aboutData[0]?.image ||
                "https://scontent.fdac31-1.fna.fbcdn.net/v/t39.30808-6/362922699_722686856234623_7333110364526575720_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEGN66ra6GGTEotJeUnrgYkUcDnqTK91aNRwOepMr3Vo_1K24xAiN3pJQfj81rdysuWnONz8do4WY_qj06IpUAj&_nc_ohc=iH8pM2yEQLgQ7kNvwH1iCP8&_nc_oc=AdlWRQi0nrSeuuTLFWn3_FNA15wWlyt0gKebpE6VVasrcqingQwQMaxtYeXOdKX0uFg&_nc_zt=23&_nc_ht=scontent.fdac31-1.fna&_nc_gid=zqqVRjpYTu8SACz7mcBIZg&oh=00_AfgNy6aoC8iJCAb_Ff4fNIkTk2lxtf14z5jcdOJ85J1xnA&oe=69109996"
              }
              alt="Profile"
              className="relative z-10 rounded-2xl w-full shadow-2xl transition-transform duration-300 group-hover:scale-105 group-hover:rotate-1"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;
