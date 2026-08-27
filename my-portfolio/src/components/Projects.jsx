import React from "react";
import "./Projects.css";

import carbonImage from "../assets/projects/carbon-project.png";
import evImage from "../assets/projects/ev-project.jpeg";
import hospitalImage from "../assets/projects/hospital-project.png";
import monasteryImage from "../assets/projects/monastery-project.png";
import portfolioImage from "../assets/projects/portfolio.png";

const projects = [
  {
    number: "01",
    title: "AI-Powered Adaptive EV Charging Network",
    description:
      "An intelligent EV charging system using AI, Digital Twin technology, and predictive battery intelligence to optimize charging based on battery state, demand, and grid conditions.",
    technologies: ["Python", "Flask", "Machine Learning", "MySQL"],
    image: evImage,
    type: "AI + EV Technology",
  },

  {
    number: "02",
    title: "Carbon Footprint & Sustainable City Planning",
    description:
      "A smart city planning platform that combines mapping, carbon footprint calculation, and machine learning to support sustainable urban development.",
    technologies: ["Python", "Flask", "Random Forest", "Google Maps"],
    image: carbonImage,
    type: "Smart City + AI",
  },

  {
    number: "03",
    title: "Hospital Management System",
    description:
      "A web-based management system designed to organize patient records, appointments, doctors, and hospital-related information through a centralized application.",
    technologies: ["Python", "Flask", "SQLite", "HTML/CSS"],
    image: hospitalImage,
    type: "Web Application",
  },

  {
    number: "04",
    title: "Monastery Management Project",
    description:
      "A digital management solution designed to organize monastery-related information and provide a structured platform for managing important activities and records.",
    technologies: ["HTML", "CSS", "JavaScript", "Database"],
    image: monasteryImage,
    type: "Web Application",
  },

  {
    number: "05",
    title: "Personal Portfolio Website",
    description:
      "A modern personal portfolio website showcasing my skills, learning journey, projects, achievements, and contact information.",
    technologies: ["React", "JavaScript", "CSS", "Vite"],
    image: portfolioImage,
    type: "Frontend Development",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* ================= HEADING ================= */}

        <div className="projects-heading">
          <span className="section-label">MY WORK</span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            Explore my work across AI, full-stack development, intelligent
            systems, and real-world problem solving.
          </p>
        </div>


        {/* ================= PROJECTS ================= */}

        <div className="projects-grid">

          {projects.map((project) => (
            <article className="project-card" key={project.number}>

              {/* IMAGE */}

              <div className="project-image">

                <img
                  src={project.image}
                  alt={project.title}
                />

                <span className="image-number">
                  {project.number}
                </span>

              </div>


              {/* CONTENT */}

              <div className="project-content">

                <span className="project-type">
                  {project.type}
                </span>

                <h3>
                  {project.title}
                </h3>

                <p className="project-description">
                  {project.description}
                </p>


                {/* TECHNOLOGIES */}

                <div className="technology-list">

                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}

                </div>


                {/* FOOTER */}

                <div className="project-footer">

                  <span className="view-project">
                    View Project
                  </span>

                  <span className="arrow">
                    ↗
                  </span>

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;