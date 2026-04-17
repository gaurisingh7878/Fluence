import React from "react";


export default function FinalPage() {
  return (
    <>
      {/* ================= CTA SECTION ================= */}
      <section className="cta-section">
        <div className="cta-content">
          <span className="cta-badge">JOIN THE AI REVOLUTION</span>

          <h1 className="cta-title">
            Ready to start your AI <br /> journey with us?
          </h1>

          <div className="cta-buttons">
            <button className="btn-dark">Get Started</button>
            <button className="btn-light">Book a Demo</button>
          </div>
        </div>
      </section>

      {/* ================= FOOTER SECTION ================= */}
      <footer className="footer">
        <hr className="footer-line" />


        <div className="footer-bottom">
          <p>© 2025 Design & Developed by Amani</p>
          <p className="privacy">Privacy Policy</p>
        </div>

        <h1 className="footer-bg-text">Gurpreet Singh</h1>
      </footer>
    </>
  );
}
