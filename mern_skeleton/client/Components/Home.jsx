// client/Components/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import profilePic from "../src/assets/logo.jpg";

const Home = () => {
  return (
    <section className="home-section">
      <div className="home-wrapper">
        {/* Left: Logo Image */}
        <div className="home-image">
          <img
            src={profilePic}
            alt="Nijanthan Saravanapavan"
            className="profile-pic"
          />
        </div>

        {/* Right: Text Content */}
        <div className="home-text">
          <h1>Welcome to My Portfolio</h1>
          <p>
            Hi, I'm Nijanthan Saravanapavan. I’m a passionate developer who
            builds web apps and digital experiences.
          </p>

          <section className="home-mission">
            <p>
              <strong>Mission:</strong> To create software solutions that are
              simple, effective, and user-friendly.
            </p>
          </section>

          <div className="home-cta">
            <Link to="/about" className="btn">
              About Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
