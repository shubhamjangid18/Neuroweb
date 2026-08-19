import { useState } from 'react';
import './FAQ.css';
import useScrollReveal from '../../hooks/useScrollReveal';

const faqs = [
  {
    question: 'How long does recovery from neuro-paralysis usually take?',
    answer: 'It depends on the cause and severity. Facial paralysis often improves within weeks to a few months, while stroke or spinal cord related paralysis can take longer with structured rehabilitation.',
  },
  {
    question: 'Do I need a referral to book a consultation?',
    answer: 'No referral is required. You can book a consultation directly, and we will guide you through the diagnostic process from there.',
  },
  {
    question: 'Will my movement fully recover?',
    answer: 'Recovery varies by condition and how early treatment begins. Many patients regain significant or full function, especially with prompt diagnosis and consistent therapy.',
  },
  {
    question: 'What does the first appointment involve?',
    answer: 'Your first visit includes a full neurological assessment, a review of your medical history, and a discussion of a personalised treatment plan.',
  },
  {
    question: 'Is treatment covered by insurance?',
    answer: 'Coverage varies by provider and plan. Our front desk team can help verify your insurance details before your first appointment.',
  },
  {
    question: 'Can children be treated here?',
    answer: "Yes, we treat pediatric conditions including cerebral palsy and Erb's palsy, with treatment plans adjusted as the child grows.",
  },
  {
    question: 'How often will I need therapy sessions?',
    answer: 'Frequency depends on your condition and treatment plan — typically two to three sessions per week during active recovery, tapering as you improve.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const revealRef = useScrollReveal();

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section faq-section">
      <div className="faq-container" ref={revealRef}>
        <div className="faq-intro">
          <span className="faq-eyebrow">
            <span className="faq-eyebrow-icon">+</span>
            Frequently asked questions
          </span>

          <h2 className="faq-title">
            Frequently asked<br />
            <span className="faq-title-accent">questions</span>
          </h2>

          <p className="faq-subtitle">
            Straightforward answers about treatment, appointments, and what to
            expect from care — no jargon, no guesswork.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}
                key={item.question}
              >
                <button
                  className="faq-question"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon-btn" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.5 5L7 9.5L11.5 5"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <div className="faq-answer-wrap">
                  <p className="faq-answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}