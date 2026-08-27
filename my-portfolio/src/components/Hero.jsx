import "./Hero.css";
import profileImage from "../assets/profile.jpeg";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-intro">Hi, I'm</p>

        <h1>Vaishnavi</h1>

        <h2>MERN Stack Developer</h2>

        <p className="hero-subtitle">
          M.Tech CSE Student <span>•</span> AI Enthusiast
        </p>

        <p className="hero-description">
          I'm passionate about building modern web applications,
          exploring artificial intelligence, and continuously
          learning new technologies.
        </p>

        <div className="hero-buttons">
          <a href="#journey" className="btn primary-btn">
            My Journey
          </a>

          <a href="#contact" className="btn secondary-btn">
            Let's Connect
          </a>
        </div>

      </div>

      <div className="hero-image">
        <div className="image-placeholder">
          <img
            src={profileImage}
            alt="Vaishnavi"
          />
        </div>
      </div>

    </section>
  );
}

export default Hero;