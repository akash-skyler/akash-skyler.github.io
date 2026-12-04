
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Layers3,
  Sparkles,
} from "lucide-react";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  achievements,
  education,
  experience,
  portfolio,
  projects,
  skills,
} from "../content/portfolio";
import "./PortfolioSections.css";

function AboutSection() {
  return (
    <section className="section-padding about-section" id="about">
      <div className="container">
        <SectionHeading
          kicker="ABOUT ME"
          title="Engineering with"
          highlight="purpose."
          description="A backend-focused developer interested in building reliable systems and turning practical AI ideas into useful applications."
        />

        <div className="about-grid">
          <Reveal className="about-main surface-card">
            <span className="about-card-label">
              <Sparkles size={15} /> MY APPROACH
            </span>

            <h3>
              I enjoy solving problems where{" "}
              <span className="gradient-text">engineering meets intelligence.</span>
            </h3>

            <p>{portfolio.summary}</p>

            <p>
              My focus is on clean backend architecture, efficient data
              processing, practical automation and continuously improving
              through hands-on development.
            </p>
          </Reveal>

          <Reveal className="about-side surface-card" delay={0.12}>
            <div className="about-side-icon">
              <BriefcaseBusiness size={21} />
            </div>
            <span className="about-card-label">CURRENT FOCUS</span>
            <h3>{portfolio.role}</h3>
            <p>Backend engineering and AI application development.</p>

            <div className="about-side-divider" />

            <div className="about-side-icon">
              <Layers3 size={21} />
            </div>
            <span className="about-card-label">CORE TECHNOLOGIES</span>
            <div className="about-tags">
              {["Python", "FastAPI", "Redis", "SQL", "GenAI", "RAG"].map(
                (item) => (
                  <span key={item}>{item}</span>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="section-padding experience-section" id="experience">
      <div className="container">
        <SectionHeading
          kicker="PROFESSIONAL JOURNEY"
          title="Experience that"
          highlight="builds."
          description="My professional journey in backend engineering, enterprise systems and automation."
        />

        <div className="timeline">
          {experience.map((item, index) => (
            <Reveal key={item.company} delay={index * 0.12}>
              <article className="experience-card surface-card">
                <div className="experience-top">
                  <div>
                    <span className="experience-period">{item.period}</span>
                    <h3>{item.role}</h3>
                    <p className="experience-company">{item.company}</p>
                  </div>

                  <span className="experience-icon">
                    <BriefcaseBusiness size={21} />
                  </span>
                </div>

                <p className="experience-description">{item.description}</p>

                <ul className="experience-list">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section-padding projects-section" id="projects">
      <div className="container">
        <SectionHeading
          kicker="SELECTED WORK"
          title="Projects built with"
          highlight="curiosity."
          description="A selection of personal projects exploring software engineering, automation and practical applications."
        />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.12}>
              <article className="project-card surface-card">
                <div className="project-topline">
                  <span className="project-category">{project.category}</span>
                  <ArrowUpRight size={19} />
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-status">{project.status}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="section-padding skills-section" id="skills">
      <div className="container">
        <SectionHeading
          kicker="TECHNICAL TOOLKIT"
          title="Tools behind"
          highlight="the work."
          description="Technologies and tools I use across backend development, data processing and AI-assisted workflows."
        />

        <div className="skills-grid">
          {skills.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.08}>
              <article className="skill-card surface-card">
                <span className="skill-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{group.category}</h3>

                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementsSection() {
  return (
    <section className="section-padding achievements-section">
      <div className="container">
        <SectionHeading
          kicker="RECOGNITION"
          title="Milestones along"
          highlight="the way."
        />

        <div className="achievements-grid">
          {achievements.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <article className="achievement-card surface-card">
                <Award size={23} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="section-padding education-section" id="education">
      <div className="container">
        <SectionHeading
          kicker="EDUCATION"
          title="Learning is"
          highlight="continuous."
        />

        <div className="education-list">
          {education.map((item, index) => (
            <Reveal key={item.qualification} delay={index * 0.1}>
              <article className="education-card surface-card">
                <GraduationCap size={23} />
                <div>
                  <h3>{item.qualification}</h3>
                  <p>{item.institution}</p>
                  <span>{item.period}</span>
                </div>
                {item.score && (
                  <strong className="education-score">{item.score}</strong>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PortfolioSections() {
  return (
    <>
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <AchievementsSection />
      <EducationSection />
    </>
  );
}
