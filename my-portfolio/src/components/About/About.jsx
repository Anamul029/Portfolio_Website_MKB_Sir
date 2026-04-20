

// export default About;
import { useEffect, useState } from "react";

const About = () => {
  const [education, setEducation] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/education")
      .then((res) => res.json())
      .then((data) => setEducation(data));
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen py-24 lg:px-[120px] bg-gradient-to-b from-gray-900 via-slate-900 to-black text-white px-6 md:px-12"
    >
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold mb-3">
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Get to know who I am, what I do, and my academic background.
        </p>
      </div>

      {/* Main About Content */}
      <div className="flex flex-col-reverse lg:flex-row-reverse items-center justify-between gap-10">
        {/* Left Side - Text */}
        <div className="w-full lg:w-2/3">
          <p className="text-gray-300 leading-relaxed text-lg mb-8">
            I'm <span className="text-blue-400 font-semibold">Md. Anamul Haque</span>, 
            a passionate Web Developer specializing in Frontend and the MERN stack. 
            Currently pursuing a degree in Computer Science and Engineering, I love 
            creating modern, responsive web applications using 
            <span className="text-blue-400"> React.js</span>, 
            <span className="text-blue-400"> Tailwind CSS</span>, 
            <span className="text-blue-400"> Node.js</span>, and 
            <span className="text-blue-400"> MongoDB</span>. 
            I enjoy building user-friendly, dynamic, and performant websites that 
            make an impact. My goal is to contribute to innovative teams and 
            continuously grow as a developer.
          </p>

          {/* Education Section */}
          <h3 className="text-3xl font-semibold mb-6">
            <span className="border-l-4 border-blue-500 pl-3">Education</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div
                key={edu._id}
                className="bg-white/5 border border-white/10 rounded-xl p-5 shadow-md hover:border-blue-500/50 transition duration-200"
              >
                <h4 className="text-xl font-bold text-blue-400 mb-2">
                  {edu.degree}
                </h4>
                <p className="text-gray-300">{edu.institution}</p>
                <p className="text-gray-400">{edu.location}</p>
                <p className="text-gray-500 mt-1 text-sm">
                  {edu.start_year} - {edu.end_year}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Profile Image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
            <img
              src="https://scontent.fdac31-1.fna.fbcdn.net/v/t39.30808-6/362922699_722686856234623_7333110364526575720_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEGN66ra6GGTEotJeUnrgYkUcDnqTK91aNRwOepMr3Vo_1K24xAiN3pJQfj81rdysuWnONz8do4WY_qj06IpUAj&_nc_ohc=iH8pM2yEQLgQ7kNvwH1iCP8&_nc_oc=AdlWRQi0nrSeuuTLFWn3_FNA15wWlyt0gKebpE6VVasrcqingQwQMaxtYeXOdKX0uFg&_nc_zt=23&_nc_ht=scontent.fdac31-1.fna&_nc_gid=zqqVRjpYTu8SACz7mcBIZg&oh=00_AfgNy6aoC8iJCAb_Ff4fNIkTk2lxtf14z5jcdOJ85J1xnA&oe=69109996"
              alt="Profile"
              className="relative z-10 w-56 md:w-72 rounded-full border-4 border-blue-500/40 shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
