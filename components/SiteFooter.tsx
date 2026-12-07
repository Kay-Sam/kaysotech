import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-5 col-md-12 footer-info">
            <Link href="/" className="logo d-flex align-items-center">
              <span>Kaysotech</span>
            </Link>
            <p>
              Your innovation deserves more than just an idea, let&apos;s build
              something real.
            </p>
            <div className="social-links d-flex mt-4">
              <a
                href="https://www.facebook.com/profile.php?id=61588617735888"
                className="facebook"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaysotech on Facebook"
              >
                <i className="bi bi-facebook" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/kaysotech?igsh=MWlhb2R1MDg3N3g="
                className="instagram"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaysotech on Instagram"
              >
                <i className="bi bi-instagram" aria-hidden="true" />
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=2347053088651&text=Hello%2C%20I%20am%20contacting%20you%20from%20your%20website"
                className="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaysotech on WhatsApp"
              >
                <i className="bi bi-whatsapp" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/company/kaysotech/"
                className="linkedin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaysotech on LinkedIn"
              >
                <i className="bi bi-linkedin" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-6 footer-links">
            <h4>Useful Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/#about">About us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><a href="#">Terms of service</a></li>
            </ul>
          </div>

          <div className="col-lg-2 col-6 footer-links">
            <h4>Our Services</h4>
            <ul>
              <li><Link href="/services#webdesign">Web Design</Link></li>
              <li><Link href="/services#webdevelopment">Web Development</Link></li>
              <li><Link href="/training">Tutorial &amp; Mentorship</Link></li>
              <li><Link href="/services#ecommerce">E-commerce Solutions</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-12 footer-contact text-center text-md-start">
            <h4>Contact Us</h4>
            <p>
              Orita Odan, Olodo, Ibadan, Oyo State
              <br />
              <strong>Phone:</strong>{" "}
              <a href="tel:07053088651" className="tag">07053088651</a>
              <br />
              <strong>Email:</strong>{" "}
              <a href="mailto:info@kaysotech.com.ng" className="tag">
                info@kaysotech.com.ng
              </a>
              <br />
            </p>
          </div>
        </div>
      </div>

      <div className="container mt-4">
        <div className="copyright">
          &copy; Copyright {new Date().getFullYear()}{" "}
          <strong><span>Kaysotech</span></strong>. All Rights Reserved. Privacy
          Policy
        </div>
      </div>
    </footer>
  );
}