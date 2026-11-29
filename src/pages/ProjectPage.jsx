
import { Link, useParams } from "react-router-dom";

const projectData = {
  "eye-gaze-switch": {
    number: "01",
    title: "Eye-Gaze Switch",
    category: "ASSISTIVE TECHNOLOGY",
    subtitle:
      "A low-cost, portable eye-gaze switch designed to make assistive technology more accessible.",
    overview:
      "This project explored the development of an accessible switch interface for people with cerebral palsy and significant physical disabilities.",
    role:
      "Software interface development, UI design, Android refinement, iOS integration support, documentation and team coordination.",
    technologies: ["Python", "MediaPipe", "Android", "iOS", "ESP32"],
    image: "/assets/eye-gaze-switch/eye-gaze.jpg",
  },

  "popcon-controller": {
    number: "02",
    title: "PopCon Controller",
    category: "ACCESSIBLE PRODUCT DESIGN",
    subtitle: "An accessible single-handed gaming controller.",
    overview:
      "A controller concept combining a Hall-effect joystick and capacitive touch inputs to support single-handed interaction.",
    role:
      "Project design, CAD, component selection and prototyping contributions.",
    technologies: [
      "CAD",
      "Raspberry Pi Pico",
      "Hall-effect Sensor",
      "Capacitive Touch",
    ],
    image: "/assets/popcon/popcon.jpg",
  },

  "sleep-apnoea": {
    number: "03",
    title: "Sleep Apnoea Detection",
    category: "BIOSIGNAL PROCESSING",
    subtitle:
      "Investigating ECG and oxygen saturation features for sleep apnoea classification.",
    overview:
      "A biomedical signal-processing project exploring physiological features and machine-learning approaches for identifying sleep apnoea events.",
    role:
      "ECG and SpO₂ feature extraction, signal processing and classification analysis.",
    technologies: ["MATLAB", "ECG", "SpO₂", "Machine Learning"],
    image: "/assets/sleep-apnoea/sleep-apnoea.jpg",
  },

  "ppg-monitoring": {
    number: "04",
    title: "PPG Pulse Monitoring",
    category: "BIOMEDICAL INSTRUMENTATION",
    subtitle: "A microcontroller-based pulse monitoring and display system.",
    overview:
      "A pulse monitoring system integrating optical sensing, embedded processing and a Bluetooth-connected graphical interface.",
    role:
      "Circuit assembly, code troubleshooting and system development.",
    technologies: ["PPG", "ESP32", "Bluetooth", "Python"],
    image: "/assets/personal/ppg.jpg",
  },

  "emg-system": {
    number: "05",
    title: "EMG-Controlled System",
    category: "BIOMEDICAL ELECTRONICS",
    subtitle: "Using muscle activity signals to control a servo motor.",
    overview:
      "An electronics project involving EMG signal acquisition, amplification, filtering and motor control.",
    role:
      "Signal acquisition, instrumentation amplifier and motor circuitry contributions.",
    technologies: ["EMG", "Arduino", "Signal Conditioning", "Servo Motor"],
    image: "/assets/personal/emg.jpg",
  },

  "neurostimulator-pcb": {
    number: "06",
    title: "Neurostimulator PCB",
    category: "MEDICAL DEVICE HARDWARE",
    subtitle:
      "Printed circuit board assembly for a neurostimulation-related project.",
    overview:
      "A hardware-focused project involving the assembly of a neurostimulator printed circuit board.",
    role: "PCB assembly and hardware development.",
    technologies: ["PCB", "Electronics", "Hardware"],
    image: "/assets/neurostimulator/neurostimulator.jpg",
  },
};

const projectOrder = Object.keys(projectData);

