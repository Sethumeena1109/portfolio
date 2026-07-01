function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h3 className="logo">Sri Sethumeena S</h3>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Hi, I'm Sethu👋</h1>
          <h2>CSE Student | Aspiring AI Engineer</h2>
          <p>
            I build real-world AI & web projects that solve practical problems and improve user experience.
          </p>

          <div className="buttons">
            <a href="https://github.com/" target="_blank">GitHub</a>
            <a href="#projects">View Projects</a>
            <a href="#">Download Resume</a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a Computer Science student passionate about Artificial Intelligence,
          Full Stack Development, and building scalable real-world applications.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills">
        <h2>Skills</h2>

        <div className="skills-grid">
          <span>Python</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Node.js</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Git & GitHub</span>
          <span>SQL</span>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects">
        <h2>Projects</h2>

        <div className="project-grid">

          <div className="card">
            <h3>AI Resume Analyzer</h3>
            <p>AI tool that analyzes resumes and suggests improvements.</p>
          </div>

          <div className="card">
            <h3>Blood Disease Predictor</h3>
            <p>Machine learning model to predict disease risk from data.</p>
          </div>

          <div className="card">
            <h3>Smart Agriculture System</h3>
            <p>AI-based crop recommendation system for farmers.</p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: meenapillai2006@gmail.com</p>
        <p>LinkedIn: linkedin.com/in/yourprofile</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Sethu | Built with React</p>
      </footer>

    </div>
  );
}

export default App;