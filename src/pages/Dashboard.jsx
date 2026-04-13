import { useState, useEffect } from "react";

export default function Dashboard() {

  const [dark, setDark] = useState(false);

  useEffect(() => {
    console.log("Dashboard Loaded");
  }, []);

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [dark]);

  const toggleTheme = () => {
    setDark(!dark);
  };

  return (
    <section id="dashboard" className="dashboard-section">

      <div className="dashboard-header">
        <h2>📊 Dashboard</h2>
        
        <button className="toggle-btn" onClick={toggleTheme}>
          {dark ? "☀️" : "🌙"}
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>4</h3>
          <p>Projects</p>
        </div>

        <div className="dashboard-card">
          <h3>8</h3>
          <p>Skills</p>
        </div>

        <div className="dashboard-card">
          <h3>Active</h3>
          <p>Status</p>
        </div>
      </div>

      <div className="activity-section">
        <h3>⚡ Recent Activity</h3>

        <div className="activity-card">
          <p>✔ Built Movie Recommendation System</p>
          <p>✔ Developed Portfolio using React</p>
          <p>✔ Practiced React Hooks (useState, useEffect)</p>
          <p>✔ Designed Responsive UI</p>
        </div>
      </div>

    </section>
  );
}