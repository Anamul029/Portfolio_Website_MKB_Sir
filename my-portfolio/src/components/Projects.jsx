// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";
// const Projects = () => {
//   // fetching project data
//   const [projects, setProjects] = useState([]);
//   useEffect(() => {
//     fetch("http://localhost:8081/projects")
//       .then((res) => res.json())
//       .then((data) => setProjects(data));
//   }, []);

//   return (
//     <div id="project" className="my-20">
//       <h2 className="text-3xl font-bold md:ml-10 text-white">PROJECTS</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 md:p-10 gap-6">

//         {/* project card start */}
//         {projects.map((project) => (
//           <motion.div
//             initial={{ x: -100, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             transition={{
//               delay: 0.2,
//               x: { type: "spring", stiffness: 60 },
//               opacity: { duration: 1 },
//               ease: "easeIn",
//               duration: 1,
//             }}
//             key={project.id}
//             className="card bg-base-100   shadow-xl"
//           >
//             <figure>
//               <img
//                 className="mx-2"
//                 src={project.image}
//                 alt="Shoes"
//               />
//             </figure>
//             <div className="card-body">
//               <h2 className="text-xl font-semibold">{project.title}</h2>
//               <p>
//                 {project.description}
//               </p>
//               <div className="card-actions justify-end">
//                 <button className="btn btn-outline rounded-3xl btn-primary">
//                   {" "}
//                   <a href={project.live_link}>Live Link</a>
//                 </button>
//                 <button className="btn btn-outline rounded-3xl btn-primary">
//                   {" "}
//                   <a href={project.github_link}>
//                     Github Repo
//                   </a>
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//       <hr />
//     </div>
//   );
// };

// export default Projects;
import { useEffect, useState } from "react";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  return (
    <section id="project" className="py-24 bg-gradient-to-b from-gray-950 to-gray-900">
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-yellow-400">
          PROJECTS
        </h2>
        <p className="text-gray-400 mt-2 text-lg">
          A few of my favorite works and experiments
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-6 md:px-12 lg:px-20">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl 
                       border border-gray-700 transition-all duration-300 flex flex-col"
          >
            {/* Project Image */}
            <div className="relative w-full h-56 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Project Content */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-yellow-400 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-auto">
                <a
                  href={project.live_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full font-semibold transition-all"
                >
                  Live Demo
                </a>
                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center border border-yellow-400 hover:bg-yellow-400 hover:text-gray-900 text-yellow-400 px-4 py-2 rounded-full font-semibold transition-all"
                >
                  GitHub Repo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="mt-16 border-gray-700 w-11/12 mx-auto" />
    </section>
  );
};

export default Projects;
