import React, { useState } from "react";
import navBg from "../assets/0001.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <nav
      className="navbar"
      style={{
        backgroundImage: `url(${navBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="nav-container">

        {/* LOGO */}
        <div className="nav-left">
          <div className="logo-box">
            <span className="logo-x">✕</span>
          </div>
          <h2 className="brand">Fluence AI</h2>
        </div>

        {/* HAMBURGER */}
        <div className="mobile-menu-icon" onClick={() => setOpen(!open)}>
          ☰
        </div>

        {/* BACKDROP */}
        {open && (
          <div className="mobile-backdrop" onClick={() => setOpen(false)}></div>
        )}

        {/* SIDE MENU */}
        <ul className={`nav-links ${open ? "open" : ""}`}>
          <li onClick={() => scrollToSection("home")}>Home</li>
          <li onClick={() => scrollToSection("features")}>Features</li>
          <li onClick={() => scrollToSection("pricing")}>Pricing</li>
          <li onClick={() => scrollToSection("faq")}>FAQ</li>
        </ul>

        {/* DESKTOP CONTACT BUTTON */}
        <button className="contact-btn">Contact</button>
      </div>
    </nav>
  );
};

export default Navbar;
