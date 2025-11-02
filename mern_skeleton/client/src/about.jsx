// src/about.jsx
import React from "react";
import profilePic from "./assets/profile.jpg"; // Ensure this image exists in src/assets

/**
 * About Me page component.
 * Displays name, photo, bio, and resume link.
 */
export default function About() {
  return (
    <section className="about">
      <h2>About Me</h2>

      {/* Profile Image and Bio */}
      <div className="about-content">
        <img src={profilePic} alt="Nijanthan Saravanapavan" className="profile-pic" />
        <div className="bio">
          <h3>Nijanthan Saravanapavan</h3>
          <p>
            I'm a dedicated and creative developer with a passion for building
            intuitive and impactful digital experiences. I specialize in web development
            and enjoy solving complex problems through clean and efficient code.
          </p>

          {/* Resume Link from public folder */}
          <a href="/Nijanthan_Resume.pdf" target="_blank" rel="noopener noreferrer">
            View Resume
          </a>
        </div>
      </div>
    </section>
  );
}
