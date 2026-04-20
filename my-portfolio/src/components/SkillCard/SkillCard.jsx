

// export default SkillCard;
import { useEffect, useState } from "react";

const SkillCard = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const fetchSkills = async () => {
      const response = await fetch("http://localhost:8081/skills");
      const data = await response.json();
      setSkills(data);
    };
    fetchSkills();
  }, []);

  return (
    <section id="skill" className="py-24 bg-gradient-to-b from-gray-900 to-gray-950">
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500 drop-shadow-lg">
          SKILLS
        </h2>
        <p className="text-gray-400 mt-2 text-lg">
          Technologies I work with regularly
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid gap-8 px-6 md:px-16 lg:px-24 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="bg-gradient-to-tr from-yellow-100 to-yellow-200 hover:from-yellow-200 hover:to-yellow-300 transition-all duration-200
                       rounded-2xl p-6 shadow-md hover:shadow-xl text-center border border-yellow-300"
          >
            <figure className="flex justify-center mb-4">
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-16 h-16 object-contain rounded-lg"
              />
            </figure>
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 tracking-wide">
              {skill.name}
            </h3>
          </div>
        ))}
      </div>

      <hr className="mt-16 border-gray-700 w-11/12 mx-auto" />
    </section>
  );
};

export default SkillCard;
