import './App.css'
import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ProjectPage from "./pages/ProjectPage";

const projects = [
  {
    number: "01",
    slug: "eye-gaze-switch",
    title: "Eye-Gaze Switch",
    category: "ASSISTIVE TECHNOLOGY",
    description:
      "Developed software for a low-cost, portable eye-gaze switch designed to make assistive technology more accessible.",
    tags: ["Python", "Android", "iOS", "ESP32"],
    image: "src/assets/eye-gaze-switch/eye-gaze-switch.png",
    imageAlt: "Eye-gaze switch prototype",
  },
  {
    number: "02",
    slug: "popcon-controller",
    title: "PopCon Controller",
    category: "PRODUCT DESIGN",
    description:
      "Designed an accessible single-handed gaming controller combining a Hall-effect joystick and capacitive touch inputs.",
    tags: ["CAD", "Raspberry Pi Pico", "Electronics"],
    image: "/assets/popcon/popcon.jpg",
    imageAlt: "PopCon controller prototype",
  },
  {
    number: "03",
    slug: "sleep-apnoea",
    title: "Sleep Apnoea Detection",
    category: "BIOSIGNAL PROCESSING",
    description:
      "Explored ECG and oxygen saturation features for the classification of sleep apnoea events using machine learning.",
    tags: ["MATLAB", "ECG", "SpO₂", "Machine Learning"],
    image: "/assets/sleep-apnoea/sleep-apnoea.jpg",
    imageAlt: "Sleep apnoea analysis",
  },
  {
    number: "04",
    slug: "ppg-monitoring",
    title: "PPG Pulse Monitoring",
    category: "BIOMEDICAL INSTRUMENTATION",
    description:
      "Built a pulse monitoring system integrating optical sensing, signal processing and a Bluetooth-connected interface.",
    tags: ["PPG", "ESP32", "Python"],
    image: "/assets/personal/ppg.jpg",
    imageAlt: "PPG pulse monitoring system",
  },
  {
    number: "05",
    slug: "emg-system",
    title: "EMG-Controlled System",
    category: "ELECTRONICS",
    description:
      "Developed a muscle-signal acquisition and processing system to control a servo motor.",
    tags: ["EMG", "Arduino", "Signal Conditioning"],
    image: "/assets/personal/emg.jpg",
    imageAlt: "EMG electronics project",
  },
  {
    number: "06",
    slug: "neurostimulator-pcb",
    title: "Neurostimulator PCB",
    category: "MEDICAL DEVICE HARDWARE",
    description:
      "Worked on the assembly of a printed circuit board for a neurostimulation-related project.",
    tags: ["PCB", "Electronics", "Hardware"],
    image: "/assets/neurostimulator/neurostimulator.jpg",
    imageAlt: "Assembled neurostimulator PCB",
  },
    {
    number: "07",
    slug: "honours-thesis",
    title: "Honours Thesis",
    category: "THESIS",
    description:
      "Investigating foetal movement monitoring through a review of clinical assessment methods, their limitations and emerging approaches.",
    tags: ["Foetal Monitoring", "Literature Review", "Women's Health"],
    imageAlt: "Honours thesis research",
  },
  {
    number: "08",
    slug: "research",
    title: "Biomedical Research",
    category: "RESEARCH",
    description:
      "Exploring biomedical engineering research through literature reviews, technology evaluation and investigation of emerging approaches.",
    tags: ["Biomedical Research", "Literature Review", "Technology"],
    imageAlt: "Biomedical research",
  },
];

