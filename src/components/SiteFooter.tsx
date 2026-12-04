
import {
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  Mail,
  MapPin,
} from "lucide-react";
import Reveal from "./Reveal";
import { portfolio } from "../content/portfolio";
import "./SiteFooter.css";

export default function SiteFooter() {
  return (
    <>
      <section className="section-padding contact-section" id="contact">
        <div className="container">
          <Reveal className="contact-card">
            <span className="section-kicker">LET'S CONNECT</span>

            <h2>
              Have a project in mind?
              <br />
              <span className="gradient-text">Let's build something meaningful.</span>
            </h2>

            <p>
              I'm open to discussing Python backend engineering, AI application
              development and relevant opportunities in Dubai / UAE.
            </p>

            <a
              href={
                portfolio.social.email
                  ? `mailto:${portfolio.social.email}`
                  : `https://github.com/akash-skyler`
              }
              className="button-primary contact-button"
            >
              {portfolio.social.email ? "Email me" : "Connect on GitHub"}
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-location">
              <MapPin size={15} />
              <span>{portfolio.location}</span>
              <span>·</span>
              <span>Open to UAE relocation</span>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a href="#home" className="footer-brand">
            AKASH<span>.</span>
          </a>

          <p>
            © {new Date().getFullYear()} {portfolio.name}. Built with purpose.
          </p>

          <div className="footer-socials">
            <a
              href={portfolio.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={18} />
            </a>

            <a
              href={portfolio.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness size={18} />
            </a>

            {portfolio.social.email && (
              <a
                href={`mailto:${portfolio.social.email}`}
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
