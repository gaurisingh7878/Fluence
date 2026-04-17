import React, { useEffect, useRef, useState } from "react";
import logo from "../assets/cube1.png";
import bgImage from "../assets/0001.png";

export default function RequestDemoSection() {
  const titleRef = useRef(null);
  const leftIconRef = useRef(null);
  const rightIconRef = useRef(null);

  const [glowIntensity, setGlowIntensity] = useState(0); // 0 = off, 1 = glow

  useEffect(() => {
    const title = titleRef.current;
    const leftIcon = leftIconRef.current;
    const rightIcon = rightIconRef.current;

    let lastScrollY = window.scrollY;

    const activateGlow = () => {
      setGlowIntensity(1);

      // remove glow after 300ms inactivity
      clearTimeout(window.glowTimeout);
      window.glowTimeout = setTimeout(() => {
        setGlowIntensity(0);
      }, 300);
    };

    // Scroll logic + glow
    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastScrollY;

      if (scrollingDown) {
        title.style.transform = "translateX(-150px)";
        leftIcon.style.transform = "translateX(-120px)";
        rightIcon.style.transform = "translateX(-80px)";
      } else {
        title.style.transform = "translateX(150px)";
        leftIcon.style.transform = "translateX(80px)";
        rightIcon.style.transform = "translateX(120px)";
      }

      activateGlow(); // glow on scroll

      lastScrollY = currentY <= 0 ? 0 : currentY;
    };

    // Mouse move पर glow
    const handleMouseMove = () => {
      activateGlow();
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      className="request-demo-section"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div ref={leftIconRef} className="side-icon left-icon"></div>

      <h1
        ref={titleRef}
        className={`demo-title ${glowIntensity === 1 ? "glow-on" : "glow-off"}`}
      >
        Request a demo
      </h1>

      <div ref={rightIconRef} className="side-icon right-icon">
        <img src={logo} alt="logo" />
      </div>
    </section>
  );
}