function HomePage() {
  return (
    <main className="homepage">
      <nav className="navbar">
        <a href="#" className="nav-logo">CMS.</a>
        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#work">WORK</a>
          <a href="#contact">CONTACT</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-topline">
          <span>BIOMEDICAL ENGINEER</span>
          <span>UNIVERSITY OF SYDNEY · 2027</span>
        </div>

        <div className="hero-name">
          <h1>CIYA MERIN</h1>
          <h1 className="surname">
            SHAJAN<span className="full-stop">.</span>
          </h1>
        </div>

        <div className="hero-bottom">
          <div className="hero-description">
            <p className="eyebrow">INTERESTED IN</p>
            <p>Assistive Technology</p>
            <p>Medical Device Design</p>
            <p>Biomedical Research</p>
            <p>Thesis in Fetal monitoring technology</p>
          </div>

          <div className="hero-intro">
            <p>
              Engineering ideas into thoughtful
              technologies that make a difference.
            </p>
            <a href="#work" className="work-link">
              VIEW MY WORK <span>↘</span>
            </a>
          </div>
        </div>

        <div className="hero-decoration">
          <span>DESIGN WITH PURPOSE.</span>
          <span>BUILT WITH PURPOSE.</span>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-heading">
          <span className="section-number">01 / A LITTLE ABOUT ME</span>
          <span className="section-note">THE PERSON BEHIND THE PROJECTS</span>
        </div>

        <div className="about-layout">
          <div className="about-statement">
            <h2>
              Engineering,
              <br />
              with people
              <br />
              <span>at its centre.</span>
            </h2>
            <p className="about-caption">
              A little about what drives me, how I work
              and what I care about.
            </p>
          </div>

          <div className="about-copy">
            <p>
              I chose biomedical engineering because I wanted
              to contribute to healthcare through technology
              and problem-solving, rather than follow a
              traditional clinical path.
            </p>

            <p>
              Throughout my degree at the University of Sydney,
              I've worked across assistive technology, biomedical
              instrumentation, electronics and physiological
              signal processing. I'm particularly drawn to
              projects where engineering decisions are shaped
              by the people who will eventually use the technology.
            </p>

            <p>
              I also enjoy the process of bringing people and
              ideas together. In team projects, I often find
              myself organising tasks, keeping track of
              deadlines and helping a group turn an initial
              concept into something tangible.
            </p>

            <div className="beyond-engineering">
              <span className="eyebrow">BEYOND ENGINEERING</span>
              <h3>Leading through music.</h3>
              <p>
                Outside my degree, I direct Barbersoc, a
                university choir. Arranging music, teaching
                repertoire and bringing together a diverse
                group of singers have given me another way
                to explore leadership, creativity and collaboration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="projects-section" id="work">
        <div className="section-heading">
          <span className="section-number">02 / SELECTED WORK</span>
          <span className="section-note">A SELECTION OF THINGS I'VE BUILT</span>
        </div>

        <div className="projects-intro">
          <h2>Ideas into <span>practice.</span></h2>
          <p>
            A selection of university projects, prototypes
            and engineering explorations.
          </p>
        </div>

        <div className="projects-grid">
        {projects.map((project) => (
          <Link
            to={`/projects/${project.slug}`}
            className="project-card"
            key={project.number}
          >
            <div className="project-card-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">
                {project.category}
              </span>
              <span className="project-arrow">↗</span>
            </div>

            <div className="project-details">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="project-card-bottom">
              <span>VIEW PROJECT</span>
              <span>→</span>
            </div>
          </Link>
        ))}
      </div>
      </section>

      <section className="contact-section" id="contact">
        <span className="section-number">03 / GET IN TOUCH</span>
        <h2>Have something<br /><span>in mind?</span></h2>
        <p>
          I'm always happy to connect about engineering,
          medical technology and new opportunities.
        </p>
        <a href="mailto:ciyamerins@gmail.com" className="work-link">
          SAY HELLO <span>↗</span>
        </a>
      </section>

      <footer className="footer">
        <span>CIYA MERIN SHAJAN © 2026</span>
        <span>MADE WITH CURIOSITY.</span>
      </footer>
    </main>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        className="page-transition"
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "-18%", opacity: 0 }}
        transition={{
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <AnimatedRoutes />
    </>
  );
}

export default App;