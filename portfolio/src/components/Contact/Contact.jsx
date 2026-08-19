import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-glow"></div>

      <div className="contact-container">

        <div className="contact-heading">

          <p className="contact-label">
            GET IN TOUCH
          </p>

          <h2>
            Let's build
            <span> something.</span>
          </h2>

          <p className="contact-intro">
            Have an idea, project or opportunity in mind?
            I'm always open to discussing new ideas and
            interesting collaborations.
          </p>

        </div>

        <div className="contact-content">

          <div className="contact-left">

            <div className="contact-message">

              <span className="contact-line"></span>

              <p>
                Whether it's a project, internship opportunity,
                collaboration or just a conversation about
                technology — feel free to reach out.
              </p>

            </div>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=shreyashn321@gmail.com&su=Portfolio%20Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-email"
            >
              <span>EMAIL ME</span>

              <strong>
                shreyashn321@gmail.com
              </strong>

              <b>↗</b>
            </a>

          </div>

          <div className="contact-right">

            <div className="contact-card">

              <div className="contact-card-top">

                <span>
                  AVAILABLE FOR
                </span>

                <span className="contact-dot"></span>

              </div>

              <div className="contact-options">

                <div>
                  <span>01</span>
                  <p>Freelance Projects</p>
                </div>

                <div>
                  <span>02</span>
                  <p>Internships</p>
                </div>

                <div>
                  <span>03</span>
                  <p>Collaborations</p>
                </div>

              </div>

              <div className="contact-card-bottom">

                <span>
                  RESPONSE TIME
                </span>

                <strong>
                  Usually within 24 hours
                </strong>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;