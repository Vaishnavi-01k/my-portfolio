import React from "react";
import "./LearningJourney.css";

import SchoolIcon from "@mui/icons-material/School";
import CodeIcon from "@mui/icons-material/Code";
import PsychologyIcon from "@mui/icons-material/Psychology";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

function LearningJourney() {
  const learning = [
    {
      number: "01",
      icon: <SchoolIcon />,
      title: "Academic Foundation",
      text:
        "Building a strong foundation in computer science through my M.Tech CSE learning, with a focus on programming, databases, operating systems, and computer architecture.",
    },

    {
      number: "02",
      icon: <CodeIcon />,
      title: "Web Development",
      text:
        "Developing my skills in frontend and backend technologies while learning how to design and build modern, responsive web applications.",
    },

    {
      number: "03",
      icon: <PsychologyIcon />,
      title: "AI & Emerging Technologies",
      text:
        "Exploring artificial intelligence, machine learning, predictive systems, and intelligent applications through academic and personal projects.",
    },

    {
      number: "04",
      icon: <RocketLaunchIcon />,
      title: "Building & Exploring",
      text:
        "Turning ideas into practical projects and continuously experimenting with new technologies to grow as a software engineer.",
    },
  ];

  return (
    <section className="learning-section" id="learning">

      <div className="learning-container">

        {/* Heading */}
        <div className="learning-heading">

          <p className="learning-small-title">
            MY PATH
          </p>

          <h2>
            Learning <span>Journey</span>
          </h2>

          <p className="learning-description">
            My journey is about continuously learning, building,
            experimenting, and turning knowledge into practical
            experiences.
          </p>

        </div>


        {/* learning Cards */}
        <div className="learning-grid">

          {learning.map((item) => (

            <div
              className="learning-card"
              key={item.number}
            >

              <span className="learning-number">
                {item.number}
              </span>

              <div className="learning-icon">
                {item.icon}
              </div>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default LearningJourney;