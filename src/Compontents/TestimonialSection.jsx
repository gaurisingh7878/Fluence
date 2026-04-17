import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useSwipeable } from "react-swipeable";
import AOS from "aos";
import "aos/dist/aos.css";

import bgCloud from "../assets/0001.png"; 

const testimonials = [
  {
    quote:
      "Fluence AI has revolutionized the way we process data. The seamless integration and advanced analytics tools have saved us .",
    name: "Sarah J.",
    role: "Data Analyst, TechCorp",
    img: "https://i.pravatar.cc/90?img=47",
  },
  {
    quote:
      "The automation features are next-level. Our workflow speed has doubled with almost zero manual work left.",
    name: "Michael R.",
    role: "Project Lead, SoftMatrix",
    img: "https://i.pravatar.cc/90?img=12",
  },
  {
    quote:
      "Super clean UI, amazing analytics and top-class accuracy. Exactly what our team needed.",
    name: "Emily W.",
    role: "CTO, VisionLabs",
    img: "https://i.pravatar.cc/90?img=22",
  },
];

const TestimonialSection = () => {
  const [index, setIndex] = useState(0);

  // ⭐ Auto Slide after every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // ⭐ Swipe Handlers
  const swipe = useSwipeable({
    onSwipedLeft: () => setIndex((prev) => (prev + 1) % testimonials.length),
    onSwipedRight: () =>
      setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length),
    trackMouse: true,
  });

  // ⭐ Init AOS
  useEffect(() => {
    AOS.init({ duration: 1200, easing: "ease-in-out", once: true });
  }, []);

  return (
    
    <section
      className="testimonial-section"
      style={{
        backgroundImage: `url(${bgCloud})`,
      }}
    >
      <div data-aos="fade-down" className="tag">
        WALL OF LOVE
      </div>

      <h2 data-aos="fade-up" className="heading">
        What they're Saying
      </h2>

      <div className="slider-container" {...swipe} data-aos="zoom-in">
        <div className="testimonial-card">
          <p className="quote">"{testimonials[index].quote}"</p>

          <div className="profile">
            <img
              src={testimonials[index].img}
              alt="profile"
              className="profile-img"
            />
            <div>
              <h4 className="name">{testimonials[index].name}</h4>
              <p className="role">{testimonials[index].role}</p>
            </div>
          </div>
        </div>

        <button className="arrow left" onClick={() => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}>
          <FaChevronLeft />
        </button>

        <button className="arrow right" onClick={() => setIndex((prev) => (prev + 1) % testimonials.length)}>
          <FaChevronRight />
        </button>
      </div>

      {/* Stats */}
      <div className="stats">
        <div data-aos="fade-up" data-aos-delay="100">
          <h3>100+</h3>
          <p>Businesses are Happy</p>
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <h3>5000+</h3>
          <p>Data-driven decisions</p>
        </div>

        <div data-aos="fade-up" data-aos-delay="300">
          <h3>98%</h3>
          <p>Customer Satisfied</p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
