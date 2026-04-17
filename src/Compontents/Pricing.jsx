import React from "react";

const Pricing = () => {
  return (<div id="pricing">
  

    <div className="pricing-section-container">
      <h3 className="pricing-tag">PRICING</h3>
      <h1 className="pricing-title">Simple, Flexible Pricing</h1>
      <p className="pricing-subtitle">
        Pricing plans for businesses at every stage of growth.
      </p>

      <div className="pricing-toggle">
        <button className="active">Monthly</button>
        <button>Yearly</button>
      </div>

      <div className="pricing-card-wrapper">
        
        {/* Starter */}
        <div className="pricing-card">
          <h3 className="pricing-card-title">Starter</h3>
          <p className="pricing-card-desc">Get started with Fluence AI at no cost</p>
          <h1 className="pricing-price">Free</h1>
          <button className="pricing-btn-dark">Get Started</button>
          <ul className="pricing-features">
            <li>400 AI credits at signup</li>
            <li>20,000 AI token inputs</li>
            <li>Calendar integration & syncing</li>
            <li>Guest sharing and links</li>
          </ul>
        </div>

        {/* Plus */}
        <div className="pricing-card pricing-card-active">
          <h3 className="pricing-card-title">
            Plus <span className="pricing-popular-badge">Popular</span>
          </h3>
          <p className="pricing-card-desc">Unlock more powerful features</p>
          <h1 className="pricing-price">
            $22 <span>/month, per user</span>
          </h1>
          <button className="pricing-btn-dark">Get Started</button>
          <ul className="pricing-features">
            <li>Unlimited AI credits</li>
            <li>50,000 AI token inputs</li>
            <li>Calendar integration & syncing</li>
            <li>Guest sharing and links</li>
          </ul>
        </div>

        {/* Pro */}
        <div className="pricing-card">
          <h3 className="pricing-card-title">Pro</h3>
          <p className="pricing-card-desc">Take your business to the next level</p>
          <h1 className="pricing-price">
            $69 <span>/month, per user</span>
          </h1>
          <button className="pricing-btn-dark">Get Started</button>
          <ul className="pricing-features">
            <li>Unlimited AI creation</li>
            <li>100,000 AI token inputs</li>
            <li>Calendar integration & syncing</li>
            <li>Guest sharing and links</li>
          </ul>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Pricing;
