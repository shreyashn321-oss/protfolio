import "./Navbar.css";

function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar-container">

                <a href="#home" className="navbar-logo">
                    <span>&lt;</span>
                    Shreyash
                    <span>/&gt;</span>
                </a>

                <nav className="navbar-links">
                    <a href="#home" className="active">
                        Home
                    </a>

                    <a href="#about">
                        About
                    </a>

                    <a href="#skills">
                        Skills
                    </a>

                    <a href="#projects">
                        Projects
                    </a>

                    <a href="#education">
                        Education
                    </a>

                    <a href="#contact">
                        Contact
                    </a>
                </nav>

                <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=shreyashn321@gmail.com&su=Portfolio%20Inquiry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-button"
                >
                    Let's Talk
                    <span>↗</span>
                </a>

            </div>
        </header>
    );
}

export default Navbar;