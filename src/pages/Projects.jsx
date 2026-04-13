import { useState } from "react";

const data = [
  {
    title: "Immersive Education",
    desc: "VR Based Classroom Model that improves student engagement.",
    img: "/project.png"
  },
  {
    title: "Movie Recommender Bot",
    desc: "Uses Hugging Face to suggest movies.",
    img: "/movie.png"
  },
  {
    title: "Travel Request",
    desc: "Employee travel approval system.",
    img: "/travel.png"
  },
  {
    title: "Prediction Market",
    desc: "Blockchain-based prediction system.",
    img: "/prediction.png"
  }
];

export default function Projects() {

  const [search, setSearch] = useState("");

  const filtered = data.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="projects" className="section">

      <h2>Projects</h2>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid">
  {filtered.map((p, i) => (
    <div className="project-card" key={i}>

      <img src={p.img} alt={p.title} className="project-img" />

      {/* HOVER CONTENT */}
      <div className="overlay">
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
      </div>

    </div>
  ))}
</div>

    </section>
  );
}