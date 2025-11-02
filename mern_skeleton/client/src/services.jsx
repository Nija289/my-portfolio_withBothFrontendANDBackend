// src/services.jsx
import React from "react";
import logo from "./assets/logo.jpg";

export default function Services() {
  return (
    <section className="services-section">
      <div className="services-content-wrapper">
        {/* Left: Logo */}
        <div className="services-logo">
          <img src={logo} alt="Logo" className="profile-pic" />
        </div>

        {/* Right: Services List */}
        <div className="services-list-content">
          <h2>My Services</h2>

          <ul className="service-list">
            <li>
              <h3>Web Development</h3>
              <p>
                Building responsive and modern websites using HTML, CSS,
                JavaScript, and React.
              </p>
            </li>
            <li>
              <h3>Mobile App Development</h3>
              <p>
                Creating cross-platform mobile apps using React Native and
                Flutter.
              </p>
            </li>
            <li>
              <h3>Backend Development</h3>
              <p>
                Developing RESTful APIs and server-side logic using Node.js and
                Express.
              </p>
            </li>
            <li>
              <h3>UI/UX Design</h3>
              <p>Designing user-friendly interfaces and experiences with Figma and Adobe XD.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
