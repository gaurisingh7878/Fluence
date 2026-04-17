import React, { useState } from "react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "What is Fluence AI?",
      answer:
        "Fluence AI is a powerful AI automation platform that helps teams streamline workflows and improve productivity.",
    },
    {
      question: "How do I get started?",
      answer:
        "You can start by signing up for a free account, exploring templates, and connecting your tools.",
    },
    {
      question: "Do you offer customer support?",
      answer:
        "Yes! We provide 24/7 dedicated support for all paid plans and community support for free users.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Absolutely. We use industry-standard encryption and do not store your private data without consent.",
    },
    {
      question: "Can I upgrade my plan later?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time from your account settings.",
    },
  ];

  return (
    
<div id="faq">
  

    <section className="faq-section">
      <h1 className="faq-title">Frequently Asked Questions</h1>
      <p className="faq-subtitle">
        Answers to the most common questions about our platform.
      </p>

      <div className="faq-container">
        {faqData.map((item, index) => (
          <div className="faq-item" key={index}>
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <h3>{item.question}</h3>
              <span className="faq-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </div>

            <div
              className={`faq-answer ${
                activeIndex === index ? "show" : ""
              }`}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}
