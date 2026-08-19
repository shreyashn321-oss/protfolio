import "./Projects.css";

function Projects() {
  const projects = [
    {
      number: "01",
      category: "FULL STACK",
      title: "Smart Hostel Management",
      description:
        "A modern hostel management platform designed to simplify room allocation, complaints and student management.",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      type: "Featured Project",
    },
    {
      number: "02",
      category: "WEB APPLICATION",
      title: "Diploma Student Help",
      description:
        "A student-focused platform created to provide useful academic resources and make learning easier.",
      technologies: ["HTML", "CSS", "JavaScript", "Firebase"],
      type: "Web Project",
    },
    {
      number: "03",
      category: "UI / UX",
      title: "Travel Explorer",
      description:
        "A visually engaging travel website interface featuring destinations, responsive layouts and smooth interactions.",
      technologies: ["React", "CSS", "JavaScript"],
      type: "Frontend Project",
    },
    {
      number: "04",
      category: "WEB DEVELOPMENT",
      title: "Personal Portfolio",
      description:
        "A minimal and modern developer portfolio built to showcase skills, projects, education and experience.",
      technologies: ["React", "CSS", "Vite"],
      type: "Personal Project",
    },
  ];

  return (
    <section className="projects-section" id="projects">

      <div className="projects-glow"></div>

      <div className="projects-container">

        <div className="projects-heading">

          <div>
            <p className="projects-label">
              SELECTED WORK
            </p>

            <h2>
              Things I've
              <span> built.</span>
            </h2>
          </div>

          <p className="projects-intro">
            A collection of projects where I experiment,
            learn and turn ideas into working products.
          </p>

        </div>

        <div className="projects-list">

          {projects.map((project, index) => (
            <article
              className="project-card"
              key={project.number}
            >

              <div className="project-number">
                {project.number}
              </div>

              <div className="project-main">

                <div className="project-meta">
                  <span>{project.category}</span>
                  <span>{project.type}</span>
                </div>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <div className="project-tech">

                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}

                </div>

              </div>

              <div className="project-action">
                <span>VIEW</span>
                <strong>↗</strong>
              </div>

              <div className="project-hover-number">
                0{index + 1}
              </div>

            </article>
          ))}

        </div>

        <div className="projects-footer">

          <p>
            More projects coming soon...
          </p>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub Projects
            <span>↗</span>
          </a>

        </div>

      </div>

    </section>
  );
}

export default Projects;