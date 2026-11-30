
import { Link, useParams } from "react-router-dom";

const projectData = {
  "eye-gaze-switch": {
    number: "01",
    title: "Eye-Gaze Switch",
    category: "ASSISTIVE TECHNOLOGY",
    subtitle:
      "A low-cost, portable eye-gaze switch designed to make assistive technology more accessible.",
    duration: "6 weeks",
    overview:
      "This project explored the development of an accessible switch interface for people with cerebral palsy and significant physical disabilities.",
    role:
      "Software interface development, UI design, Android refinement, iOS integration support, documentation and team coordination.",
    technologies: ["Python", "MediaPipe", "Android", "iOS", "ESP32"],
    image: "/assets/eye-gaze-switch/eye-gaze-switch.png",
    
    sections: [
      {
        label: "01 / THE PROJECT BRIEF",
        title: "Making assistive technology more accessible.",
        body: [
          "Working alongside Cerebral Palsy Alliance, our team of six engineering consultants spent six weeks developing a low-cost, portable eye-gaze switch for people with cerebral palsy and significant physical disabilities.",
          "The project aimed to create an accessible alternative to existing switch interfaces, allowing gaze-based interaction to trigger a connected device, such as a toy, through a simple and adaptable system.",
        ],
      },

      {
        label: "02 / THE DESIGN CHALLENGE",
        title: "Simplifying interaction without compromising accessibility.",
        body: [
          "Existing assistive switches can present barriers for users with limited motor control. Some interfaces require physical interaction, complex calibration or specialised hardware that can be expensive or cumbersome.",
          "Our challenge was to develop a portable, low-cost gaze-triggered switch with a straightforward interaction process, adaptable software and feedback that could support the user during operation.",
        ],
        note: {
          label: "DESIGN CONSIDERATIONS",
          text: "Accessibility · Portability · Cost · Ease of use · Adaptability",
        },
      },

      {
        label: "03 / SYSTEM DEVELOPMENT",
        title: "Three platforms. One interaction concept.",
        body: [
          "The team developed functional software systems for Android, iOS and Windows, using camera-based gaze detection to identify a target and trigger switch activation.",
          "The software was integrated with hardware incorporating an ESP32 and relay-based switching mechanism to enable interaction with an external device.",
          "Across the platforms, the team explored interface design, calibration, gaze detection, activation behaviour and feedback to support the interaction process.",
        ],
        images: [
          {
            src: "/assets/eye-gaze-switch/ios.jpeg",
            caption: "FIG. 02 — Application interface.",
          },
          {
            src: "/assets/eye-gaze-switch/app-appearance.jpeg",
            caption: "FIG. 03 — Application settings and appearance.",
          },
        ],
      },

      {
        label: "04 / MY CONTRIBUTIONS",
        title: "Bringing the software and team together.",
        body: [
          "I contributed to the software development and interface design across the project, with a particular focus on Android refinement and supporting iOS integration.",
          "My work included refining the Android gaze-detection interface for greater sensitivity, contributing to iOS integration with the ESP32 Bluetooth connection, designing user interfaces and assisting with software development and integration.",
          "Alongside the technical work, I coordinated team documentation, tracked progress and deadlines, contributed to meeting records and helped prepare the final demonstration and project documentation.",
        ],
      },

      {
        label: "05 / THE OUTCOME",
        title: "A functional multi-platform prototype.",
        body: [
          "Over the six-week project, the team developed three functional software systems across Android, iOS and Windows and demonstrated the prototype using gaze-triggered switch activation.",
          "The project brought together software development, hardware integration and accessibility-focused design in an attempt to make gaze-based switch interaction more accessible.",
        ],
      },

      {
        label: "06 / REFLECTION",
        title: "Engineering around the person, not just the technology.",
        body: [
          "This project strengthened my understanding of the importance of accessibility in engineering design. A system is not defined solely by whether it functions, but by how effectively someone can interact with it.",
          "Working with a client, coordinating a multidisciplinary team and developing software across platforms challenged me to approach problems beyond the technical implementation alone. It reinforced the value of iterative development, communication and user-centred design.",
        ],
      },
    ],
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
    image: "/assets/popcon/popcon.png",
    sections: [
      {
        label: "01 / THE PROJECT BRIEF",
        title: "Making interactive gaming more accessible.",
        body: [
          "PopCon was developed as part of a rehabilitation engineering project to address the barriers children with reduced hand mobility face when using conventional gaming controllers. Many existing controllers rely on two-handed operation, precise finger movements and sustained grip strength, limiting their accessibility for users with motor impairments.",
          "Our team set out to design a single-handed adaptive controller that could make interactive gaming more accessible, particularly in paediatric care, where games can provide an engaging form of distraction and support rehabilitation activities."
        ],
      },

      {
        label: "02 / THE DESIGN CHALLENGE",
        title: "Balancing adaptability, comfort and simplicity.",
        body: [
          "The design needed to accommodate different hand sizes, left- and right-handed users, and varying levels of motor control without introducing unnecessary complexity. Conventional controllers offer numerous inputs, but these can increase the physical and coordination demands placed on users.",
          "Our approach focused on simplifying interaction through a joystick and capacitive touch inputs, while considering wrist positioning, controller stability, adjustability and ease of use. The device also needed to remain affordable and compatible with existing gaming systems."
        ],
        note: {
          label: "CORE DESIGN PRIORITIES",
          text: "Single-handed operation · Ergonomics · Adaptability · Stability · Accessibility",
        },
      },

      {
        label: "03 / ITERATIVE DESIGN",
        title: "Refining the form through prototyping.",
        body: [
          "The controller underwent three stages of iterative development, informed by 3D-printed prototypes and feedback from BMET5953 staff. Each iteration explored the controller profile, wrist support, joystick placement and positioning of the capacitive touch module.",
          "A recurring challenge was balancing adjustability with mechanical simplicity. Accommodating different hand sizes and hand dominance required movable components, but some approaches introduced additional bulk or unnecessary complexity.",
          "The final design incorporated an internal pin-based adjustment mechanism, replacing a simpler external sliding approach. This helped refine the overall structure while maintaining the ability to reposition the input module."
        ],
        images: [
          {
            src: "/assets/popcon/system-diagram.png",
            alt: "PopCon system block diagram",
            caption: "Proposed system architecture and input-to-controller signal flow",
          },
        ],
      },

      {
        label: "04 / PRODUCT DESIGN",
        title: "A modular controller built around the user.",
        body: [
          "The final PopCon design incorporated an angled ergonomic wrist support, a central joystick and an adjustable capacitive touch module. The touch-based inputs were intended to reduce the need for physical pressing, while interchangeable joystick covers allowed the device to accommodate different hand sizes.",
          "Three adjustment positions, spaced at 12 mm intervals, were incorporated into the capacitive touch module using removable M5 pins. A designated momentary switch was also included to change joystick calibration for left- and right-handed operation.",
          "Additional features included a removable rubber stabilisation mat with Velcro attachment, dedicated control buttons and LED indicators for power and calibration. The external components were designed around polypropylene construction to support scalable manufacturing."
        ],
        images: [
          {
            src: "/assets/popcon/CAD-drawing.png",
            alt: "Final CAD drawing of the PopCon controller",
            caption: "Final CAD design and component arrangement",
          },
        ],
      },

      {
        label: "05 / MY CONTRIBUTIONS",
        title: "Translating user needs into a physical design.",
        body: [
          "I contributed to the product design and development process, including CAD work, component selection, bill of materials development and prototyping.",
          "The project involved translating user needs into engineering design inputs, considering how mechanical features and component placement could support accessibility, comfort and practical use.",
          "I also contributed to the technical documentation and design evaluation process, helping connect the proposed product features with their intended requirements and verification methods."
        ],
        images: [
          {
            src: "/assets/popcon/popcon.png",
            alt: "Exploded view of the PopCon controller",
            caption: "Exploded view of the modular controller assembly",
          },
        ]
      },

      {
        label: "06 / THE OUTCOME",
        title: "A detailed prototype and foundation for further development.",
        body: [
          "The project produced a physical prototype, a detailed CAD assembly, technical drawings, a component-level bill of materials and supporting operating documentation. The prototype was reviewed for ergonomics, stability, single-handed operation, joystick mobility and manufacturability, with improvements recognised through team and teaching-staff feedback.",
          "The current prototype focused on mechanical design and ergonomic evaluation. Although provisions for electronic components were incorporated, sensor integration and software development remained future work. Further testing with representative users and caregivers is required to establish usability and clinical suitability."
        ],
        images: [
          {
            src: "/assets/popcon/physical-prototype.png",
            alt: "Physical PopCon controller prototype",
            caption: "Physical prototype demonstrating the controller's ergonomic and mechanical design",
          },
        ],
      },

      {
        label: "07 / REFLECTION",
        title: "Designing for different abilities, not a single user.",
        body: [
          "PopCon reinforced how important it is to consider the range of people who may interact with a device. A design that works for one hand size, movement pattern or level of dexterity may not work for another.",
          "The iterative process highlighted the trade-offs between adaptability, mechanical complexity and usability. It also strengthened my understanding of how user needs, engineering requirements, prototyping and regulatory considerations come together during medical-device development."
        ],
      },
    ],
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
    sections: [],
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
    sections: [],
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
    sections: [],
  },

  "honours-thesis": {
    number: "07",
    title: "Honours Thesis",
    category: "BIOMEDICAL RESEARCH",
    subtitle: "A research investigation into fetal monitoring.",
    overview:
      "An ongoing honours research project investigating fetal monitoring and the clinical assessment of fetal movement.",
    role: "Literature review, research analysis and thesis development.",
    technologies: ["Literature Review", "PRISMA", "Fetal Monitoring"],
    image: "",
    sections: [],
  },

  "research": {
    number: "08",
    title: "Research & Investigations",
    category: "BIOMEDICAL RESEARCH",
    subtitle:
      "Exploring biomedical engineering through research across different fields.",
    overview:
      "A collection of research activities, literature reviews and investigations spanning biomedical engineering, medical technologies and healthcare.",
    role: "Research, literature analysis and technical investigation.",
    technologies: ["Literature Reviews", "Biomedical Research"],
    image: "",
    sections: [],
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
      <nav className="project-nav">
        <Link to="/" className="nav-logo">CMS.</Link>
        <Link to="/#work" className="back-link">
          ← ALL PROJECTS
        </Link>
      </nav>

      <header className="project-hero">
        <div className="project-hero-top">
          <span className="eyebrow">
            SELECTED WORK / {project.number}
          </span>
          <span className="eyebrow">{project.category}</span>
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
      </header>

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

          {project.duration && (
            <div className="info-item">
              <span className="eyebrow">DURATION</span>
              <p>{project.duration}</p>
            </div>
          )}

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

        {project.image && (
          <div className="project-info-image">
            <img
              src={project.image}
              alt={`${project.title} project`}
            />
          </div>
        )}
      </section>


      <article className="case-study-content">
        {project.sections.map((section, index) => (
          <section
            className={`case-section ${
              slug === "popcon-controller" && index === 2
                ? "popcon-system-section"
                : slug === "popcon-controller" && index === 5
                ? "popcon-outcome-section"
                : ""
            }`}
            key={index}
          >
            <div className="case-section-label">
              <span className="eyebrow">{section.label}</span>
            </div>

            <div className="case-section-main">
              <h2>{section.title}</h2>

              {section.body?.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  className={paragraphIndex === 0 ? "case-lead" : ""}
                >
                  {paragraph}
                </p>
              ))}

              {section.note && (
                <div className="case-note">
                  <span className="eyebrow">{section.note.label}</span>
                  <p>{section.note.text}</p>
                </div>
              )}

              {section.images && section.images.length > 0 && (
                <div className="case-image-grid">
                  {section.images.map((image, imageIndex) => (
                    <figure className="case-study-figure" key={imageIndex}>
                      <img
                        src={image.src}
                        alt={image.alt || image.caption}
                      />
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}
      </article>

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

      <footer className="footer">
        <span>CIYA MERIN SHAJAN © 2026</span>
        <Link to="/#work">BACK TO ALL PROJECTS ↑</Link>
      </footer>
    </main>
  );
}

export default ProjectPage;
