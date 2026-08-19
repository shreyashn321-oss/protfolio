import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-bg-glow"></div>

      <div className="about-container">

        <div className="about-heading">

          <p className="about-label">
            ABOUT ME
          </p>

          <h2>
            Turning ideas into
            <span> digital experiences.</span>
          </h2>

        </div>

        <div className="about-content">

          <div className="about-left">

            <div className="about-intro">
              <span className="about-line"></span>

              <p>
                I'm a Computer Engineering student who enjoys
                building websites, exploring new technologies
                and turning creative ideas into real projects.
              </p>
            </div>

            <p className="about-description">
              My journey started with the basics of web development
              and gradually grew into a strong interest in modern
              frontend development, UI design and full-stack
              technologies.
            </p>

            <p className="about-description">
              I enjoy creating interfaces that are not only visually
              appealing but also responsive, practical and easy to use.
              I'm continuously learning, experimenting and building
              projects to improve my skills.
            </p>

            <a href="#projects" className="about-button">
              Explore My Projects
              <span>↗</span>
            </a>

          </div>

          <div className="about-right">

            <div className="profile-card">

              <div className="profile-card-top">

                <div className="profile-status">
                  <span></span>
                  Currently learning
                </div>

                <div className="profile-number">
                  01
                </div>

              </div>

              <div className="profile-content">

                <div className="profile-circle">
                  SN
                </div>

                <h3>
                  Shreyash Naik
                </h3>

                <p>
                  Computer Engineering Student
                </p>

                <div className="profile-divider"></div>

                <div className="profile-focus">

                  <div>
                    <span>01</span>
                    <strong>Frontend</strong>
                    <small>React & Modern UI</small>
                  </div>

                  <div>
                    <span>02</span>
                    <strong>Backend</strong>
                    <small>Node & Express</small>
                  </div>

                  <div>
                    <span>03</span>
                    <strong>Database</strong>
                    <small>MongoDB</small>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="about-stats">

          <div className="stat-item">
            <strong>10+</strong>
            <span>Technologies explored</span>
          </div>

          <div className="stat-item">
            <strong>05+</strong>
            <span>Projects built</span>
          </div>

          <div className="stat-item">
            <strong>01</strong>
            <span>Developer journey</span>
          </div>

          <div className="stat-item">
            <strong>∞</strong>
            <span>Things to learn</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;