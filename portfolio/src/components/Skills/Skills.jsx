import "./Skills.css";

function Skills() {
  const skills = [
    {
      number: "01",
      title: "Frontend",
      description: "Building responsive and modern web interfaces.",
      technologies: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      number: "02",
      title: "Backend",
      description: "Creating APIs and server-side applications.",
      technologies: ["Node.js", "Express", "REST API"],
    },
    {
      number: "03",
      title: "Database",
      description: "Working with structured and NoSQL databases.",
      technologies: ["MongoDB", "SQL", "MySQL"],
    },
    {
      number: "04",
      title: "Design",
      description: "Designing clean and user-focused interfaces.",
      technologies: ["UI Design", "Figma", "Responsive UI"],
    },
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="skills-glow"></div>

      <div className="skills-container">

        <div className="skills-heading">

          <div>
            <p className="skills-label">
              MY SKILLS
            </p>

            <h2>
              Tools I use to
              <span> build things.</span>
            </h2>
          </div>

          <p className="skills-heading-text">
            A growing toolkit built through projects,
            experiments and continuous learning.
          </p>

        </div>

        <div className="skills-grid">

          {skills.map((skill) => (
            <div className="skill-card" key={skill.number}>

              <div className="skill-card-top">

                <span className="skill-number">
                  {skill.number}
                </span>

                <span className="skill-dot"></span>

              </div>

              <div className="skill-card-content">

                <h3>
                  {skill.title}
                </h3>

                <p>
                  {skill.description}
                </p>

              </div>

              <div className="skill-technologies">

                {skill.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

        <div className="skills-bottom">

          <div className="skills-learning">

            <span className="learning-label">
              CURRENTLY EXPLORING
            </span>

            <div className="learning-items">
              <span>TypeScript</span>
              <span>Next.js</span>
              <span>Git</span>
              <span>Full Stack Development</span>
            </div>

          </div>

          <div className="skills-progress">

            <span>LEARNING NEVER STOPS</span>

            <div className="progress-line">
              <div></div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;