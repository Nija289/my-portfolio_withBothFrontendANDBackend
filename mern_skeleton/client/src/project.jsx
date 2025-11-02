// src/project.jsx
import React from "react";
import project1 from "./assets/project1.jpg";
import project2 from "./assets/project2.jpg";
import project3 from "./assets/project3.jpg";

/**
 * Projects page component.
 * Displays featured projects with images and descriptions.
 */
export default function Project() {
  return (
    <section className="projects">
      <h2>My Projects</h2>

      <div className="project-list">
        <div className="project-card">
          <img src={project1} alt="Project 1" />
          <h3>Portfolio Website</h3>
          <p>
            A personal portfolio built with React and Vite. I designed and developed the entire site to showcase my skills and projects.
          </p>
        </div>

        <div className="project-card">
          <img src={project2} alt="Project 2" />
          <h3>MCQ Application</h3>
          <p>
            Use Java to create a simple MCQ application.
          </p>
        </div>

        <div className="project-card">
          <img src={project3} alt="Project 3" />
          <h3>Lotto Application</h3>
          <p>
            Using Java to create a simple lotto application.
          </p>
        </div>
      </div>
    </section>
  );
}
