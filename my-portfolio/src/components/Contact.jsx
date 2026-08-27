import React, { useState } from "react";

import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import SendIcon from "@mui/icons-material/Send";

import "./contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = (e) => {

    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:yourmail@gmail.com?subject=${subject}&body=${body}`;

    setFormData({
      name: "",
      email: "",
      message: "",
    });

  };


  return (

    <section className="contact-section" id="contact">

      <div className="contact-container">

        {/* Heading */}

        <div className="contact-heading">

          <p className="contact-small-title">
            GET IN TOUCH
          </p>

          <h2>
            Let's <span>Connect</span>
          </h2>

          <p className="contact-description">
            Have a project idea, collaboration opportunity, or just want to
            say hello? Feel free to reach out.
          </p>

        </div>


        <div className="contact-content">

          {/* LEFT */}

          <div className="contact-info">

            <h3>
              Let's talk.
            </h3>

            <p>
              I'm always open to discussing new projects, creative ideas,
              or opportunities to be part of something interesting.
            </p>


            {/* Email */}

            <div className="contact-item">

              <div className="contact-icon">
                <EmailIcon />
              </div>

              <div>

                <h4>
                  Email
                </h4>

                <a href="mailto:yourmail@gmail.com">
                  vaishnavi62k@gmail.com
                </a>

              </div>

            </div>


            {/* Phone */}

            <div className="contact-item">

              <div className="contact-icon">
                <PhoneIcon />
              </div>

              <div>

                <h4>
                  Phone
                </h4>

                <a href="tel:+919876543210">
                  +91 9360738653
                </a>

              </div>

            </div>


            {/* Location */}

            <div className="contact-item">

              <div className="contact-icon">
                <LocationOnIcon />
              </div>

              <div>

                <h4>
                  Location
                </h4>

                <p>
                  India
                </p>

              </div>

            </div>


            {/* Social */}

            <div className="social-links">

              <a
                href="https://github.com/Vaishnavi-01k"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </a>https://github.com/Vaishnavi-01k

              <a
                href="https://www.linkedin.com/in/vaishnavi-k-7abab737b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>

            </div>

          </div>


          {/* RIGHT - FORM */}

          <div className="contact-form-container">

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="input-group">

                <label htmlFor="name">
                  Your Name
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="input-group">

                <label htmlFor="email">
                  Your Email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="input-group">

                <label htmlFor="message">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />

              </div>


              <button
                type="submit"
                className="send-button"
              >
                Send Message

                <SendIcon />

              </button>

            </form>

          </div>

        </div>

      </div>

    </section>

  );
}

export default Contact;