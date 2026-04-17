import React from "react";


import stepImg from "../assets/stepImage.png";
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";

const ProcessSection = () => {
  return (
    <section className="process-section">
      <div className="process-container">

        {/* LEFT CONTENT */}
        <div className="process-left">
          <span className="badge">HOW IT WORKS</span>

          <h2>A Simple 3-Step Process</h2>
          <p>
            Get started quickly and effortlessly with Fluence AI’s streamlined 
            3-step process designed to optimize your data workflow.
          </p>

          <div className="btn-group">
            <button className="primary-btn">Get Started</button>
            <button className="light-btn">Book a Demo</button>
          </div>
        </div>

        {/* RIGHT IMAGE CARD */}
        <div className="process-right">
          <img src={stepImg} alt="process" className="process-img" />

          <div className="process-badge">
            <span className="dot"></span>
            AI Analysis Complete
          </div>
        </div>
      </div>

      {/* 3 STEPS */}
      <div className="steps-row">
        <div className="step-card">
          <img src={icon1} className="step-icon" alt="icon" />
          <h3>Connect Your Data</h3>
          <p>Effortlessly integrate data from various sources into a unified system.</p>
        </div>

        <div className="step-card">
          <img src={icon2} className="step-icon" alt="icon" />
          <h3>Analyze and Optimize</h3>
          <p>Use AI to uncover valuable insights and improve performance.</p>
        </div>

        <div className="step-card">
          <img src={icon3} className="step-icon" alt="icon" />
          <h3>Let AI Work</h3>
          <p>Streamline tasks and enhance productivity with AI.</p>
        </div>
      </div>

    </section>
  );
};

export default ProcessSection;
