import React, { useEffect } from "react";

import imgMapping from "../assets/dataMapping.png";
import analyticsImg from "../assets/analyticsCard.png";
import workflowImg from "../assets/workflow.png";

export default function IntegrationSection() {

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
      { threshold: 0.4 }
    );

    cards.forEach((card) => observer.observe(card));
  }, []);

  return (
    <section className="integration-wrapper">
      
      {/* TOP */}
      <div className="integration-top">
        <span className="badge-top">PRODUCT OVERVIEW</span>
        <h2 className="integration-title">
          Explore the Power of <br /> Fluence AI
        </h2>
        <p className="integration-subtext">
          Discover how Fluence AI transforms raw data into actionable insights.
        </p>
      </div>

      {/* CARD 1 */}
      <div className="integration-box fade-card">
        <div className="integration-left">
          <h3 className="integration-heading">Seamless Data Integration</h3>
          <p className="integration-para">
            Connect effortlessly with diverse data sources.
          </p>
          <ul className="integration-list">
            <li>📊 Unified Data Connections</li>
            <li>🔄 Real-Time Data Syncing</li>
            <li>🔗 Flexible API Integrations</li>
          </ul>
        </div>

        <div className="integration-right">
          <div className="image-box">
            <img src={imgMapping} alt="" />
          </div>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="analytics-box fade-card">
        <div className="analytics-left">
          <div className="image-box">
            <img src={analyticsImg} alt="" />
          </div>
        </div>

        <div className="analytics-right">
          <h2 className="analytics-title">Advanced AI Analytics</h2>
          <p className="analytics-desc">
            Predict future trends with confidence.
          </p>
          <ul className="analytics-list">
            <li>📈 Trend Forecasting</li>
            <li>⌛ Insightful Dashboards</li>
            <li>🤖 AI Metrics</li>
          </ul>
        </div>
      </div>

      {/* CARD 3 */}
      <div className="automation-card fade-card">
        <div className="automation-left">
          <h2 className="automation-title">Automation Workflow Engine</h2>
          <p className="automation-copy">
            Automate and optimize workflows.
          </p>
          <ul className="automation-list">
            <li><span className="icon-wrap icon-purple" /> Workflow Automation</li>
            <li><span className="icon-wrap icon-blue" /> Task Optimization</li>
            <li><span className="icon-wrap icon-pink" /> Trigger Functions</li>
          </ul>
        </div>

        <div className="automation-right">
          <div className="image-frame">
            <img src={workflowImg} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
