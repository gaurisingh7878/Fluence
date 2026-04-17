import React, { useEffect } from "react";

import img1 from "../assets/feature1.png";
import img2 from "../assets/feature2.png";

import imgMap from "../assets/dataMap.png";
import imgPredict from "../assets/predict.png";

export default function FeaturesSection() {

  useEffect(() => {
    const cards = document.querySelectorAll(".fade-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active-card");
          } else {
            entry.target.classList.remove("active-card");
          }
        });
      },
      { threshold: 0.45 }
    );

    cards.forEach((card) => observer.observe(card));
  }, []);

  return (
    <div id="features">
 

    <section  className="features-section">

      {/* Badge */}
      <div className="feat-badge">BUSINESS & SOLUTION</div>

      {/* Title */}
      <h1 className="feat-title">
        The AI-powered customer <br /> service platform
      </h1>

      {/* Description */}
      <p className="feat-desc">
        Fluence AI helps you connect, manage, and optimize your AI tools effortlessly.
        Unlock powerful insights and automate complex processes with ease.
      </p>

      {/* FIRST 2 CARDS */}
      <div className="features-grid">
        
        <div className="feature-card fade-card">
          <img src={img1} className="feat-img" alt="Feature 1" />
          <h3 className="feat-heading">Adaptive Learning</h3>
          <p className="feat-text">
            AI that evolves with your data, continuously improving performance.
          </p>
        </div>

        <div className="feature-card fade-card">
          <img src={img2} className="feat-img" alt="Feature 2" />
          <h3 className="feat-heading">Smart Automation</h3>
          <p className="feat-text">
            Empowering you with AI-driven workflows to enhance productivity.
          </p>
        </div>

      </div>

      {/* SECOND 2 CARDS */}
      <section className="features2-section">
        <div className="features2-grid">

          <div className="feature2-card fade-card">
            <img src={imgMap} alt="Data Mapping" className="feature2-img" />
            <h3 className="feature2-title">Data Mapping</h3>
            <p className="feature2-text">
              Visualize and organize datasets effortlessly for better decisions.
            </p>
          </div>

          <div className="feature2-card fade-card">
            <img src={imgPredict} alt="Predictive Analytics" className="feature2-img" />
            <h3 className="feature2-title">Predictive Analytics</h3>
            <p className="feature2-text">
              Harness advanced models to forecast and uncover insights.
            </p>
          </div>

        </div>
      </section>

    </section>
    </div>
  );
}
