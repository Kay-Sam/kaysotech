"use client";

import Image from "next/image";
import { useState } from "react";

const interestFormUrl = "https://forms.gle/3zcET1VrZ6SpXZ1w9";
const whatsappUrl = "https://wa.me/2347053088651";

const courses = [
  {
    name: "Frontend Development",
    duration: "3 months",
    summary: "Build modern, responsive websites people can use.",
    image: "/assets/img/webp/frontend dev.webp",
    imageAlt: "HTML, CSS, and JavaScript symbols around a web page illustration",
    icon: "bi-window",
    topics: [
      "How websites work",
      "VS Code and terminal basics",
      "HTML5 and semantic markup",
      "CSS3",
      "Flexbox and Grid",
      "Responsive design",
      "JavaScript fundamentals: DOM, events, fetch, and ES6+",
      "React: components, props, state, hooks, and routing",
      "Git and GitHub",
      "Debugging",
      "Deploying a live site",
    ],
    project: "A portfolio or business website.",
  },
  {
    name: "Backend Development",
    duration: "3 months",
    summary: "Learn how websites work behind the scenes and build APIs.",
    image: "/assets/img/webp/backend.webp",
    imageAlt: "A developer working with code on a computer",
    icon: "bi-database",
    topics: [
      "How the web works: HTTP, requests, and responses",
      "Python fundamentals",
      "Django: models, views, templates, and admin",
      "Databases and SQL basics",
      "REST APIs with Django REST Framework",
      "User authentication",
      "Basic web security",
      "Git and GitHub",
      "Debugging",
      "How a backend connects to a frontend",
    ],
    project: "A working API that a frontend can use.",
  },
  {
    name: "Fullstack Development",
    duration: "4 months",
    summary: "Go from zero to building and launching a complete website.",
    image: "/assets/img/webp/fullstack.webp",
    imageAlt: "A developer working on a web project across a monitor and laptop",
    icon: "bi-code-slash",
    topics: [
      "Frontend and Backend: HTML, CSS, JavaScript, React, Python, Django, REST APIs, and Git",
      "Connecting React to a Django API",
      "Authentication across frontend and backend",
      "Basic web security",
      "Deploying to a live server with a domain",
    ],
    project: "A full production website.",
  },
];

const faqs = [
  {
    question: "Do I need prior coding experience?",
    answer: "No. The courses are beginner-friendly and start with the basics.",
  },
  {
    question: "Do I need a laptop?",
    answer:
      "Yes, a laptop is recommended. Minimum specifications: [PLACEHOLDER].",
  },
  {
    question: "How do payments work?",
    answer:
      "Pricing is shared after you register interest or chat with us on WhatsApp. Instalment options are available.",
  },
  {
    question: "How long is each course?",
    answer:
      "Frontend and Backend take 3 months, and Fullstack takes 4 months. Each has 3 live sessions per week.",
  },
  {
    question: "Do I get a certificate?",
    answer:
      "Yes. You will receive a Certificate of Completion from Kaysotech, plus a real project for your portfolio.",
  },
  {
    question: "Can I take private classes?",
    answer:
      "Yes. One-on-one and physical classes are available on request.",
  },
];

const benefits = [
  { icon: "bi-lightning-charge", label: "Hands-on projects" },
  { icon: "bi-easel", label: "Practical teaching" },
  { icon: "bi-award", label: "Certificate of Completion" },
  { icon: "bi-chat-heart", label: "Support after training" },
];

