import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-grid"></div>

      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="hero-container">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <div className="hero-status">
            <span></span>
            Available for opportunities
          </div>

          <p className="hero-intro">
            HELLO, I'M
          </p>

          <h1>
            Shreyash<span>.</span>
          </h1>

          <h2>
            Computer Engineering Student
            <br />
            <strong>&amp; Developer</strong>
          </h2>

          <p className="hero-description">
            I build modern, responsive and user-focused web
            experiences with clean code, creative interfaces
            and a constant curiosity to learn new technologies.
          </p>

          <div className="hero-buttons">

            <a
              href="#projects"
              className="hero-primary-button"
            >
              View My Work
              <span>↗</span>
            </a>

            <a
              href="#contact"
              className="hero-secondary-button"
            >
              Let's Connect
            </a>

          </div>

          <div className="hero-bottom">

            <span>Currently learning</span>

            <div className="hero-line"></div>

            <div className="tech-name">
              React
            </div>

            <div className="tech-name">
              Node.js
            </div>

            <div className="tech-name">
              MongoDB
            </div>

          </div>

        </div>

        {/* RIGHT VISUAL */}

        <div className="hero-visual">

          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>

          <div className="developer-card">

            <div className="card-top">

              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="window-name">
                shreyash.dev
              </div>

            </div>

            <div className="code-area">

              <p>
                <small>01</small>
                <span className="purple">const</span>{" "}
                <span className="blue">developer</span>{" "}
                <span>=</span>{" "}
                <span className="yellow">{"{"}</span>
              </p>

              <p>
                <small>02</small>
                <i></i>
                <span className="blue">name:</span>{" "}
                <span className="green">
                  "Shreyash"
                </span>
              </p>

              <p>
                <small>03</small>
                <i></i>
                <span className="blue">role:</span>{" "}
                <span className="green">
                  "Developer"
                </span>
              </p>

              <p>
                <small>04</small>
                <i></i>
                <span className="blue">focus:</span>{" "}
                <span className="green">
                  "Web Development"
                </span>
              </p>

              <p>
                <small>05</small>
                <i></i>
                <span className="blue">learning:</span>{" "}
                <span className="green">
                  "Full Stack"
                </span>
              </p>

              <p>
                <small>06</small>
                <i></i>
                <span className="blue">coffee:</span>{" "}
                <span className="yellow">
                  true
                </span>
              </p>

              <p>
                <small>07</small>
                <span className="yellow">{"}"}</span>
              </p>

              <div className="cursor"></div>

            </div>

          </div>

          <div className="floating-card card-top-right">

            <div className="floating-number">
              01
            </div>

            <div>
              <strong>Creative</strong>
              <span>UI &amp; Design</span>
            </div>

          </div>

          <div className="floating-card card-bottom-left">

            <div className="floating-number green-number">
              02
            </div>

            <div>
              <strong>Building</strong>
              <span>Real Projects</span>
            </div>

          </div>

        </div>

      </div>

      <div className="scroll-text">
        SCROLL TO EXPLORE
      </div>

    </section>
  );
}

export default Hero;