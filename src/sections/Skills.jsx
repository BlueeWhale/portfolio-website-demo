import {
  FaReact,
  FaPython,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaDatabase,
} from "react-icons/fa";

function Skills() {
  const skills = [
    { name: "React", icon: <FaReact /> },
    { name: "Python", icon: <FaPython /> },
    { name: "Java", icon: <FaJava /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "HTML", icon: <FaHtml5 /> },
    { name: "CSS", icon: <FaCss3Alt /> },
    { name: "SQL", icon: <FaDatabase /> },
  ];

  return (
    <section className="skills-section">

      <h1 className="skills-title">
        🌌 Skills Galaxy
      </h1>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="skill-card"
          >
            <div className="skill-icon">
              {skill.icon}
            </div>

            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;