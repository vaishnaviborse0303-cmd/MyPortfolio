import "./Home.css";

function Home() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">V<span className="logo-dot">.</span></div>
        <ul className="nav-links">
                    <li><a href="#">Home</a></li>

          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1 className="headline">
          I'm <span className="accent">Vaishnavi</span>,<br />Web Developer
        </h1>
        <div className="testimonial">
          <span className="quote-mark">&ldquo;</span>
          <p>Building scalable solutions with clean code and creative thinking.</p>
        </div>
        <div className="stat">
          <div className="stars">★★★★★</div>
        </div>
        <div className="photo-wrap">
          <div className="glow-ring" />
          <img className="portrait" src="/my-photo01.jpeg" alt="Portrait" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about neon-card2">
        <h2>About Me</h2>
        <p>Software Developer with a B.E. in Computer Engineering and a PG-DAC certification, skilled in Java, Spring Boot, SQL, and REST APIs.
Passionate about building scalable, efficient applications and solving real-world problems through clean and innovative software solutions.</p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <h2>Skills</h2>
        <div className="skills-grid">
          {["Java", "Spring","Springboot", "Hibernate", "MySQL",  "HTML", "CSS", "JavaScript", "Python","Flask", "Databases", "Japanese (N5)"].map((s) => (
            <div key={s} className="neon-card skill-card">{s}</div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section education">
        <h2>Education</h2>
        <div className="education-list">
          {[{ year: "2026-2027 - (Pursuing)", title: "Japanese Foundation Course ", place: "Savitirbai Phule Pune University" },
          { year: "2025", title: "C-DAC" , place: "Diploma in Advanced-Computing"},
            { year: "2020 - 2024", title: "B.E. in Computer Engineering", place: "Savitirbai Phule Pune University" },
            { year: "2018 - 2020", title: "Higher Secondary", place: "Bhonsala Military College, Nashik" },
          ].map((e) => (
            <div key={e.title} className="neon-card education-card">
              <span className="edu-year">{e.year}</span>
              <h3>{e.title}</h3>
              <p>{e.place}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
<section id="contact" className="section contact">
        <h2>Contact</h2>
        <div className="contact-card">
          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <div>
              <span className="contact-label">Email</span>
              <p>vaishnaviborse0303@gmail.com</p>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <div>
              <span className="contact-label">Phone</span>
              <p>+91 9130218531</p>
            </div>
          </div>
          <a href="https://linkedin.com/in/vaishnavi-borse0403/" target="_blank" rel="noopener noreferrer" className="contact-item">
            <span className="contact-icon">💼</span>
            <div>
              <span className="contact-label">LinkedIn</span>
              <p>linkedin.com/in/vaishnavi-borse0403</p>
            </div>
          </a>
        </div>
      </section>
      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">V<span className="logo-dot">.</span></div>
        <p>© 2026 Vaishnavi. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;