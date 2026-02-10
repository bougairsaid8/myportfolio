import React from "react";
import "./Home.css";
import image from "../../assets/me1.png";

function Home() {
  return (
    <section className="home" id="home">
      <div className="social-side">
        <a href="#"><i className="fa-brands fa-github"></i></a>
        <a href="#"><i className="fa-solid fa-at"></i></a>
        <a href="#"><i className="fa-brands fa-instagram"></i></a>
      </div>

      <div className="center-content">
        <div className="image-area">
          <div className="back-shape"></div>
          <img src={image} alt="Said Bougair" className="profile-img" />
        </div>

        <div className="text-area">
          <h1 className="main-name">Said Bougair</h1>
          <p className="job-title">Full-Stack Developer // Product Designer</p>
        </div>
      </div>

      <div className="right-decoration">
        <div className="scroll-indicator">
          <p>SCROLL DOWN</p>
          <i className="fa-solid fa-arrow-down-long"></i>
        </div>
      </div>
    </section>
  );
}

export default Home;