function ProjectPage() {
  const { slug } = useParams();
  const project = projectData[slug];

  if (!project) {
    return (
      <main className="project-page">
        <nav className="project-nav">
          <Link to="/" className="nav-logo">CMS.</Link>
          <Link to="/#work" className="back-link">
            ← ALL PROJECTS
          </Link>
        </nav>
        <div className="project-not-found">
          <span className="eyebrow">404 / PROJECT NOT FOUND</span>
          <h1>Looks like this project is missing.</h1>
          <Link to="/#work">Return to all projects ↗</Link>
        </div>
      </main>
    );
  }

  const currentIndex = projectOrder.indexOf(slug);
  const previousSlug =
    currentIndex > 0 ? projectOrder[currentIndex - 1] : null;
  const nextSlug =
    currentIndex < projectOrder.length - 1
      ? projectOrder[currentIndex + 1]
      : null;

  const previousProject = previousSlug
    ? projectData[previousSlug]
    : null;
  const nextProject = nextSlug ? projectData[nextSlug] : null;

  return (
    <main className="project-page">

      {/* NAVIGATION */}
      <nav className="project-nav">
        <Link to="/" className="nav-logo">CMS.</Link>
        <Link to="/#work" className="back-link">
          <span>←</span> ALL PROJECTS
        </Link>
      </nav>

      {/* PROJECT INTRODUCTION */}
      <header className="project-hero">
        <div className="project-hero-top">
          <span className="eyebrow">
            SELECTED WORK / {project.number}
          </span>
          <span className="eyebrow">
            {project.category}
          </span>
        </div>

        <h1 className="project-title">
          {project.title}
          <span className="project-title-period">.</span>
        </h1>

        <div className="project-hero-bottom">
          <p className="project-subtitle">{project.subtitle}</p>
          <span className="project-scroll-label">
            SCROLL TO EXPLORE ↓
          </span>
        </div>

        <div className="project-cover-wrap">
          <img
            className="project-cover"
            src={project.image}
            alt={`${project.title} project`}
          />
          <span className="project-image-index">
            FIG. {project.number}
          </span>
        </div>
      </header>

      {/* PROJECT INFORMATION */}
      <section className="project-information">
        <div className="project-info-intro">
          <span className="eyebrow">AT A GLANCE</span>
          <h2>
            Engineering with
            <br />
            <em>purpose.</em>
          </h2>
        </div>

        <div className="project-info-details">
          <div className="info-item">
            <span className="eyebrow">PROJECT</span>
            <p>{project.title}</p>
          </div>

          <div className="info-item">
            <span className="eyebrow">DISCIPLINE</span>
            <p>{project.category}</p>
          </div>

          <div className="info-item">
            <span className="eyebrow">MY CONTRIBUTION</span>
            <p>{project.role}</p>
          </div>

          <div className="info-item info-item-technologies">
            <span className="eyebrow">TOOLS & TECHNOLOGIES</span>
            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDY CONTENT */}
      <article className="case-study-content">

        {/* OVERVIEW */}
        <section className="case-section overview-section">
          <div className="case-section-label">
            <span className="eyebrow">01 / THE OVERVIEW</span>
          </div>

          <div className="case-section-main">
            <h2>The idea behind the project.</h2>
            <p className="case-lead">{project.overview}</p>
          </div>
        </section>

        {/* CHALLENGE */}
        <section className="case-section challenge-section">
          <div className="case-section-label">
            <span className="eyebrow">02 / THE CHALLENGE</span>
          </div>

          <div className="case-section-main">
            <h2>Understanding the problem.</h2>
            <p>
              Every engineering project begins with a need.
              This section will explain the problem being addressed,
              the intended users and the constraints that shaped
              the design.
            </p>
            <div className="case-note">
              <span className="eyebrow">THE ENGINEERING QUESTION</span>
              <p>
                What needed to be improved, and what would a
                successful solution need to achieve?
              </p>
            </div>
          </div>
        </section>

        {/* DESIGN AND DEVELOPMENT */}
        <section className="case-section development-section">
          <div className="case-section-label">
            <span className="eyebrow">03 / DESIGN & DEVELOPMENT</span>
          </div>

          <div className="case-section-main">
            <h2>Turning an idea into a working system.</h2>
            <p>
              This section will explore the design process,
              system architecture, technical decisions, prototypes
              and development stages.
            </p>

            <figure className="case-study-figure">
            <img
                src="\assets\eye-gaze-switch\eye-gaze-switch.png"
                alt="Physical prototype of the eye-gaze switch"
            />
            <figcaption>
                FIG. 01 — Eye-gaze switch prototype
            </figcaption>
            </figure>

            <figure className="case-study-figure">
            <img
                src="\assets\eye-gaze-switch\ios.jpeg"
                alt="App layout of the eye-gaze switch"
            />
            <figcaption>
                FIG. 01 — Eye-gaze switch App
            </figcaption>
            </figure>
          </div>
        </section>

        {/* PERSONAL CONTRIBUTION */}
        <section className="case-section contribution-section">
          <div className="case-section-label">
            <span className="eyebrow">04 / MY CONTRIBUTION</span>
          </div>

          <div className="case-section-main">
            <h2>Where I came in.</h2>
            <p className="case-lead">{project.role}</p>
            <p>
              This section will go beyond listing responsibilities
              to explain the specific work I completed, the
              decisions I made and the challenges I helped resolve.
            </p>
          </div>
        </section>

        {/* RESULTS */}
        <section className="case-section results-section">
          <div className="case-section-label">
            <span className="eyebrow">05 / RESULTS & FINDINGS</span>
          </div>

          <div className="case-section-main">
            <h2>What we achieved.</h2>
            <p>
              This section will present the final outcome,
              testing process, results and observations.
              It will distinguish between what was demonstrated
              and what could be developed further.
            </p>

            <div className="case-image-placeholder results-placeholder">
              <span>FIG. 03</span>
              <p>TESTING / RESULTS / FINAL OUTCOME</p>
            </div>
          </div>
        </section>

        {/* REFLECTION */}
        <section className="case-section reflection-section">
          <div className="case-section-label">
            <span className="eyebrow">06 / REFLECTION</span>
          </div>

          <div className="case-section-main">
            <h2>Looking beyond the outcome.</h2>
            <p>
              Every project leaves room to learn. This section
              will discuss limitations, lessons from the
              development process and opportunities for future
              improvement.
            </p>
          </div>
        </section>
      </article>

      {/* PROJECT NAVIGATION */}
      <section className="next-project-section">
        <span className="eyebrow">KEEP EXPLORING</span>
        <h2>More work.</h2>

        <div className="project-navigation-cards">
          {previousProject && (
            <Link
              to={`/projects/${previousSlug}`}
              className="project-navigation-card"
            >
              <span className="eyebrow">← PREVIOUS PROJECT</span>
              <h3>{previousProject.title}</h3>
            </Link>
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextSlug}`}
              className="project-navigation-card next-project-card"
            >
              <span className="eyebrow">NEXT PROJECT →</span>
              <h3>{nextProject.title}</h3>
            </Link>
          )}
        </div>

        <Link to="/#work" className="all-projects-link">
          VIEW ALL PROJECTS ↗
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span>CIYA MERIN SHAJAN © 2026</span>
        <Link to="/#work">BACK TO ALL PROJECTS ↑</Link>
      </footer>

    </main>
  );
}

export default ProjectPage;
