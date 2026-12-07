"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function SiteWhatsAppButton() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const hero = document.querySelector(
        "#hero, .services-hero, .training-hero, main > section:first-of-type",
      );
      const footer = document.getElementById("footer");
      const heroVisible =
        hero !== null && hero.getBoundingClientRect().bottom > 0;
      const footerVisible =
        footer !== null && footer.getBoundingClientRect().top < window.innerHeight;
      const visible = window.scrollY > 0 && !heroVisible && !footerVisible;

      setIsVisible(visible);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [pathname]);

  return (
    <a
      id="site-whatsapp-button"
      className={`whatsapp-btn${isVisible ? " is-visible" : ""}`}
      href="https://api.whatsapp.com/send?phone=2347053088651&text=Hello%2C%20I%20am%20contacting%20you%20from%20your%20website"
      target="_blank"
      rel="noopener noreferrer"
      title="Message us on WhatsApp"
      aria-label="Message us on WhatsApp"
    >
      <i className="bi bi-whatsapp" aria-hidden="true" />
      Message Us
    </a>
  );
}
