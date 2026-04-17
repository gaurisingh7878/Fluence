import React from "react";
import boximges from "../assets/grid-box.png"

const BenefitsSection = () => {
  return (
    <section className="benefits-section">
      <div className="top-content">
        <button className="tag-btn">KEY BENEFITS</button>

        <h2 className="title">Why Choose Fluence AI</h2>

        <p className="subtitle">
          Fluence AI offers powerful benefits that help you save time, improve
          decision-making, and scale your data operations effortlessly.
        </p>
      </div>

      <div className="box-wrapper">

        {/* LEFT SIDE */}
        <div className="left">
          <div className="benefit-item">
            <div className="icon">✔</div>
            <div>
              <h3>Increased Efficiency</h3>
              <p>Automate tasks and reduce manual workloads</p>
            </div>
          </div>

          <div className="benefit-item">
            <div className="icon">✔</div>
            <div>
              <h3>Scalable Solutions</h3>
              <p>Easily grow with the demands of your data</p>
            </div>
          </div>

          <div className="benefit-item">
            <div className="icon">✔</div>
            <div>
              <h3>Faster Decision-Making</h3>
              <p>Leverage real-time insights for quicker choices</p>
            </div>
          </div>
        </div>

        {/* CENTER BOX */}
        <div className="center-box">
          <div className="center-inner">
            <h3>Team Collaboration</h3>

            <div className="grid-box">
              <img
                src={boximges}
                alt="team"
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          <div className="benefit-item">
            <div className="icon">✔</div>
            <div>
              <h3>Enhanced Collaboration</h3>
              <p>Streamline workflows with team-friendly features</p>
            </div>
          </div>

          <div className="benefit-item">
            <div className="icon">✔</div>
            <div>
              <h3>Data Security</h3>
              <p>Safeguard your data with top-tier encryption</p>
            </div>
          </div>

          <div className="benefit-item">
            <div className="icon">✔</div>
            <div>
              <h3>Continuous Improvement</h3>
              <p>Let AI adapt and improve with evolving data</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BenefitsSection;
