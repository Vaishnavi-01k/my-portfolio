import "./Skills.css";

import CodeIcon from "@mui/icons-material/Code";
import LanguageIcon from "@mui/icons-material/Language";
import DataObjectIcon from "@mui/icons-material/DataObject";
import StorageIcon from "@mui/icons-material/Storage";
import TerminalIcon from "@mui/icons-material/Terminal";
import PsychologyIcon from "@mui/icons-material/Psychology";
import WebIcon from "@mui/icons-material/Web";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

function Skills() {
  const frontendSkills = [
    {
      name: "HTML5",
      icon: <LanguageIcon />,
    },
    {
      name: "CSS3",
      icon: <WebIcon />,
    },
    {
      name: "JavaScript",
      icon: <DataObjectIcon />,
    },
    {
      name: "React.js",
      icon: <CodeIcon />,
    },
    {
      name: "Vite",
      icon: <AutoAwesomeIcon />,
    },
  ];

  const programmingSkills = [
    {
      name: "C",
      icon: <TerminalIcon />,
    },
    {
      name: "Java",
      icon: <CodeIcon />,
    },
    {
      name: "Python",
      icon: <PsychologyIcon />,
    },
  ];

  const learningSkills = [
    {
      name: "Node.js",
      icon: <TerminalIcon />,
    },
    {
      name: "Express.js",
      icon: <CodeIcon />,
    },
    {
      name: "MongoDB",
      icon: <StorageIcon />,
    },
  ];

  return (
    <section className="skills" id="skills">

      {/* Section Heading */}
      <div className="section-heading">
        <p>MY TECHNOLOGIES</p>

        <h2>
          Skills<span>.</span>
        </h2>
      </div>


      <div className="skills-container">

        {/* ================= FRONTEND ================= */}

        <div className="skill-card frontend-card">

          <span className="skill-number">01</span>

          <div className="skill-title">
            <div className="skill-main-icon">
              <WebIcon />
            </div>

            <h3>Frontend Development</h3>
          </div>

          <p>
            Technologies I'm using to create modern,
            responsive and interactive web experiences.
          </p>

          <div className="skill-list">

            {frontendSkills.map((skill) => (
              <span
                key={skill.name}
                className="skill-tag"
              >
                <span className="skill-tag-icon">
                  {skill.icon}
                </span>

                {skill.name}
              </span>
            ))}

          </div>

        </div>


        {/* ================= PROGRAMMING ================= */}

        <div className="skill-card">

          <span className="skill-number">02</span>

          <div className="skill-title">

            <div className="skill-main-icon">
              <CodeIcon />
            </div>

            <h3>Programming</h3>

          </div>

          <p>
            Programming languages I have learned
            through my academic and personal learning.
          </p>

          <div className="skill-list">

            {programmingSkills.map((skill) => (
              <span
                key={skill.name}
                className="skill-tag"
              >
                <span className="skill-tag-icon">
                  {skill.icon}
                </span>

                {skill.name}
              </span>
            ))}

          </div>

        </div>


        {/* ================= CURRENTLY LEARNING ================= */}

        <div className="skill-card learning-card">

          <span className="skill-number">03</span>

          <div className="skill-title">

            <div className="skill-main-icon learning-icon">
              <PsychologyIcon />
            </div>

            <h3>Currently Learning</h3>

          </div>

          <p>
            Technologies I'm currently exploring
            as I build my MERN stack foundation.
          </p>

          <div className="skill-list">

            {learningSkills.map((skill) => (
              <span
                key={skill.name}
                className="skill-tag"
              >
                <span className="skill-tag-icon">
                  {skill.icon}
                </span>

                {skill.name}
              </span>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;