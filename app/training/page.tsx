import type { Metadata } from "next";
import Link from "next/link";
import SiteScripts from "../../components/SiteScripts";

const interestFormUrl = "https://forms.gle/3zcET1VrZ6SpXZ1w9";

export const metadata: Metadata = {
  title: "Learn Web Development | Kaysotech Training",
  description:
    "Start learning web development from scratch with Kaysotech. Explore the training route and register your interest using our Google Form.",
  alternates: { canonical: "/training" },
  openGraph: {
    title: "Learn Web Development from Scratch | Kaysotech",
    description:
      "Explore Kaysotech's beginner web development training route and register your interest.",
    type: "website",
    url: "/training",
  },
};

export default function TrainingPage() {
  return (
    <>
      <header id="header" className="header d-flex align-items-center fixed-top">
        <div className="container-fluid container-xl d-flex align-items-center justify-content-between">
          <Link href="/" className="logo d-flex align-items-center">
            <img src="/assets/img/webp/LOGO-.webp" alt="Kaysotech Logo" />
          </Link>
          <i className="mobile-nav-toggle mobile-nav-show bi bi-list"></i>
          <i className="mobile-nav-toggle mobile-nav-hide d-none bi bi-x"></i>
          <nav aria-label="Main navigation" className="navbar">
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/training" className="active">Training</Link></li>
              <li><Link href="/#portfolio">Portfolio</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
              <li>
                <a className="getstarted" href={interestFormUrl} target="_blank" rel="noopener noreferrer">
                  Register Interest
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="services-hero">
          <div className="container text-center">
            <h1>Learn Web Development from Scratch</h1>
            <p>
              A practical route for beginners to learn the foundations, build
              projects, and grow their web development skills.
            </p>
            <a
              className="btn btn-services"
              href={interestFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Register Your Interest
            </a>
            <div className="breadcrumbs mt-3">
              <Link href="/">Home</Link> / Training
            </div>
          </div>
        </section>

        <section className="service-detail section-bg">
          <div className="container">
            <div className="row align-items-center gy-4">
              <div className="col-lg-6">
                <img
                  src="/assets/img/webp/training.webp"
                  alt="A learner exploring web development"
                  className="small-service-img rounded"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="col-lg-6 service-text">
                <h2>Your route into web development</h2>
                <p>
                  No previous coding experience is needed to express your
                  interest. Start with the core skills used to create
                  websites, then explore backend development and the tools
                  used to build complete web applications.
                </p>
                <ul className="service-features">
                  <li>Start with how websites work and the tools developers use</li>
                  <li>Learn HTML to structure pages and CSS to style them</li>
                  <li>Build responsive layouts that work across screen sizes</li>
                  <li>Get introduced to JavaScript and interactive web pages</li>
                  <li>Explore backend development with Python and Django, FastApi, Nodejs, Express.js and more</li>
                  <li>Learn Git for tracking changes and collaborating on code</li>
                  <li>Understand databases and how web apps store information</li>
                  <li>Practise by creating projects as you learn</li>
                </ul>
                <a
                  className="btn btn-services mt-2"
                  href={interestFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Fill Out the Interest Form
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container text-center">
            <h2>Interested in learning with us?</h2>
            <p>Complete the short form and let us know you want to get started.</p>
            <a
              className="btn-get-started"
              href={interestFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Submit Interest
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container text-center">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} <strong>Kaysotech</strong>. All
            Rights Reserved.
          </p>
        </div>
      </footer>
      <SiteScripts />
    </>
  );
}
