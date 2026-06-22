function Projects() {
  const projects = [
    {
      title: "AI Chess",
      desc: "AI-powered chess game with Easy, Medium and Hard difficulty levels.",
      tech: "Python • AI • Chess Engine",
      link: "#"
    },
    {
      title: "Spam Detection",
      desc: "Detect spam calls, OTP fraud and spam emails using machine learning.",
      tech: "Python • ML • NLP",
      link: "#"
    },
    {
      title: "Battle Royale Game",
      desc: "2D battle royale game with weapons, enemies and shrinking zone.",
      tech: "Python • Pygame",
      link: "#"
    },
    {
      title: "Campus Connect App",
      desc: "It is a campus event management app.",
      tech: "Python • Node.js • HTML • CSS • JavaScript • REST API",
      link: "https://github.com/BlueeWhale/CampusConnect-AI.git"
    }
  ];

  return (
    <section className="projects-section">
      <h1 className="projects-title">
        🛰️ Project Satellites
      </h1>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-card"
          >
            <div className="satellite-icon">
              🛰️
            </div>

            <h2>{project.title}</h2>

            <p>{project.desc}</p>

            <span className="project-tech">
              {project.tech}
            </span>

            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-btn"
            >
              View Project 🚀
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;