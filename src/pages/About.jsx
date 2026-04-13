import { useState } from "react";
import profile from "../assets/profile.jpg";

export default function About() {
  const [tab, setTab] = useState("bio");

  return (
    <section id="about" className="section about-section">
      
      <h2>About Me</h2>

      <div className="about-tabs">
        <button onClick={() => setTab("bio")} className={tab==="bio"?"active":""}>Bio</button>
        <button onClick={() => setTab("skills")} className={tab==="skills"?"active":""}>Skills</button>
        <button onClick={() => setTab("edu")} className={tab==="edu"?"active":""}>Education</button>
      </div>

      <div className="about-container">

  <div className="about-content">

    {tab === "bio" && (
      <div className="card bio-card">
        <p>
          I am an Artificial Intelligence and Machine Learning student passionate
          about software development and data-driven solutions. I enjoy solving
          problems using Python, Java, and modern Web Technologies.

          <br /><br />

          I have a strong interest in building responsive and user-friendly
          applications. I continuously learn new technologies and improve my
          development skills by working on real-world projects.

          <br /><br />
        </p>
      </div>
    )}

    {tab === "skills" && (
      <div className="skills-grid">
        <div className="skill-card">HTML</div>
        <div className="skill-card">CSS</div>
        <div className="skill-card">JavaScript</div>
        <div className="skill-card">React</div>
        <div className="skill-card">Java</div>
        <div className="skill-card">Python</div>
        <div className="skill-card">ServiceNow</div>
        <div className="skill-card">MySQL</div>
      </div>
    )}

    {tab === "edu" && (
      <div className="card edu-card">
        <h3>B.E - Artificial Intelligence & Machine Learning</h3>

        <p><b>College:</b> Nagarjuna College of Engineering & Technology</p>
        <p><b>PU College:</b> Newton Integrated PU College</p>
        <p><b>CGPA:</b> 8.77</p>

      </div>
    )}

  </div>

  <div className="about-image">
    <img src={profile} alt="profile" />
  </div>

</div>
    </section>
  );
}