export default function TrainingContent() {
  const [expandedCourses, setExpandedCourses] = useState<string[]>([]);

  function toggleCourse(courseName: string) {
    setExpandedCourses((expanded) =>
      expanded.includes(courseName)
        ? expanded.filter((name) => name !== courseName)
        : [...expanded, courseName],
    );
  }

  return (
    <div className="training-page">
      <section className="training-hero">
        <div className="container training-hero__inner">
          <div className="training-hero__content">
            <p className="training-eyebrow">
              <span aria-hidden="true" className="bi bi-stars" /> Beginner-friendly
              live online classes
            </p>
            <h1>Learn Web Development. Build Real Projects.</h1>
            <p className="training-hero__intro">
              A practical, beginner-friendly route into web development. No
              prior coding experience needed.
            </p>
            <div className="training-actions">
              <a
                className="training-button training-button--primary"
                href={interestFormUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register Now
                <span aria-hidden="true" className="bi bi-arrow-up-right" />
              </a>
              <a
                className="training-button training-button--light"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span aria-hidden="true" className="bi bi-whatsapp" />
                Chat on WhatsApp
              </a>
            </div>
            <p className="training-hero__note">
              <span aria-hidden="true" className="bi bi-check-circle-fill" />
              Start from the basics, learn by doing.
            </p>
          </div>
          <div className="training-hero__visual">
            <Image
              src="/assets/img/webp/training.webp"
              alt="A learner exploring web development on a computer"
              width={1000}
              height={667}
              priority
              sizes="(max-width: 767px) 100vw, 46vw"
            />
            <div className="training-hero__badge">
              <span aria-hidden="true" className="bi bi-code-square" />
              <span>Learn it. Build it. Launch it.</span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="training-section training-courses"
        aria-labelledby="courses-heading"
      >
        <div className="container">
          <div className="training-section__heading">
            <p className="training-eyebrow">Choose your starting point</p>
            <h2 id="courses-heading">Find the course for you</h2>
            <p>
              Learn at a steady pace with live classes, clear guidance, and
              practical projects.
            </p>
          </div>

          <div className="training-course-grid">
            {courses.map((course, index) => {
              const isExpanded = expandedCourses.includes(course.name);
              const detailsId = `course-details-${index}`;

              return (
                <article className="training-course-card" key={course.name}>
                  <div className="training-course-card__image">
                    <Image
                      src={course.image}
                      alt={course.imageAlt}
                      width={960}
                      height={600}
                      sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                    />
                    <span className="training-level">Beginner</span>
                  </div>
                  <div className="training-course-card__body">
                    <div className="training-course-card__title">
                      <span className="training-course-card__icon" aria-hidden="true">
                        <i className={`bi ${course.icon}`} />
                      </span>
                      <h3>{course.name}</h3>
                    </div>
                    <p className="training-course-card__summary">{course.summary}</p>
                    <dl className="training-course-meta">
                      <div>
                        <dt>
                          <span aria-hidden="true" className="bi bi-calendar3" />
                          Duration
                        </dt>
                        <dd>{course.duration}</dd>
                      </div>
                      <div>
                        <dt>
                          <span aria-hidden="true" className="bi bi-camera-video" />
                          Schedule
                        </dt>
                        <dd>3 live sessions per week</dd>
                      </div>
                    </dl>
                    <p className="training-course-card__pricing">
                      Pricing shared after a quick chat. Instalment options
                      available.
                    </p>
                    <div className="training-course-card__actions">
                      <button
                        className="training-button training-button--outline"
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={detailsId}
                        onClick={() => toggleCourse(course.name)}
                      >
                        {isExpanded ? "Hide details" : "Get started"}
                        <span
                          aria-hidden="true"
                          className={`bi ${isExpanded ? "bi-chevron-up" : "bi-chevron-down"}`}
                        />
                      </button>
                      <a
                        className="training-button training-button--primary"
                        href={interestFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Register
                      </a>
                    </div>
                    {isExpanded && (
                      <div className="training-course-details" id={detailsId}>
                        <h4>What you&apos;ll learn</h4>
                        <ul>
                          {course.topics.map((topic) => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                        <p>
                          <strong>Final project:</strong> {course.project}
                        </p>
                        <p>
                          <strong>By the end:</strong> a GitHub profile and a
                          portfolio piece.
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="training-advanced">
            Advanced tracks are available for graduates.{" "}
            <a href={interestFormUrl} target="_blank" rel="noopener noreferrer">
              Join the waiting list.
            </a>
          </p>
        </div>
      </section>

      <section
        className="training-section training-why"
        aria-labelledby="why-heading"
      >
        <div className="container">
          <div className="training-section__heading">
            <p className="training-eyebrow">Learn with Kaysotech</p>
            <h2 id="why-heading">Why Kaysotech</h2>
          </div>
          <ul className="training-benefits">
            {benefits.map((benefit) => (
              <li key={benefit.label}>
                <span aria-hidden="true" className={`bi ${benefit.icon}`} />
                <span>{benefit.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="training-section training-classes"
        aria-labelledby="classes-heading"
      >
        <div className="container training-classes__inner">
          <div className="training-section__heading">
            <p className="training-eyebrow">Simple, supportive learning</p>
            <h2 id="classes-heading">How classes work</h2>
            <p>
              Live, guided learning designed to help you practise and build
              confidence.
            </p>
          </div>
          <ul className="training-class-list">
            <li>
              <span aria-hidden="true" className="bi bi-camera-video-fill" />
              <span>Live classes on Google Meet, 3 sessions per week</span>
            </li>
            <li>
              <span aria-hidden="true" className="bi bi-calendar-week" />
              <span>Class days and times are agreed with each cohort</span>
            </li>
            <li>
              <span aria-hidden="true" className="bi bi-person-workspace" />
              <span>
                Private or one-on-one classes, including physical classes, are
                available on request
              </span>
            </li>
            <li>
              <span aria-hidden="true" className="bi bi-award-fill" />
              <span>
                Kaysotech issues a Certificate of Completion after the final
                project
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section
        className="training-section training-faq"
        aria-labelledby="faq-heading"
      >
        <div className="container">
          <div className="training-section__heading">
            <p className="training-eyebrow">Good to know</p>
            <h2 id="faq-heading">Frequently asked questions</h2>
          </div>
          <div className="training-faq__list">
            {faqs.map((faq) => (
              <details className="training-faq__item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="training-final-cta" aria-labelledby="final-cta-heading">
        <div className="container">
          <div className="training-final-cta__content">
            <p className="training-eyebrow">Your next step starts here</p>
            <h2 id="final-cta-heading">Ready to start?</h2>
            <p>Register your interest or chat with us.</p>
          </div>
          <div className="training-actions">
            <a
              className="training-button training-button--light"
              href={interestFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Register Now
              <span aria-hidden="true" className="bi bi-arrow-up-right" />
            </a>
            <a
              className="training-button training-button--outline-light"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span aria-hidden="true" className="bi bi-whatsapp" />
              Message Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}