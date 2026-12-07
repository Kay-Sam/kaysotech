import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";
import SiteScripts from "../../components/SiteScripts";
import TrainingContent from "../../components/TrainingContent";
import "./training.css";

const interestFormUrl = "https://forms.gle/3zcET1VrZ6SpXZ1w9";

export const metadata: Metadata = {
  title: "Beginner Web Development Training in Nigeria | Kaysotech",
  description:
    "Learn web development from scratch in Nigeria with live online classes, practical projects, and beginner-friendly Frontend, Backend, and Fullstack training.",
  alternates: { canonical: "/training" },
  openGraph: {
    title: "Beginner Web Development Training in Nigeria | Kaysotech",
    description:
      "Beginner-friendly web development training in Nigeria with live online classes and practical projects.",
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
        <TrainingContent />
      </main>

      <SiteFooter />
      <SiteScripts />
    </>
  );
}
