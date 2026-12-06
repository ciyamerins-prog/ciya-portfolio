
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
      
      "Android application development, gaze-detection refinement, interface design, Windows software troubleshooting, software testing and integration, visual and auditory feedback refinement, technical documentation, user-manual development, demonstration preparation and team coordination.",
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
      
      "Product and CAD design, physical prototyping, design refinement, materials research and evaluation, component selection, bill of materials preparation, technical documentation, report writing, team organisation and presentation preparation.",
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
        "Developing a machine-learning approach to identify sleep apnoea using ECG and oxygen saturation signals.",
      overview:
        "A group engineering project focused on processing physiological signals and developing a classifier to distinguish apnoea events from normal breathing.",
      role:
        
      "ECG and SpO₂ signal processing, data preprocessing, physiological feature extraction and engineering, weighted linear regression classifier development and optimisation, model validation, performance analysis, code integration, technical reporting and presentation preparation.",
      technologies: [
        "MATLAB",
        "ECG",
        "SpO₂",
        "Signal Processing",
        "Machine Learning",
        "Weighted Linear Regression",
      ],
      image: "/assets/sleep-apnoea/system-diagram.png",

      sections: [
        {
          label: "01 / THE PROJECT BRIEF",
          title: "Detecting sleep apnoea through physiological signals.",
          body: [
            "This group project investigated the use of electrocardiography (ECG) and peripheral oxygen saturation (SpO₂) signals to identify sleep apnoea. The aim was to develop a machine-learning pipeline capable of distinguishing between apnoea and normal breathing segments.",
            "Rather than relying on a single physiological measurement, the approach combined information from cardiac activity and blood oxygen saturation to explore how complementary signals could support automated event classification.",
          ],
        },

        {
          label: "02 / THE DESIGN CHALLENGE",
          title: "Extracting meaningful patterns from physiological data.",
          body: [
            "Sleep apnoea can produce changes in both cardiac activity and oxygen saturation. However, physiological recordings contain variations and noise, and the two signals were acquired at different sampling frequencies.",
            "The challenge was to process these signals into consistent segments, identify features that could represent changes associated with apnoea, and develop a classifier that could distinguish between the two breathing states.",
          ],
          note: {
            label: "PROJECT CONSIDERATIONS",
            text: "Signal quality · Sampling differences · Feature selection · Class imbalance · Model generalisation",
          },
        },

        {
          label: "03 / SIGNAL PROCESSING",
          title: "Preparing ECG and SpO₂ recordings for classification.",
          body: [
            "The project used ECG recordings sampled at 200 Hz alongside SpO₂ measurements acquired at approximately 1 Hz. The signals were divided into 30-second windows to create individual samples for classification.",
            "ECG processing focused on identifying R-peaks and deriving RR intervals, providing information about the timing and variability of cardiac cycles. Oxygen saturation measurements were processed separately to capture changes in blood oxygen levels.",
            "The resulting segments provided a consistent basis for extracting features from both physiological signals and combining them for model development.",
          ],
        },

        {
          label: "04 / FEATURE EXTRACTION",
          title: "Combining cardiac variability with oxygen saturation.",
          body: [
            "Features were extracted from both ECG-derived RR intervals and SpO₂ recordings to represent physiological changes within each 30-second segment.",
            "The ECG feature set included mean RR interval, standard deviation of RR intervals, NN50 and SDSD. These measurements captured aspects of heart-rate variability and variation between successive cardiac cycles.",
            "SpO₂ features included mean oxygen saturation, standard deviation, minimum saturation (nadir) and the proportion of time spent below 90% oxygen saturation (T90). Together, these features represented both average oxygenation and periods of reduced saturation.",
          ],
          note: {
            label: "FEATURE GROUPS",
            text: "ECG: mean RR · std RR · NN50 · SDSD   |   SpO₂: mean · std · nadir · T90",
          },
        },

        {
          label: "05 / CLASSIFIER DEVELOPMENT",
          title: "Evaluating different approaches to event classification.",
          body: [
            "Several machine-learning approaches were explored, including Random Forest, support vector machines and neural networks. However, the relatively small training dataset presented challenges during model development, with more complex approaches showing signs of overfitting during cross-validation.",
            "The final submitted approach used a class-weighted linear regression classifier to address the imbalance between apnoea and normal samples. My individual work focused on developing and optimising this classifier, including refining its implementation and evaluating its classification performance.",
            "The team compared implementations developed by different group members before selecting the final submission based on overall performance and reliability.",
          ],
        },

        {
          label: "06 / MY CONTRIBUTIONS",
          title: "Developing and evaluating the classification approach.",
          body: [
            "My main technical contribution focused on the weighted linear regression classifier. I worked on its implementation and optimisation, using the extracted physiological features to classify segments as either apnoea or normal breathing.",
            "I also contributed to feature extraction and signal-processing refinement, model validation and the integration of code within the wider group workflow. This involved examining how changes to the feature set and classification approach affected model performance.",
            "Working through the validation results helped identify the challenges associated with limited training data, class imbalance and the generalisation of a model to previously unseen recordings.",
          ],
        },

        {
          label: "07 / MODEL EVALUATION",
          title: "Understanding the gap between validation and test performance.",
          body: [
            "The final classifier was evaluated using cross-validation and a separate held-out test set. Its performance demonstrated the difficulty of reliably identifying apnoea events from a relatively small and imbalanced dataset.",
            "On the held-out test set, the model achieved a sensitivity of 63.16% and an F1-score of 46.87%. The positive predictive value (PPV) was 37.26%, indicating that a substantial proportion of predicted apnoea events were false positives.",
            "These results highlighted the importance of considering multiple evaluation metrics rather than relying on sensitivity alone. They also demonstrated the difference between performance during model development and performance on unseen data.",
          ],
          note: {
            label: "HELD-OUT TEST RESULTS",
            text: "Sensitivity: 63.16%  ·  PPV: 37.26%  ·  F1-score: 46.87%",
          },
        },

        {
          label: "08 / REFLECTION",
          title: "The importance of reliable validation in biomedical machine learning.",
          body: [
            "This project strengthened my understanding of how physiological signals can be transformed into meaningful features for automated classification. It also showed how decisions made during preprocessing, feature selection and model development can influence the reliability of the final system.",
            "One of the key challenges was the difference between validation and held-out test performance. The results reinforced that a model's performance during development does not necessarily translate to reliable predictions on unseen data, particularly when datasets are small and class distributions are uneven.",
            "The project gave me practical experience in biomedical signal processing, feature engineering and machine-learning evaluation, while highlighting the further work required before such a system could be considered dependable for clinical use.",
          ],
        },
      ],
    },


  
  "ppg-monitoring": {
    number: "04",
    title: "PPG Pulse Monitoring",
    category: "BIOMEDICAL INSTRUMENTATION",
    subtitle:
      "Designing a real-time pulse monitoring system using photoplethysmography, embedded processing and a desktop interface.",
    overview:
      "A biomedical instrumentation project focused on acquiring pulse signals, processing physiological data and presenting heart rate information through a computer-based graphical interface.",
    role:
      
      "ESP32 and optical sensor setup, PPG signal acquisition and processing, pulse-rate calculation, Bluetooth communication, Python graphical user-interface development, real-time waveform visualisation, system integration, testing, troubleshooting, documentation and presentation preparation.",
    technologies: [
      "PPG Sensor",
      "Microcontroller",
      "Python",
      "PySimpleGUI",
      "Bluetooth",
      "Signal Processing"
    ],
    image: "/assets/ppg/gui.png",

    sections: [
      {
        label: "01 / PROJECT BRIEF",
        title: "From optical signal to pulse rate",
        body: [
          "The project involved designing a pulse monitoring system using a photoplethysmography (PPG) sensor to detect changes in blood volume and derive a user's pulse rate.",
          "The system was designed around two connected components: a microcontroller for sensor acquisition and initial processing, and a host computer for further signal handling and real-time visualisation."
        ]
      },
      {
        label: "02 / SYSTEM ARCHITECTURE",
        title: "Connecting sensing, processing and visualisation",
        body: [
          "The microcontroller acquires the raw PPG signal, performs initial filtering and identifies waveform peaks corresponding to heartbeats. The intervals between detected peaks are used to calculate pulse rate in beats per minute.",
          "Processed data is transmitted to the host computer over Bluetooth. The Python application receives the incoming data, applies further digital filtering and updates the graphical display."
        ],
      },
      {
        label: "03 / SIGNAL PROCESSING",
        title: "Extracting meaningful information from the waveform",
        body: [
          "The processing pipeline was designed to reduce noise and artefacts in the acquired PPG signal before identifying individual pulse peaks.",
          "The time intervals between successive peaks provide the basis for calculating beats per minute. The system also transmits waveform data so that the host application can display the signal alongside the calculated pulse rate."
        ],
      },
      {
        label: "04 / SOFTWARE INTERFACE",
        title: "Making physiological data easy to interpret",
        body: [
          "A Python-based graphical user interface was developed using PySimpleGUI to present the incoming pulse waveform and current pulse rate.",
          "The interface was designed to refresh continuously as new Bluetooth data arrived, clearing and redrawing the displayed waveform over a defined time period. A prominent numerical pulse-rate display allows users to interpret the current reading at a glance."
        ],
      },
      {
        label: "05 / COMMUNICATION AND RELIABILITY",
        title: "Maintaining a consistent data stream",
        body: [
          "The communication design required the microcontroller to transmit data packets to the host computer at one-second intervals. Each packet was intended to contain the latest pulse-rate calculation, raw sensor measurements and a packet sequence number.",
          "Sequence numbers provide a way to check whether packets arrive in order and identify potential losses. The design also included a display refresh requirement of at least once per second, with a target latency of less than two seconds between an event and its appearance on the interface."
        ],
      },
      {
        label: "06 / DESIGN AND TESTING",
        title: "Defining measurable system requirements",
        body: [
          "Testing protocols were established to assess the system's communication, display behaviour and readability. These included checking packet transmission frequency, verifying the information contained in each packet and measuring the graphical interface's refresh rate.",
          "The interface requirements also specified that the current pulse rate should be displayed in a clearly readable text format and update with the latest received data."
        ],
      },
      {
        label: "07 / MY CONTRIBUTION",
        title: "Bringing the software and signal display together",
        body: [
          "My work focused on the software side of the pulse monitoring system, including signal-processing code, data handling and the graphical interface.",
          "I contributed to developing and troubleshooting the software and supporting the integration of the sensor data with the computer-based display. This involved working across the signal-processing and interface components to help create a cohesive monitoring workflow."
        ]
      },
      {
        label: "08 / PROJECT OUTCOME",
        title: "A connected approach to pulse monitoring",
        body: [
          "The project brought together optical sensing, embedded processing, wireless data transmission and a desktop visualisation interface in a single system design.",
          "It provided practical experience in working across hardware and software boundaries, particularly in translating a continuously acquired physiological signal into information that can be presented and interpreted by a user."
        ]
      }
    ]
  },


  "emg-system": {
    number: "05",
    title: "EMG-Controlled System",
    category: "BIOMEDICAL ELECTRONICS",
    subtitle: "Using muscle activity signals to control a servo motor.",
    overview:
      "An electronics project involving EMG signal acquisition, amplification, filtering and motor control.",
    role:
      
      "EMG signal acquisition, electrode setup, instrumentation amplifier and signal-conditioning circuit development, filtering, Arduino programming, servo motor control, circuit assembly, hardware–software integration, testing and troubleshooting, technical reporting and presentation preparation.",
    technologies: ["EMG", "Arduino", "Signal Conditioning", "Servo Motor"],
    sections: [
      {
        label: "01 / THE PROJECT BRIEF",
        title: "Translating muscle activity into movement.",
        body: [
          "This project involved developing an EMG-controlled system that used electrical activity generated by skeletal muscles to control the movement of a servo motor.",
          "The aim was to demonstrate how physiological signals could be acquired, processed and translated into a physical response, creating a simple interface between human muscle activity and electronic control."
        ]
      },
      {
        label: "02 / SIGNAL ACQUISITION",
        title: "Capturing the electrical activity of muscle.",
        body: [
          "Surface electromyography (EMG) was used to detect electrical activity produced during muscle contraction. Electrodes captured the signal, which was then passed through a signal-conditioning stage before being used by the control system.",
          "Signal conditioning helped prepare the acquired EMG signal for further processing and use within the motor-control circuit."
        ]
      },
      {
        label: "03 / SYSTEM OPERATION",
        title: "From muscle flexion to servo movement.",
        body: [
          "The conditioned EMG signal was used to control a servo motor through an Arduino-based system.",
          "When the muscle was flexed, the system triggered the servo to rotate clockwise. When the muscle relaxed, the servo moved back in the opposite direction.",
          "This created a direct relationship between the user's muscle activity and the movement of the motor."
        ],
        note: {
          label: "CONTROL RESPONSE",
          text: "Muscle flexion → Clockwise rotation  |  Muscle relaxation → Return movement"
        }
      },
      {
        label: "04 / PROJECT OUTCOME",
        title: "Demonstrating physiological signal-based control.",
        body: [
          "The project demonstrated how EMG signals could be acquired and conditioned to control an external mechanical component. By linking muscle contraction and relaxation to servo movement, the system provided a practical demonstration of biosignal acquisition and embedded motor control.",
          "The project strengthened my understanding of biomedical instrumentation, signal conditioning and the integration of physiological sensing with electronic control."
        ]
      }
    ],
  },

  "neurostimulator": {
    number: "06",
    title: "Neurostimulator PCB",
    category: "BIOMEDICAL ELECTRONICS",
    subtitle: "Developing a Raspberry Pi-based system to interpret a hidden signal.",
    overview:
      "A biomedical electronics project completed as a final assignment, involving a Raspberry Pi-based system and custom printed circuit boards designed in KiCad.",
    role:
      
      "Independent project ownership from design through implementation, circuit design, component research and selection, KiCad schematic and PCB layout, PCB preparation and assembly, soldering, Raspberry Pi integration, hardware troubleshooting, circuit testing, technical documentation and presentation.",
    technologies: ["Raspberry Pi", "KiCad", "PCB Design", "Biomedical Electronics"],
    sections: [
      {
        label: "01 / PROJECT BRIEF",
        title: "Interpreting a hidden signal.",
        text:
          "The project involved developing an electronic system designed to read and interpret a hidden signal provided as part of the final assignment.",
      },
      {
        label: "02 / PCB DESIGN",
        title: "Designing the circuit boards.",
        text:
          "KiCad was used to design the printed circuit boards, translating the electronic system requirements into custom PCB layouts.",
        images: [
          {
            src: "/assets/neurostimulator/printed-circuit-board.png",
            caption: "PCB design",
          },
        ],
      },
      {
        label: "03 / HARDWARE",
        title: "Building the system.",
        text:
          "The system incorporated Raspberry Pi-based hardware and assembled circuit boards as part of the overall electronic implementation.",
        images: [
          {
            src: "/assets/neurostimulator/motherboard.webp",
            caption: "Hardware board",
          },
          {
            src: "/assets/neurostimulator/boards-assembled.png",
            caption: "Assembled boards",
          },
        ],
      },
      {
        label: "04 / PROJECT OUTCOME",
        title: "From circuit design to hardware.",
        text:
          "The project brought together PCB design, embedded hardware and biomedical electronics in a practical final-assignment build.",
      },
    ],
  },

  "honours-thesis": {
    number: "07",
    title: "Honours Thesis",
    category: "BIOMEDICAL RESEARCH",
    subtitle:
      "Investigating foetal movement monitoring through evidence-based research.",
    overview:
      "An ongoing research project exploring foetal movement monitoring through a structured review of the literature, with the aim of developing a research article for publication in a peer-reviewed journal.",
    role: 
      "Independent research planning and management, systematic literature searching, critical appraisal and synthesis of scientific evidence, identification of research gaps, development of research aims and methodology, evaluation of clinical and engineering approaches, interpretation of findings, academic writing and research article development.",
    technologies: [
      "Systematic Literature Review",
      "PRISMA Guidelines",
      "Meta-analysis",
      "Biomedical Research",
    ],
    image: "",
    sections: [
      {
        label: "01 / RESEARCH FOCUS",
        title: "Investigating foetal movement monitoring.",
        body: [
          "This research explores foetal movement monitoring, examining existing clinical assessment approaches, their limitations and opportunities for further development.",
        ],
      },
      {
        label: "02 / LITERATURE REVIEW",
        title: "Building the evidence base.",
        body: [
          "More than 50 research articles have been reviewed to date. The literature review remains ongoing, with findings being organised to identify key developments, limitations and gaps in current research.",
        ],
      },
      {
        label: "03 / RESEARCH METHODOLOGY",
        title: "A structured approach to evidence synthesis.",
        body: [
          "The research is being developed in accordance with PRISMA guidelines, with a meta-analysis planned where the available evidence and study data allow meaningful comparison.",
        ],
      },
      {
        label: "04 / PROJECT OUTCOME",
        title: "Developing a research article for publication.",
        body: [
          "The project is currently in progress, with the aim of completing the research article by February 2027 and submitting it to a peer-reviewed journal.",
        ],
      },
    ],
  },

  "research": {
    number: "08",
    title: "Research & Investigations",
    category: "BIOMEDICAL RESEARCH",
    subtitle:
      "Exploring biomedical engineering through research, literature reviews and technical investigations.",
    overview:
      "A collection of research activities exploring biomedical engineering, emerging medical technologies and their applications in healthcare.",
    role:
      
      "Independent research planning and management, literature searching and review, critical appraisal and evidence synthesis, investigation of biomedical technologies and bioelectronics, evaluation of engineering principles and technical limitations, analysis and interpretation of scientific findings, identification of research opportunities, technical documentation and academic writing.",
    technologies: [
      "Literature Reviews",
      "Scientific Research",
      "Evidence Analysis",
      "Biomedical Engineering",
    ],
    image: "",
    sections: [
      {
        label: "01 / RESEARCH INTERESTS",
        title: "Exploring biomedical engineering.",
        body: [
          "Investigating areas across biomedical engineering, with an interest in how engineering principles can contribute to medical technologies and healthcare applications.",
        ],
      },
      {
        label: "02 / LITERATURE & EVIDENCE",
        title: "Understanding the research landscape.",
        body: [
          "Reviewing and analysing scientific literature to understand existing approaches, evaluate research findings and identify areas for further investigation.",
        ],
      },
      {
        label: "03 / TECHNICAL INVESTIGATIONS",
        title: "Connecting research with engineering.",
        body: [
          "Exploring technical concepts and developments in biomedical engineering, considering their underlying principles, potential applications and relevance to healthcare.",
        ],
      },
    ],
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

    const galleryImages = project.sections.flatMap((section) =>
    (section.images || []).map((image) => ({
      ...image,
      sectionLabel: section.label,
    }))
  );

  const findingsSection = project.sections.find((section) =>
    /outcome|results|evaluation|findings/i.test(
      `${section.label} ${section.title}`
    )
  );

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

        <div className="project-hero-layout">
          <div className="project-hero-title">
            <h1 className="project-title">
              {project.title}
              <span className="project-title-period">.</span>
            </h1>
            <p className="project-subtitle">{project.subtitle}</p>
          </div>

          <div className="project-hero-overview">
            <span className="eyebrow">ABOUT THE PROJECT</span>
            <p>{project.overview}</p>
          </div>
        </div>
      </header>

      <section className="project-showcase">

        {/* TOP ROW: ABSTRACT AND CONTRIBUTION */}
        <div className="showcase-intro">
          <div className="showcase-contribution">
            <span className="eyebrow">MY CONTRIBUTION</span>
            <p>{project.role}</p>

            {project.duration && (
              <div className="showcase-duration">
                <span className="eyebrow">DURATION</span>
                <p>{project.duration}</p>
              </div>
            )}
          </div>
        </div>

        {/* MIDDLE ROW: VISUALS */}
        {(project.image || galleryImages.length > 0) && (
          <div className="showcase-gallery">
            <div className="showcase-heading">
              <span className="eyebrow">PROJECT VISUALS</span>
              <span className="showcase-count">
                {String(
                  galleryImages.length + (project.image ? 1 : 0)
                ).padStart(2, "0")} FIGURES
              </span>
            </div>

            <div className="showcase-gallery-grid">
              {project.image && (
                <figure className="showcase-figure showcase-feature-image">
                  <img src={project.image} alt={`${project.title} overview`} />
                  <figcaption>01 — Project overview</figcaption>
                </figure>
              )}

              {galleryImages.map((image, index) => (
                <figure className="showcase-figure" key={index}>
                    <img
                    src={image.src}
                    alt={image.alt || image.caption || project.title}
                    onLoad={(event) => {
                      const img = event.currentTarget;
                      img.closest(".showcase-figure")?.classList.toggle(
                        "is-portrait",
                        img.naturalHeight > img.naturalWidth
                      );
                    }}
                  />
                  <figcaption>
                    {image.caption || `Project image ${index + 1}`}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* BOTTOM ROW: OUTCOMES AND PROJECT DETAILS */}
        <div className="showcase-bottom">

          {findingsSection && (
            <div className="showcase-outcomes">
              <span className="eyebrow">FINDINGS & OUTCOMES</span>
              <h2>{findingsSection.title}</h2>

              {findingsSection.body?.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              {findingsSection.note && (
                <div className="showcase-note">
                  <span className="eyebrow">
                    {findingsSection.note.label}
                  </span>
                  <p>{findingsSection.note.text}</p>
                </div>
              )}
            </div>
          )}

          <div className="showcase-details">
            <span className="eyebrow">PROJECT DETAILS</span>

            <div className="showcase-detail-item">
              <span className="eyebrow">DISCIPLINE</span>
              <p>{project.category}</p>
            </div>

            <div className="showcase-detail-item">
              <span className="eyebrow">TOOLS & TECHNOLOGIES</span>
              <div className="project-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </section>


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
