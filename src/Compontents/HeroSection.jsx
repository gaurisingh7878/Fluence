import React from "react";

import clouds from "../assets/0001.png";
import cubeLeft from "../assets/cube1.png";
import cubeRight from "../assets/cube22.png";
import avatar1 from "../assets/avatar1.png";

import chatBg from "../assets/cube2.png";

export default function HeroSection() {
  return (
    <div id="home">
  

    <section
      className="hero"
      style={{ backgroundImage: `url(${clouds})` }}
      aria-label="Hero — The AI-powered Customer Service Platform"
    >
      {/* HERO CONTENT */}
      <div className="hero-inner">
        <span className="hero-badge">✦ BUSINESS & SOLUTION</span>

        <h1 className="hero-title">
          The AI-powered Customer
          <br />
          Service Platform
        </h1>

        <p className="hero-desc">
          Fluence AI helps you connect, manage, and optimize your AI tools
          effortlessly. Unlock powerful insights and automate complex processes
          with ease.
        </p>

        <div className="hero-cta">
          <button className="fluence-btn" alt="Get Started">
            <i>G</i>
            <i>e</i>
            <i>t</i>
            <i>&nbsp;</i>
            <i>S</i>
            <i>t</i>
            <i>a</i>
            <i>r</i>
            <i>t</i>
            <i>e</i>
            <i>d</i>
          </button>

          <button className="fluence-btn" alt="Get Started">
            <i>G</i>
            <i>e</i>
            <i>t</i>
            <i>&nbsp;</i>
            <i>S</i>
            <i>t</i>
            <i>a</i>
            <i>r</i>
            <i>t</i>
            <i>e</i>
            <i>d</i>
          </button>
        </div>
      </div>

      {/* CHAT SECTION */}
      <section className="chat-wrapper">
        <div
          className="box-1"
          style={{
            backgroundImage: `url(${chatBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Floating Cubes */}
          <img src={cubeLeft} alt="" className="cube cube-left" />
          <img src={cubeRight} alt="" className="cube cube-right" />

          {/* CHAT CONTAINER */}
          <div className="chat-container">
            <div className="chat4">
              <div className="chat-bubble bubble-right">
                <p>
                  Hey, I need help sending out a campaign to all new subscribers.
                  Can you set that up?
                </p>
                <img src={avatar1} alt="user" className="avatar" />
              </div>

              <div className="chat-bubble bubble-left">
                <span className="close-btn">✕</span>
                <p>
                  Of course! I’ll prepare a personalized campaign for your new subscribers.
                  Would you like me to schedule it now or review it first?
                </p>
              </div>

              <div className="chat-bubble bubble-right small">
                <p>Yes, You can schedule it.</p>
                <img src={avatar1} alt="user" className="avatar" />
              </div>
            </div>

           {/* INPUT FIELD */}
<div className="input-glass">

  {/* TOP ROW BUTTONS */}
  <div className="top-row">

    {/* GPT SELECT */}
    <button className="top-btn">
      <span className="icon">⚙</span>
      GPT 4.5 ▼
    </button>

    {/* SEARCH BUTTON */}
    <button className="top-btn">
      <span className="globe-icon">🌐</span>
      Search
    </button>

  </div>

 {/* INPUT FIELD WITH REAL INPUT */}
<div className="input-field">
  <input
    type="text"
    className="ai-input"
    placeholder="Ask anything..."
  />
</div>


  {/* ACTION CHIPS */}
  <div className="actions">
    <span className="chip">✦ Create Workflow</span>
    <span className="chip">✦ Setup Bot</span>
    <span className="chip">✦ Schedule Message</span>
  </div>

  {/* SEND BUTTON */}
  <button className="send-btn-new">➤</button>

</div>


          </div>
        </div>
      </section>
    </section>
    </div>
  );
}
