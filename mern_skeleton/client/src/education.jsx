// src/education.jsx
import React from "react";


export default function Education() {
  return (
    <section className="education-section">
      <h2 className="section-title">Education & Qualifications</h2>

      <div className="education-item">
        <h3 className="education-title">Diploma in Software Engineering Technology</h3>
        <p className="education-institution">Centennial College, Toronto, ON</p>
        <p className="education-date">Expected Graduation: 2026</p>
        <ul className="education-details">
          <li>Focused on full-stack web development</li>
          <li>Courses in JavaScript, React, Node.js, and databases</li>
        </ul>
      </div>

      <div className="education-item">
        <h3 className="education-title">High School Diploma</h3>
        <p className="education-institution">Kokuvil Hindu College</p>
        <p className="education-date">Graduated: 2022</p>
        <ul className="education-details">
          <li>Strong foundation in mathematics and computer science</li>
        </ul>
      </div>
    </section>
  );
}
