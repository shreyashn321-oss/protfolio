import "./Education.css";

function Education() {
  const education = [
    {
      year: "2024 — PRESENT",
      number: "01",
      title: "Diploma in Computer Engineering",
      institute: "T.B. Girwalkar Polytechnic, Ambejogai",
      description:
        "Currently pursuing a Diploma in Computer Engineering. I am in my 3rd year and 5th semester, building skills in programming, web development, databases and software development.",
      status: "IN PROGRESS",
    },
  ];

  return (
    <section className="education-section" id="education">

      <div className="education-glow"></div>

      <div className="education-container">

        <div className="education-heading">

          <div>
            <p className="education-label">
              EDUCATION
            </p>

            <h2>
              Learning that
              <span> shaped me.</span>
            </h2>
          </div>

          <p className="education-intro">
            My academic journey is helping me build a strong
            foundation in technology while continuously
            exploring new areas of development.
          </p>

        </div>

        <div className="education-timeline">

          {education.map((item) => (
            <article
              className="education-card"
              key={item.number}
            >

              <div className="education-year">
                {item.year}
              </div>

              <div className="education-marker">
                <span></span>
              </div>

              <div className="education-content">

                <div className="education-top">

                  <span className="education-number">
                    {item.number}
                  </span>

                  <span className="education-status">
                    {item.status}
                  </span>

                </div>

                <h3>
                  {item.title}
                </h3>

                <h4>
                  {item.institute}
                </h4>

                <p>
                  {item.description}
                </p>

              </div>

            </article>
          ))}

        </div>

        <div className="education-bottom">

          <div className="education-quote">
            <span>"</span>

            <p>
              Currently in my 3rd year and 5th semester,
              continuing to learn, build projects and
              grow as a developer.
            </p>
          </div>

          <div className="education-focus">

            <span>
              CURRENT STATUS
            </span>

            <strong>
              3rd Year · 5th Semester
            </strong>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;