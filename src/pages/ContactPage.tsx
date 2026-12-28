import { useEffect } from "react";
import ContactHero from "../features/contact/components/ContactHero";
import OfficesSection from "../features/contact/components/OfficesSection";
import FaqSection from "../features/contact/components/FaqSection";
import "../features/home/styles/homepage-motion.css";
import "../features/home/styles/home-theme.css";
import "../features/contact/contact-page.css";

/**
 * Contact route. The palette skin in contact-page.css is scoped to the
 * `.contact-page` wrapper (plus the `contact-route` body class for dropdown
 * menus rendered in portals), so no other page changes appearance.
 */
export default function ContactPage() {
  useEffect(() => {
    document.body.classList.add("contact-route");

    return () => {
      document.body.classList.remove("contact-route");
    };
  }, []);

  return (
    <>
      <div className="homepage-motion">
        <ContactHero />
      </div>
      <div className="contact-page homepage-motion">
        <OfficesSection />
        <FaqSection />
      </div>
    </>
  );
}
