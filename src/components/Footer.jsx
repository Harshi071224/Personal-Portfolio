export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-col">
          <h3>Harshitha MC</h3>
          <p>
            Artificial Intelligence & Machine Learning Student.
            Passionate about building modern web applications and solving real-world problems.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-col">
          <h4>Social</h4>

          <a 
            href="https://www.linkedin.com/in/harshitha-mc-07b846379" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a 
            href="https://github.com/Harshi071224" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            GitHub
          </a>

        </div>

        <div className="footer-col">
          <h4>Affiliation</h4>
          <p>Nagarjuna College of Engineering & Technology</p>
          <p>B.E - AI & ML</p>
        </div>

      </div>

      <hr />

      <p className="footer-bottom">
        © 2026 Harshitha | All rights reserved
      </p>

    </footer>
  );
}