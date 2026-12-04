
import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Code2,
  BriefcaseBusiness,
  MapPin,
  Sparkles,
} from "lucide-react";
import Reveal from "./Reveal";
import { portfolio } from "../content/portfolio";
import "./HeroChamber.css";

const Scene3D = lazy(() => import("./Scene3D"));

export default function HeroChamber() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-scene">
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </div>

      <div className="hero-overlay" />

      <div className="container hero-container">
        <div className="hero-content">
          <Reveal>
            <div className="hero-status">
              <span className="status-indicator" />
              <span>{portfolio.availability}</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="hero-kicker">
              <Sparkles size={15} />
              <span>BACKEND ENGINEERING × APPLIED AI</span>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <h1 className="hero-title">
              Building systems.
              <br />
              <span className="gradient-text">
                Engineering intelligence.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="hero-description">
              I'm <strong>{portfolio.name}</strong>, a {portfolio.role} focused
              on scalable backend systems, intelligent applications and
              practical AI solutions.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="hero-location">
              <MapPin size={15} />
              <span>{portfolio.location}</span>
              <span className="location-divider">/</span>
              <span>Open to UAE relocation</span>
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="hero-actions">
              <a href="#projects" className="button-primary">
                Explore my work <ArrowRight size={17} />
              </a>

              <a href="#contact" className="button-secondary">
                Get in touch
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.6}>
            <div className="hero-socials">
              <a
                href={portfolio.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <Code2 size={18} />
                <span>GitHub</span>
              </a>

              <a
                href={portfolio.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <BriefcaseBusiness size={18} />
                <span>LinkedIn</span>
              </a>
            </div>
          </Reveal>
        </div>

        <motion.a
          href="#about"
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </motion.a>
      </div>
    </section>
  );
}
