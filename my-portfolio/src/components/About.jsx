import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About Me</h2>
      </div>

      <div className="about-container">

        <div className="about-card">
          <div className="about-number">01</div>

          <h3>Learning.</h3>
          <h3>Building.</h3>
          <h3>Growing.</h3>

          <div className="about-line"></div>
        </div>

        <div className="about-content">

          <h3>
            I'm a CSE student passionate about
            technology and problem solving.
          </h3>

          <p>
            I'm currently pursuing my M.Tech in Computer Science
            and Engineering, with a growing interest in modern
            web development and artificial intelligence.
          </p>

          <p>
            I'm currently developing my skills in the MERN stack,
            learning how to build responsive and interactive
            applications using React, JavaScript, HTML and CSS.
          </p>

          <p>
            Alongside web development, I'm exploring AI and
            continuously looking for opportunities to turn what
            I learn into practical applications.
          </p>

          <div className="about-info">

            <div>
              <span>Education</span>
              <strong>M.Tech CSE</strong>
            </div>

            <div>
              <span>Focus</span>
              <strong>Web Development</strong>
            </div>

            <div>
              <span>Interest</span>
              <strong>Artificial Intelligence</strong>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;