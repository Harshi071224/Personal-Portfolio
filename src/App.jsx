import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <>
      <Header />

      <div className="main-container">
        <Home />
        <About />
        <Projects />
        <Dashboard />
        <Contact />
      </div>

      <Footer />
    </>
  );
}