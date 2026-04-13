function Home() {

  const scrollToProjects = () => {
    document.getElementById("projects")
      .scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="section hero">
      <div className="container hero-content">

        <h1>Hello, I'm Harshitha 👋</h1>
        <p>Artificial Intelligence & Machine Learning | Full Stack Web development</p>

        <div className="hero-buttons">

        <a href="/resume.pdf" download>
        <button className="btn primary">
            Download Resume
            </button>
        </a>
        
        <a href="#projects">
        <button className="btn secondary">
            View Projects
            </button>
             </a>
             </div>
             </div>
    </section>
  );
}

export default Home;