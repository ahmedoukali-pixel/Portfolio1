(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ===== Optional Backend Config (Fill to enable direct cloud storage) ===== */
  const CONTACT_CONFIG = {
    supabaseUrl: '',       // e.g. 'https://YOUR_PROJECT.supabase.co'
    supabaseAnonKey: '',   // your public anon key (safe with hardened RLS)
    formSubmitEmail: 'ahmed.oukali@univ-tiaret.dz',
    enableFormSubmit: true // set false to force mailto fallback only
  };

  /* ===== Resource Links Config (Edit here once uploaded to GitHub or assets/papers/) ===== */
  const RESOURCES_CONFIG = {
    // Tip: Paste either a GitHub/GitHub Pages URL OR a local path like 'assets/papers/PIC12F675_PV_Soiling.pdf'.
    // Leaving a field empty ('') keeps zero 404s and turns the button into a smart "Request PDF / Slides" action.
    canBusSlidesUrl: '',   // e.g. 'https://ahmedoukali-pixel.github.io/can-bus-encyclopedia/'
    pvSoilingPdfUrl: '',   // e.g. 'assets/papers/PIC12F675_Solar_Soiling_Monitoring.pdf'
    greenTinyMlPdfUrl: '', // e.g. 'assets/papers/Green_TinyML_STM32L031.pdf'
    diaInfectPdfUrl: ''    // e.g. 'assets/papers/DiaInfect_Temporal_Audit.pdf'
  };

  const CITATIONS = {
    pvSoiling: `@article{oukali2026pvsoiling,\n  author  = {Oukali, Ahmed},\n  title   = {Low-Cost Solar Panel Soiling Monitoring on PIC12F675},\n  year    = {2026},\n  school  = {Universit\\'{e} Ibn Khaldoun de Tiaret}\n}`,
    greenTinyMl: `@article{oukali2026greentinyml,\n  author  = {Oukali, Ahmed and Boucherit, A.},\n  title   = {Green TinyML Inference on Ultra-Low-Power STM32L031},\n  year    = {2026},\n  note    = {Synthetic benchmark study}\n}`,
    diaInfect: `@misc{oukali2026diainfect,\n  author  = {Oukali, Ahmed},\n  title   = {DiaInfect: Leakage-Free Temporal Benchmark for Blood Culture Risk (ARMD-UTSW)},\n  year    = {2026},\n  url     = {https://github.com/ahmedoukali-pixel/dia-infect}\n}`
  };

  $('#year').textContent = new Date().getFullYear();

  /* ===== Complete Trilingual UI Dictionary (EN / FR / AR) ===== */
  const I18N = {
    en: {
      'a11y.skip': 'Skip to content',
      'brand.name': 'Ahmed Oukali', 'footer.loc': 'Tiaret, Algeria.',
      'nav.flagship': 'AquaSentinel AI', 'nav.research': 'Research', 'nav.projects': 'Projects',
      'nav.experience': 'Experience', 'nav.awards': 'Awards', 'nav.skills': 'Skills',
      'nav.contact': 'Contact', 'nav.menu': 'Menu',
      'hero.badge': 'Master 2 · Open to R&D, Embedded & Edge AI',
      'hero.kicker': 'Ahmed Oukali · Tiaret, Algeria',
      'hero.title': 'Engineering smart hardware that turns raw signals into decisions.',
      'hero.lead': 'Embedded systems and electronics engineer (Master 2, Dec 2026). From custom sensors, multi-layer PCBs, and bare-metal firmware to industrial PLC/SCADA automation and TinyML / Edge AI — built as one coherent system.',
      'hero.ctaProjects': 'Explore Case Studies', 'hero.ctaCv': 'Download CV (FR)', 'hero.ctaContact': 'Get in touch',
      'probe.title': 'Multi-Depth Root-Zone Simulator',
      'probe.black': 'Black Soil', 'probe.red': 'Red Soil', 'probe.brown': 'Brown Soil',
      'probe.colDepth': 'Depth', 'probe.colMoist': 'Root-Zone Moisture Profile',
      'probe.irrigate': 'Irrigation Pulse', 'probe.pause': 'Pause Wave', 'probe.resume': 'Resume Wave',
      'probe.fault': 'Sensor Fault',
      'probe.disclaimer': 'Illustrative TRL-4 simulation (KNN/MLP state logic), not measured field data.',
      'probe.dry': 'DRY', 'probe.opt': 'OPTIMAL', 'probe.sat': 'SATURATED',
      'kpi.rank': 'Ranked in Electronics (Licence)', 'kpi.sme': 'SME 2026 · AgriTech & Biotech',
      'kpi.seminnov': "SEM'INNOV CRTSE Final Phase", 'kpi.auc': 'DiaInfect Temporal ROC-AUC',
      'about.eyebrow': 'Profile', 'about.title': 'Hardware rigor meets intelligent software.',
      'about.p1': "I'm Ahmed Oukali, a Master 2 graduate in Embedded Systems & Electronics at Université Ibn Khaldoun de Tiaret (December 2026), based in Tiaret, Algeria. I design end-to-end systems where custom sensors, analog conditioning, low-level firmware, and Edge AI work as one reliable pipeline.",
      'about.p2': 'Beyond embedded engineering (PIC, dsPIC, STM32, ESP32, Raspberry Pi 5, Altium Designer), I bridge field requirements with industrial automation (Siemens PLC, HMI, SCADA) and real-time supervision interfaces (FastAPI, WebSocket, SQLite).',
      'about.nowLbl': 'Now', 'about.nowVal': 'Technical Team & Commercial at Tassyir Digital Agency (PLC / HMI / SCADA & client-engineering coordination)',
      'about.beforeLbl': 'Before', 'about.beforeVal': 'Software Dev Team & Robotics Instructor at SIINE Academy (Dec 2025 – Apr 2026)',
      'about.langLbl': 'Languages', 'about.langVal': 'Arabic (native) · French (intermediate) · English (intermediate)',
      'about.focusLbl': 'Research Focus', 'about.focusVal': 'Green TinyML, smart sensor reliability, signal conditioning, precision agriculture & computer vision',
      'about.caption': 'Embedded & Edge AI',
      'flag.eyebrow': 'Flagship R&D System', 'flag.title': 'AquaSentinel AI · FLA7PRO',
      'status.dev': 'In Development · TRL-4 Lab PoC',
      'flag.aw1': 'SME 2026 · 2nd AgriTech', 'flag.aw2': "SEM'INNOV · 40/111",
      'flag.lead': 'Multi-depth soil moisture and temperature profiling for root-zone hydrological reconstruction and reliability-aware smart irrigation.',
      'flag.b1': 'Custom multi-depth probe combining helical capacitive electrodes with thermal sensing across the root profile.',
      'flag.b2': 'Analog front-end & signal conditioning stage (TLV272) for stable acquisition before digital filtering.',
      'flag.b3': 'Research on faulty-sensor detection via local neighbor cross-checking and dry / wet / saturated state interpretation.',
      'flag.b4': 'Two months of lab tests across black, red, and brown soils evaluated with KNN and MLP models.',
      'flag.note': 'Transparency note: Full field autonomy and long-term outdoor performance are still under validation; roadmap components are planned, not yet deployed.',
      'pipe.1': 'Custom Probe', 'pipe.1s': 'Helical Capacitive + Temp',
      'pipe.2': 'Conditioning', 'pipe.2s': 'Analog AFE / TLV272',
      'pipe.3': 'Embedded MCU', 'pipe.3s': 'PIC · dsPIC · STM32',
      'pipe.4': 'Sensor Validation', 'pipe.4s': 'Neighbor Cross-Check',
      'pipe.5': 'Edge Inference', 'pipe.5s': 'KNN / MLP State Model',
      'pipe.6': 'Live Supervision', 'pipe.6s': 'FastAPI · WebSocket · SQLite',
      'flag.roadTitle': 'Hardware Roadmap & Recognition',
      'flag.roadText': "Target architecture transitions PIC sensor nodes toward STM32 with nRF24L01 wireless links feeding a Raspberry Pi 5 hub running a FastAPI/WebSocket + SQLite stack. Selected for SME 2026 (2nd, AgriTech & Biotech), SEM'INNOV – CRTSE (ref. SEM26-0081), Moustachir / PAIDEL-DZ EcoShift (Tiaret IJI 2026), and Riwam Innovation Selection (16/60).",
      'flag.platTitle': 'Platform & Documentation',
      'flag.platText': 'Explore the live FLA7PRO dashboard interface and watch hardware demos documented on YouTube @FLA7PRO.',
      'flag.openPlat': 'Open Platform',
      'res.eyebrow': 'Research & Manuscripts', 'res.title': 'Applied R&D & Technical Papers',
      'res.badge': 'Transparent Methodology · Honest Scope',
      'res.p1Meta': 'EMBEDDED SENSING · PV MONITORING', 'res.p1Tag': 'Research Paper',
      'res.p1Title': 'Low-Cost Solar Panel Soiling Monitoring on PIC12F675',
      'res.p1Desc': 'Hardware-efficient embedded monitoring approach for detecting dust and soiling accumulation on photovoltaic modules using an ultra-compact 8-pin PIC12F675 microcontroller, targeting minimal power overhead and proactive cleaning alerts.',
      'res.p2Meta': 'GREEN TINYML · CO-AUTHORED WITH A. BOUCHERIT', 'res.p2Tag': 'Synthetic Benchmark',
      'res.p2Title': 'Green TinyML Inference on Ultra-Low-Power STM32L031',
      'res.p2Desc': 'Joint study with A. Boucherit investigating ultra-low-power machine learning deployment under tight SRAM/Flash budgets on STM32L031 Cortex-M0+ hardware for sustainable edge sensing.',
      'res.p2Note': 'Scope note: Current benchmark metrics are evaluated on synthetic data; physical field deployment is planned as the next step.',
      'res.p3Meta': 'CLINICAL ML AUDIT · ARMD-UTSW (2004–2025)', 'res.p3Tag': 'Retrospective Audit',
      'res.p3Title': 'DiaInfect: Leakage-Free Temporal Benchmark for Blood Culture Risk',
      'res.p3Desc': 'Evaluated 7 tabular ML algorithms (including HistGradientBoosting and Logistic Regression) across 285,359 blood culture requests and 123 engineered features with strict patient-level splitting and temporal holdout (0.761 ROC-AUC, 0.114 AP).',
      'res.p3Note': 'Scope note: Retrospective research prototype only — not for clinical diagnosis; 6,648 positives correspond to ~2.9% prevalence after excluding unresolved cases.',
      'proj.eyebrow': 'Selected Work', 'proj.title': 'Projects & Interactive Case Studies',
      'filter.all': 'All', 'filter.embedded': 'Embedded & PCB', 'filter.ai': 'AI & Data',
      'filter.robotics': 'Robotics & IoT', 'filter.web': 'Web & Edu',
      'exp.eyebrow': 'Background', 'exp.title': 'Experience & Education',
      'exp.workHeading': 'Work Experience', 'exp.eduHeading': 'Education & Credentials',
      'exp.tassyirDate': 'Apr 2026 – Present',
      'exp.tassyirRole': 'Technical Team Member & Commercial',
      'exp.tassyirDesc': 'Industrial automation & digital solutions (PLC upgrades, HMI, SCADA integration), commercial operations, and bridging engineering work with client needs.',
      'exp.siineDate': 'Dec 2025 – Apr 2026',
      'exp.siineRole': 'Software Development Team & Robotics Instructor',
      'exp.siineDesc': 'Contributed to software and web projects (including MAZE GARDEN) and led hands-on robotics instruction and learner mentoring.',
      'edu.m2Date': '7 Dec 2026', 'edu.m2Title': 'Master 2 — Embedded Systems & Electronics',
      'edu.m2': 'Université Ibn Khaldoun de Tiaret, Faculty of Applied Sciences, Dept. of Electrical Engineering.',
      'edu.innovDate': '23 Nov 2025', 'edu.innovTitle': 'Innov Tech — Sidi Abdallah',
      'edu.innov': 'Technical innovation & engineering certification program.',
      'edu.licDate': '6 Aug 2024', 'edu.licTitle': 'Licence — Electronics',
      'edu.lic': 'Université Ibn Khaldoun de Tiaret · Ranked 1st in Electronics.',
      'edu.startupDate': '4 Jul 2024', 'edu.startupTitle': 'Startup Certificate',
      'edu.startup': 'Université Ibn Khaldoun de Tiaret — Entrepreneurship & innovation track.',
      'aw.eyebrow': 'Recognition', 'aw.title': 'Competitions & Distinctions',
      'aw.b1': '2nd Place', 'aw.b2': 'Final Phase', 'aw.b3': '3rd Place',
      'aw.b4': 'Special Prize', 'aw.b5': 'Finalist', 'aw.b6': 'Finalist',
      'aw.sme': 'Official Finalist with AquaSentinel AI. Selected among 16 out of 60 projects in AgriTech & Biotech — 2nd Place in track.',
      'aw.seminnov': 'Selected among 40 projects out of 111 applications in AI & Energy Efficiency.',
      'aw.ecoBadge': 'Selected Cohort', 'aw.ecoTitle': 'Moustachir / PAIDEL-DZ EcoShift',
      'aw.eco': 'Selected for the Tiaret IJI 2026 green entrepreneurship & innovation cohort with AquaSentinel AI for sustainable precision irrigation.',
      'aw.inapi': 'World IP Examiners Day — 3rd Place in the Trademarks category.',
      'aw.invtech': '5G & IoT Hackathon, Sidi Abdellah — Special Prize for smart-city, edge computing, and predictive maintenance concepts.',
      'aw.drone': 'Autonomous agricultural drones: navigation, object detection, and real-time telemetry.',
      'aw.nova': 'Smart-city sustainability track: IoT energy management, traffic optimization, and smart waste prototype.',
      'aw.moreLbl': 'Additional Selections & Programs:',
      'sk.eyebrow': 'Capabilities', 'sk.title': 'Technical Stack & Training',
      'sk.c1': 'Embedded & Microcontrollers', 'sk.c2': 'Firmware & Protocols', 'sk.c3': 'Industrial Automation',
      'sk.c4': 'Electronics, IC & EDA', 'sk.c5': 'AI, TinyML & Computer Vision', 'sk.c6': 'Software, Web & Tools',
      'sk.certHeading': 'Complementary Technical Training',
      'cert.1t': 'Advanced Embedded Systems Design', 'cert.1d': 'RTOS design, embedded C, hardware interfacing, power optimization',
      'cert.2t': 'ROS for Beginners', 'cert.2d': 'Nodes, topics, services, simulation, autonomous navigation',
      'cert.3t': 'Computer Vision for Robotics', 'cert.3d': 'OpenCV, object detection, neural networks, visual SLAM',
      'cert.4t': 'IoT System Architecture', 'cert.4d': 'MQTT, CoAP, sensor networks, cloud integration, security',
      'cert.5t': 'RTOS Programming (FreeRTOS)', 'cert.5d': 'Task scheduling, IPC, memory management, debugging',
      'cert.6t': 'Advanced PCB Design', 'cert.6d': 'Impedance control, signal integrity, EMI/EMC, manufacturing files',
      'ct.eyebrow': 'Contact', 'ct.title': "Let's build something reliable together.",
      'ct.lead': 'Available for engineering roles, PhD/R&D collaborations, and embedded, Edge AI, or industrial automation projects.',
      'ct.acadLbl': 'ACADEMIC EMAIL', 'ct.secLbl': 'ENGINEERING EMAIL', 'ct.phoneLbl': 'PHONE / WHATSAPP',
      'ct.copy': 'Click to copy', 'ct.visit': 'Open profile ↗',
      'ct.formTitle': 'Direct Message', 'ct.formHint': 'Sends directly to my inbox (Supabase / FormSubmit) with automatic email fallback.',
      'ct.nameLbl': 'Your Name', 'ct.namePh': 'Karim Benali',
      'ct.emailLbl': 'Your Email', 'ct.emailPh': 'karim@company.com',
      'ct.subjLbl': 'Topic',
      'ct.opt1': 'Embedded Systems / R&D Opportunity',
      'ct.opt2': 'Edge AI / TinyML Collaboration',
      'ct.opt3': 'AquaSentinel AI / AgriTech',
      'ct.opt4': 'Industrial Automation (PLC / SCADA)',
      'ct.opt5': 'General Inquiry',
      'ct.msgLbl': 'Message', 'ct.msgPh': 'Tell me briefly about your project, lab, or role…',
      'ct.send': 'Send Message ↗', 'ct.sending': 'Sending…',
      'ct.errFill': 'Please enter your name, a valid email, and a message.',
      'ct.okSent': 'Message sent successfully — thank you!',
      'ct.fallback': 'Opening your email client to complete sending…',
      'footer.tag': 'Engineered from silicon to interface.',
      'btn.case': 'Case Study →', 'btn.code': 'Source ↗', 'btn.live': 'Live ↗',
      'res.cite': 'Copy BibTeX', 'res.repo': 'GitHub Repo ↗', 'res.readPdf': 'Read PDF ↗', 'res.reqPdf': 'Request PDF →', 'res.openSlides': 'Open 60 Slides ↗', 'res.reqSlides': 'Request Slides →', 'res.citeCopied': 'BibTeX citation copied', 'btn.close': 'Close', 'demo.badge': 'Interactive Demo', 'copied': 'Copied: '
    },
    fr: {
      'a11y.skip': 'Aller au contenu',
      'brand.name': 'Ahmed Oukali', 'footer.loc': 'Tiaret, Algérie.',
      'nav.flagship': 'AquaSentinel AI', 'nav.research': 'Recherche', 'nav.projects': 'Projets',
      'nav.experience': 'Parcours', 'nav.awards': 'Distinctions', 'nav.skills': 'Compétences',
      'nav.contact': 'Contact', 'nav.menu': 'Menu',
      'hero.badge': 'Master 2 · Ouvert R&D, Embarqué & IA Edge',
      'hero.kicker': 'Ahmed Oukali · Tiaret, Algérie',
      'hero.title': 'Des systèmes embarqués qui transforment les signaux en décisions.',
      'hero.lead': 'Ingénieur en systèmes embarqués et électronique (Master 2, déc. 2026). Capteurs sur mesure, PCB multicouches, firmware bare-metal, automatisation PLC/SCADA et TinyML / IA Edge — conçus comme un système cohérent.',
      'hero.ctaProjects': 'Voir les études de cas', 'hero.ctaCv': 'Télécharger le CV (FR)', 'hero.ctaContact': 'Me contacter',
      'probe.title': 'Simulateur de sonde multi-profondeurs',
      'probe.black': 'Sol noir', 'probe.red': 'Sol rouge', 'probe.brown': 'Sol brun',
      'probe.colDepth': 'Prof.', 'probe.colMoist': 'Profil hydrique racinaire',
      'probe.irrigate': 'Impulsion d’irrigation', 'probe.pause': 'Mettre en pause', 'probe.resume': 'Reprendre',
      'probe.fault': 'Défaut capteur',
      'probe.disclaimer': 'Simulation illustrative TRL-4 (logique KNN/MLP), non issue de mesures terrain.',
      'probe.dry': 'SEC', 'probe.opt': 'OPTIMAL', 'probe.sat': 'SATURÉ',
      'kpi.rank': 'Classé en Électronique (Licence)', 'kpi.sme': 'SME 2026 · AgriTech & Biotech',
      'kpi.seminnov': "SEM'INNOV CRTSE (Phase finale)", 'kpi.auc': 'DiaInfect ROC-AUC temporel',
      'about.eyebrow': 'Profil', 'about.title': "La rigueur matérielle au service de l'intelligence.",
      'about.p1': "Ahmed Oukali, diplômé Master 2 en Systèmes embarqués et Électronique (Université Ibn Khaldoun de Tiaret, décembre 2026). Je conçois des systèmes complets reliant capteurs dédiés, conditionnement analogique, firmware bas niveau et IA Edge.",
      'about.p2': "Au-delà de l'embarqué (PIC, dsPIC, STM32, ESP32, Raspberry Pi 5, Altium Designer), j'interviens en automatisation industrielle (Siemens PLC, IHM, SCADA) et sur des interfaces temps réel (FastAPI, WebSocket, SQLite).",
      'about.nowLbl': 'Actuellement', 'about.nowVal': 'Équipe technique & commercial chez Tassyir Digital Agency (PLC / IHM / SCADA & liaison client)',
      'about.beforeLbl': 'Avant', 'about.beforeVal': 'Développement logiciel & formateur robotique chez SIINE Academy (déc. 2025 – avr. 2026)',
      'about.langLbl': 'Langues', 'about.langVal': 'Arabe (maternelle) · Français (intermédiaire) · Anglais (intermédiaire)',
      'about.focusLbl': 'Axes R&D', 'about.focusVal': 'Green TinyML, fiabilité des capteurs, traitement du signal, agriculture de précision et vision',
      'about.caption': 'Embarqué & IA Edge',
      'flag.eyebrow': 'Projet Phare R&D', 'flag.title': 'AquaSentinel AI · FLA7PRO',
      'status.dev': 'En développement · PoC Lab TRL-4',
      'flag.aw1': 'SME 2026 · 2e AgriTech', 'flag.aw2': "SEM'INNOV · 40/111",
      'flag.lead': "Profilage d'humidité et de température du sol à plusieurs profondeurs pour l'analyse de la zone racinaire et l'irrigation de précision.",
      'flag.b1': 'Sonde sur mesure combinant électrodes capacitives hélicoïdales et mesure thermique multi-niveaux.',
      'flag.b2': 'Étage analogique et conditionnement du signal (TLV272) pour une acquisition fiable avant filtrage.',
      'flag.b3': 'Détection des capteurs défaillants par recoupement local et interprétation sec / humide / saturé.',
      'flag.b4': 'Deux mois d’essais en laboratoire sur sols noir, rouge et brun évalués avec KNN et MLP.',
      'flag.note': "Transparence : l'autonomie complète et les performances terrain restent en cours de validation ; les éléments de feuille de route ne sont pas encore déployés.",
      'pipe.1': 'Sonde dédiée', 'pipe.1s': 'Capacitif hélicoïdal + Temp.',
      'pipe.2': 'Conditionnement', 'pipe.2s': 'Analogique / TLV272',
      'pipe.3': 'MCU Embarqué', 'pipe.3s': 'PIC · dsPIC · STM32',
      'pipe.4': 'Validation', 'pipe.4s': 'Recoupement voisinage',
      'pipe.5': 'Inférence Edge', 'pipe.5s': 'Modèle KNN / MLP',
      'pipe.6': 'Supervision', 'pipe.6s': 'FastAPI · WebSocket · SQLite',
      'flag.roadTitle': 'Feuille de route & distinctions',
      'flag.roadText': "Évolution prévue des nœuds PIC vers STM32 + nRF24L01 reliés à un hub Raspberry Pi 5 (FastAPI/WebSocket + SQLite). Sélectionné : SME 2026 (2e AgriTech & Biotech), SEM'INNOV – CRTSE (SEM26-0081), EcoShift Tiaret IJI 2026 et Riwam (16/60).",
      'flag.platTitle': 'Plateforme & démonstrations',
      'flag.platText': 'Découvrez le tableau de bord FLA7PRO et les démonstrations matérielles sur YouTube @FLA7PRO.',
      'flag.openPlat': 'Ouvrir la plateforme',
      'res.eyebrow': 'Recherche & Travaux', 'res.title': 'R&D Appliquée & Articles Techniques',
      'res.badge': 'Méthodologie transparente · Portée claire',
      'res.p1Meta': 'CAPTEURS EMBARQUÉS · PHOTOVOLTAÏQUE', 'res.p1Tag': 'Article de recherche',
      'res.p1Title': 'Surveillance bas coût de l’encrassement solaire sur PIC12F675',
      'res.p1Desc': 'Conception embarquée économe en ressources pour détecter l’accumulation de poussière sur panneaux photovoltaïques via un microcontrôleur PIC12F675 8 broches avec alertes de maintenance.',
      'res.p2Meta': 'GREEN TINYML · CO-AUTEUR A. BOUCHERIT', 'res.p2Tag': 'Benchmark synthétique',
      'res.p2Title': 'Inférence Green TinyML sur STM32L031 ultra-basse consommation',
      'res.p2Desc': 'Étude conjointe avec A. Boucherit sur le déploiement de modèles ML sous fortes contraintes SRAM/Flash sur cœur Cortex-M0+ STM32L031 pour une mesure autonome durable.',
      'res.p2Note': 'Transparence : Résultats actuels obtenus sur données synthétiques ; validation matérielle terrain planifiée.',
      'res.p3Meta': 'AUDIT ML CLINIQUE · ARMD-UTSW (2004–2025)', 'res.p3Tag': 'Audit rétrospectif',
      'res.p3Title': 'DiaInfect : Benchmark temporel sans fuite pour le risque bactérien',
      'res.p3Desc': 'Comparaison de 7 algorithmes ML (dont HistGradientBoosting et Régression Logistique) sur 285 359 demandes d’hémoculture et 123 variables avec séparation par patient et test temporel (0,761 ROC-AUC, 0,114 AP).',
      'res.p3Note': 'Transparence : Prototype de recherche rétrospectif (non diagnostic clinique) ; les 6 648 positifs représentent ~2,9 % après exclusion des cas non résolus.',
      'proj.eyebrow': 'Sélection', 'proj.title': 'Projets & Études de cas interactives',
      'filter.all': 'Tous', 'filter.embedded': 'Embarqué & PCB', 'filter.ai': 'IA & Données',
      'filter.robotics': 'Robotique & IoT', 'filter.web': 'Web & Édu',
      'exp.eyebrow': 'Parcours', 'exp.title': 'Expérience & Formation',
      'exp.workHeading': 'Expérience professionnelle', 'exp.eduHeading': 'Formation & certificats',
      'exp.tassyirDate': 'Avr. 2026 – Présent',
      'exp.tassyirRole': "Membre de l'équipe technique & Commercial",
      'exp.tassyirDesc': 'Automatisation industrielle (PLC, IHM, SCADA), opérations commerciales et coordination entre ingénierie et besoins clients.',
      'exp.siineDate': 'Déc. 2025 – Avr. 2026',
      'exp.siineRole': 'Développement logiciel & Formateur en robotique',
      'exp.siineDesc': 'Contribution à des projets logiciels et web (MAZE GARDEN) et animation d’ateliers pratiques de robotique.',
      'edu.m2Date': '7 déc. 2026', 'edu.m2Title': 'Master 2 — Systèmes embarqués & Électronique',
      'edu.m2': 'Université Ibn Khaldoun de Tiaret, Faculté des Sciences Appliquées, Génie Électrique.',
      'edu.innovDate': '23 nov. 2025', 'edu.innovTitle': 'Innov Tech — Sidi Abdallah',
      'edu.innov': 'Programme d’innovation technique et d’ingénierie.',
      'edu.licDate': '6 août 2024', 'edu.licTitle': 'Licence — Électronique',
      'edu.lic': 'Université Ibn Khaldoun de Tiaret · Classé premier en Électronique.',
      'edu.startupDate': '4 juil. 2024', 'edu.startupTitle': 'Certificat Startup',
      'edu.startup': 'Université Ibn Khaldoun de Tiaret — Parcours entrepreneuriat et innovation.',
      'aw.eyebrow': 'Distinctions', 'aw.title': 'Concours & Sélections',
      'aw.b1': '2e place', 'aw.b2': 'Phase finale', 'aw.b3': '3e place',
      'aw.b4': 'Prix spécial', 'aw.b5': 'Finaliste', 'aw.b6': 'Finaliste',
      'aw.sme': 'Finaliste officiel (AquaSentinel AI), 16 retenus sur 60 en AgriTech & Biotech — 2e place de la catégorie.',
      'aw.seminnov': 'Sélection phase finale (40 projets sur 111) en IA et efficacité énergétique.',
      'aw.ecoBadge': 'Cohorte sélectionnée', 'aw.ecoTitle': 'Moustachir / PAIDEL-DZ EcoShift',
      'aw.eco': 'Sélectionné pour la cohorte Tiaret IJI 2026 (entrepreneuriat vert et innovation) avec AquaSentinel AI pour l’irrigation de précision durable.',
      'aw.inapi': 'Journée mondiale des examinateurs PI — 3e place, catégorie Marques.',
      'aw.invtech': 'Hackathon 5G & IoT (Sidi Abdellah) — Prix spécial ville intelligente et maintenance prédictive.',
      'aw.drone': 'Drones agricoles autonomes : navigation, détection d’objets et télémétrie.',
      'aw.nova': 'Smart city & durabilité : gestion énergétique IoT, trafic et déchets intelligents.',
      'aw.moreLbl': 'Autres sélections & programmes :',
      'sk.eyebrow': 'Savoir-faire', 'sk.title': 'Compétences & Formations',
      'sk.c1': 'Embarqué & Microcontrôleurs', 'sk.c2': 'Firmware & Protocoles', 'sk.c3': 'Automatisation industrielle',
      'sk.c4': 'Électronique, IC & CAO', 'sk.c5': 'IA, TinyML & Vision', 'sk.c6': 'Logiciel, Web & Outils',
      'sk.certHeading': 'Formations techniques complémentaires',
      'cert.1t': 'Conception avancée de systèmes embarqués', 'cert.1d': 'RTOS, C embarqué, interfaçage matériel, optimisation énergétique',
      'cert.2t': 'ROS pour débutants', 'cert.2d': 'Nœuds, topics, services, simulation et navigation autonome',
      'cert.3t': 'Vision par ordinateur pour la robotique', 'cert.3d': 'OpenCV, détection d’objets, réseaux neuronaux, SLAM visuel',
      'cert.4t': 'Architecture des systèmes IoT', 'cert.4d': 'MQTT, CoAP, réseaux de capteurs, intégration cloud, sécurité',
      'cert.5t': 'Programmation RTOS (FreeRTOS)', 'cert.5d': 'Ordonnancement des tâches, IPC, gestion mémoire et débogage',
      'cert.6t': 'Conception PCB avancée', 'cert.6d': 'Contrôle d’impédance, intégrité du signal, EMI/EMC, dossiers fabrication',
      'ct.eyebrow': 'Contact', 'ct.title': 'Construisons un projet fiable ensemble.',
      'ct.lead': 'Disponible pour des postes d’ingénieur, collaborations R&D/doctorat et projets embarqués, IA Edge ou automatisation.',
      'ct.acadLbl': 'E-MAIL ACADÉMIQUE', 'ct.secLbl': 'E-MAIL INGÉNIERIE', 'ct.phoneLbl': 'TÉLÉPHONE / WHATSAPP',
      'ct.copy': 'Cliquer pour copier', 'ct.visit': 'Ouvrir le profil ↗',
      'ct.formTitle': 'Message direct', 'ct.formHint': 'Envoi direct vers ma boîte (Supabase / FormSubmit) avec secours e-mail.',
      'ct.nameLbl': 'Votre nom', 'ct.namePh': 'Karim Benali',
      'ct.emailLbl': 'Votre e-mail', 'ct.emailPh': 'karim@entreprise.com',
      'ct.subjLbl': 'Sujet',
      'ct.opt1': 'Opportunité Systèmes Embarqués / R&D',
      'ct.opt2': 'Collaboration IA Edge / TinyML',
      'ct.opt3': 'AquaSentinel AI / AgriTech',
      'ct.opt4': 'Automatisation Industrielle (PLC / SCADA)',
      'ct.opt5': 'Demande générale',
      'ct.msgLbl': 'Message', 'ct.msgPh': 'Décrivez brièvement votre projet, laboratoire ou poste…',
      'ct.send': 'Envoyer le message ↗', 'ct.sending': 'Envoi en cours…',
      'ct.errFill': 'Veuillez saisir votre nom, un e-mail valide et un message.',
      'ct.okSent': 'Message envoyé avec succès — merci !',
      'ct.fallback': 'Ouverture de votre messagerie pour finaliser l’envoi…',
      'footer.tag': 'Du silicium jusqu’à l’interface.',
      'btn.case': 'Étude de cas →', 'btn.code': 'Code ↗', 'btn.live': 'Voir ↗',
      'res.cite': 'Copier BibTeX', 'res.repo': 'Dépôt GitHub ↗', 'res.readPdf': 'Lire le PDF ↗', 'res.reqPdf': 'Demander le PDF →', 'res.openSlides': 'Ouvrir les 60 vues ↗', 'res.reqSlides': 'Demander les vues →', 'res.citeCopied': 'Citation BibTeX copiée', 'btn.close': 'Fermer', 'demo.badge': 'Démo interactive', 'copied': 'Copié : '
    },
    ar: {
      'a11y.skip': 'تخطّي إلى المحتوى',
      'brand.name': 'أحمد وكالي', 'footer.loc': 'تيارت، الجزائر.',
      'nav.flagship': 'AquaSentinel AI', 'nav.research': 'الأبحاث', 'nav.projects': 'المشاريع',
      'nav.experience': 'المسار', 'nav.awards': 'الجوائز', 'nav.skills': 'المهارات',
      'nav.contact': 'تواصل', 'nav.menu': 'القائمة',
      'hero.badge': 'ماستر 2 · متاح لفرص البحث والتطوير والأنظمة المدمجة',
      'hero.kicker': 'أحمد وكالي · تيارت، الجزائر',
      'hero.title': 'أبني عتاداً ذكياً يحوّل الإشارات الخام إلى قرارات دقيقة.',
      'hero.lead': 'مهندس أنظمة مدمجة وإلكترونيات (ماستر 2، ديسمبر 2026). من الحساسات المخصصة ولوحات PCB متعددة الطبقات وبرمجة المتحكمات إلى الأتمتة الصناعية PLC/SCADA وـ TinyML والذكاء الاصطناعي الطرفي.',
      'hero.ctaProjects': 'تصفح دراسات الحالة', 'hero.ctaCv': 'تحميل السيرة الذاتية (FR)', 'hero.ctaContact': 'تواصل معي',
      'probe.title': 'محاكي مسبار رطوبة التربة متعدد الأعماق',
      'probe.black': 'تربة سوداء', 'probe.red': 'تربة حمراء', 'probe.brown': 'تربة بنية',
      'probe.colDepth': 'العمق', 'probe.colMoist': 'توزيع الرطوبة في منطقة الجذور',
      'probe.irrigate': 'نبضة ريّ', 'probe.pause': 'إيقاف الموجة', 'probe.resume': 'تشغيل الموجة',
      'probe.fault': 'عطل حساس',
      'probe.disclaimer': 'محاكاة توضيحية لنموذج مخبري TRL-4 (منطق تصنيف KNN/MLP)، وليست قياسات ميدانية فعلية.',
      'probe.dry': 'جافة', 'probe.opt': 'مثالية', 'probe.sat': 'مشبعة',
      'kpi.rank': 'الأول في تخصص الإلكترونيات (ليسانس)', 'kpi.sme': 'SME 2026 · المرتبة 2 AgriTech',
      'kpi.seminnov': "SEM'INNOV CRTSE (المرحلة النهائية)", 'kpi.auc': 'دقة DiaInfect الزمنية (ROC-AUC)',
      'about.eyebrow': 'نبذة', 'about.title': 'دقة الهندسة المادية مع ذكاء البرمجيات.',
      'about.p1': 'أنا أحمد وكالي، خريج ماستر 2 في الأنظمة المدمجة والإلكترونيات بجامعة ابن خلدون بتيارت (ديسمبر 2026). أصمّم أنظمة متكاملة تربط بين الحساسات المخصصة وتكييف الإشارة والـ Firmware والذكاء الاصطناعي الطرفي.',
      'about.p2': 'إلى جانب الأنظمة المدمجة (PIC, dsPIC, STM32, ESP32, Raspberry Pi 5, Altium)، أعمل على الأتمتة الصناعية (Siemens PLC/HMI/SCADA) وبناء واجهات مراقبة فورية (FastAPI, WebSocket, SQLite).',
      'about.nowLbl': 'حالياً', 'about.nowVal': 'عضو الفريق التقني والتجاري في Tassyir Digital Agency (PLC/HMI/SCADA والتنسيق مع العملاء)',
      'about.beforeLbl': 'سابقاً', 'about.beforeVal': 'فريق تطوير البرمجيات ومكوّن روبوتيك في SIINE Academy (ديسمبر 2025 – أفريل 2026)',
      'about.langLbl': 'اللغات', 'about.langVal': 'العربية (لغة أم) · الفرنسية (متوسط) · الإنجليزية (متوسط)',
      'about.focusLbl': 'الاهتمامات البحثية', 'about.focusVal': 'Green TinyML، موثوقية الحساسات، تكييف الإشارة، الزراعة الدقيقة والرؤية الحاسوبية',
      'about.caption': 'أنظمة مدمجة وذكاء اصطناعي',
      'flag.eyebrow': 'المشروع الرئيسي للبحث والتطوير', 'flag.title': 'AquaSentinel AI · FLA7PRO',
      'status.dev': 'قيد التطوير · نموذج مخبري TRL-4',
      'flag.aw1': 'SME 2026 · المرتبة 2 AgriTech', 'flag.aw2': "SEM'INNOV · 40/111",
      'flag.lead': 'نظام لقياس رطوبة وحرارة التربة في عدة أعماق لإعادة بناء حالة منطقة الجذور ودعم قرارات الري الذكي.',
      'flag.b1': 'مسبار مخصص يجمع بين أقطاب سعوية حلزونية واستشعار حراري متعدد المستويات.',
      'flag.b2': 'مرحلة تكييف وتضخيم إشارة تناظرية (TLV272) لرفع استقرار القراءات قبل المعالجة الرقمية.',
      'flag.b3': 'البحث في كشف الحساسات المعطلة عبر المقارنة المحلية وتصنيف التربة (جافة، رطبة، مشبعة).',
      'flag.b4': 'شهرَان من التجارب المخبرية على التربة السوداء والحمراء والبنية باستخدام KNN وMLP.',
      'flag.note': 'ملاحظة شفافية: الاستقلالية الكاملة والأداء الميداني طويل المدى لا يزالان قيد التحقق والتطوير؛ عناصر خارطة الطريق مخطّطة وليست منشورة بعد.',
      'pipe.1': 'المسبار المخصص', 'pipe.1s': 'سعوي حلزوني + حرارة',
      'pipe.2': 'تكييف الإشارة', 'pipe.2s': 'مرحلة تناظرية TLV272',
      'pipe.3': 'المتحكم المدمج', 'pipe.3s': 'PIC · dsPIC · STM32',
      'pipe.4': 'التحقق من القراءة', 'pipe.4s': 'مقارنة الحساسات المجاورة',
      'pipe.5': 'الاستدلال الطرفي', 'pipe.5s': 'نموذج KNN / MLP',
      'pipe.6': 'مراقبة فورية', 'pipe.6s': 'FastAPI · WebSocket · SQLite',
      'flag.roadTitle': 'خارطة التطوير والاعتمادات',
      'flag.roadText': 'الانتقال المستهدف من عقد PIC إلى STM32 مع روابط nRF24L01 مرتبطة بمحور Raspberry Pi 5 (FastAPI/WebSocket + SQLite). تم اختيار المشروع في SME 2026 (المرتبة 2) وSEM\'INNOV – CRTSE (40/111) وEcoShift IJI 2026 وRiwam (16/60).',
      'flag.platTitle': 'المنصة والتوثيق',
      'flag.platText': 'تصفّح واجهة منصة FLA7PRO التجريبية وشاهد الفيديوهات الموثّقة على قناة YouTube @FLA7PRO.',
      'flag.openPlat': 'فتح المنصة',
      'res.eyebrow': 'الأبحاث والأوراق التقنية', 'res.title': 'البحث التطبيقي والأوراق العلمية',
      'res.badge': 'منهجية شفافة · نطاق واضح',
      'res.p1Meta': 'استشعار مدمج · الألواح الشمسية', 'res.p1Tag': 'ورقة بحثية',
      'res.p1Title': 'مراقبة اتساخ الألواح الشمسية بتكلفة منخفضة عبر PIC12F675',
      'res.p1Desc': 'تصميم عتاد مدمج منخفض الاستهلاك لرصد تراكم الغبار والاتساخ على الألواح الشمسية باستخدام متحكم PIC12F675 مدمج (8 أرجل) لإطلاق تنبيهات الصيانة الاستباقية.',
      'res.p2Meta': 'GREEN TINYML · بالاشتراك مع أ. بوشريط', 'res.p2Tag': 'تجارب ببيانات اصطناعية',
      'res.p2Title': 'استدلال Green TinyML على متحكم STM32L031 فائق التوفير للطاقة',
      'res.p2Desc': 'دراسة مشتركة مع أ. بوشريط لاستكشاف تشغيل نماذج التعلم الآلي المصغّر ضمن قيود ذاكرة SRAM/Flash صارمة على معالج STM32L031 للاستشعار الطرفي المستدام.',
      'res.p2Note': 'ملاحظة نطاق: النتائج الحالية مبنية على بيانات اصطناعية، والنشر الميداني الفعلي مخطّط كمرحلة قادمة.',
      'res.p3Meta': 'تدقيق تعلم آلي طبي · ARMD-UTSW (2004–2025)', 'res.p3Tag': 'دراسة استرجاعية',
      'res.p3Title': 'DiaInfect: تقييم زمني بلا تسريب بيانات لخطر العدوى البكتيرية',
      'res.p3Desc': 'مقارنة 7 خوارزميات تعلم آلي (منها HistGradientBoosting وLogistic Regression) عبر 285,359 طلب مزرعة دم و123 متغيراً مع فصل على مستوى المريض واختبار زمني (0.761 ROC-AUC و0.114 AP).',
      'res.p3Note': 'ملاحظة نطاق: نموذج بحثي استرجاعي وليس أداة تشخيص سريري؛ نسبة الانتشار ~2.9% محسوبة بعد استبعاد الحالات غير المحسومة.',
      'proj.eyebrow': 'أعمال مختارة', 'proj.title': 'المشاريع ودراسات الحالة التفاعلية',
      'filter.all': 'الكل', 'filter.embedded': 'مدمج و PCB', 'filter.ai': 'ذكاء وبيانات',
      'filter.robotics': 'روبوتيك و IoT', 'filter.web': 'ويب وتعليم',
      'exp.eyebrow': 'المسار', 'exp.title': 'الخبرة والتعليم',
      'exp.workHeading': 'الخبرة العملية', 'exp.eduHeading': 'الشهادات والتكوين',
      'exp.tassyirDate': 'أفريل 2026 – حالياً',
      'exp.tassyirRole': 'عضو الفريق التقني والتجاري',
      'exp.tassyirDesc': 'الأتمتة الصناعية والحلول الرقمية (تحديثات PLC وHMI وSCADA)، العمليات التجارية، والربط بين الهندسة واحتياجات الزبائن.',
      'exp.siineDate': 'ديسمبر 2025 – أفريل 2026',
      'exp.siineRole': 'عضو تطوير البرمجيات ومكوّن روبوتيك',
      'exp.siineDesc': 'المساهمة في مشاريع برمجية وويب (مثل MAZE GARDEN) وتأطير الورشات التطبيقية في الروبوتيك.',
      'edu.m2Date': '7 ديسمبر 2026', 'edu.m2Title': 'ماستر 2 — الأنظمة المدمجة والإلكترونيات',
      'edu.m2': 'جامعة ابن خلدون بتيارت، كلية العلوم التطبيقية، قسم الهندسة الكهربائية.',
      'edu.innovDate': '23 نوفمبر 2025', 'edu.innovTitle': 'Innov Tech — سيدي عبد الله',
      'edu.innov': 'برنامج الابتكار التقني والهندسي.',
      'edu.licDate': '6 أوت 2024', 'edu.licTitle': 'ليسانس — إلكترونيات',
      'edu.lic': 'جامعة ابن خلدون بتيارت · المرتبة الأولى في تخصص الإلكترونيات.',
      'edu.startupDate': '4 جويلية 2024', 'edu.startupTitle': 'شهادة مؤسسة ناشئة (Startup)',
      'edu.startup': 'جامعة ابن خلدون بتيارت — مسار المقاولاتية والابتكار.',
      'aw.eyebrow': 'التميز', 'aw.title': 'المسابقات والجوائز',
      'aw.b1': 'المرتبة 2', 'aw.b2': 'المرحلة النهائية', 'aw.b3': 'المرتبة 3',
      'aw.b4': 'جائزة خاصة', 'aw.b5': 'متأهل نهائي', 'aw.b6': 'متأهل نهائي',
      'aw.sme': 'متأهل نهائي رسمي بمشروع AquaSentinel AI ضمن 16 من 60 مشروعاً — المرتبة الثانية في مسار AgriTech & Biotech.',
      'aw.seminnov': 'اختيار للمرحلة النهائية ضمن 40 من 111 مشروعاً في الذكاء الاصطناعي والنجاعة الطاقوية.',
      'aw.ecoBadge': 'اختيار رسمي', 'aw.ecoTitle': 'مستشير / PAIDEL-DZ EcoShift',
      'aw.eco': 'اختيار رسمي ضمن دفعة تيارت (Tiaret IJI 2026) لبرنامج المقاولاتية الخضراء والابتكار بمشروع AquaSentinel AI للري الذكي المستدام.',
      'aw.inapi': 'اليوم العالمي لفاحصي الملكية الفكرية — المرتبة الثالثة في فئة العلامات التجارية.',
      'aw.invtech': 'هاكاثون الجيل الخامس وإنترنت الأشياء — جائزة خاصة لحلول المدن الذكية والصيانة التنبؤية.',
      'aw.drone': 'طائرات مسيّرة زراعية ذاتية: الملاحة، كشف الأجسام ونقل البيانات الفوري.',
      'aw.nova': 'مسار الاستدامة والمدن الذكية: إدارة الطاقة بـ IoT وتحسين المرور والنفايات.',
      'aw.moreLbl': 'اختيارات وبرامج إضافية:',
      'sk.eyebrow': 'القدرات', 'sk.title': 'المهارات والتكوينات التقنية',
      'sk.c1': 'الأنظمة المدمجة والمتحكمات', 'sk.c2': 'الـ Firmware والبروتوكولات', 'sk.c3': 'الأتمتة الصناعية',
      'sk.c4': 'الإلكترونيات والدوائر و EDA', 'sk.c5': 'الذكاء الاصطناعي و TinyML والرؤية', 'sk.c6': 'البرمجيات والويب والأدوات',
      'sk.certHeading': 'التكوينات التقنية التكميلية',
      'cert.1t': 'تصميم الأنظمة المدمجة المتقدم', 'cert.1d': 'أنظمة الزمن الحقيقي RTOS، لغة C المدمجة، ربط العتاد، وترشيد الطاقة',
      'cert.2t': 'أساسيات ROS للروبوتيك', 'cert.2d': 'العقد، القنوات، الخدمات، المحاكاة والملاحة الذاتية',
      'cert.3t': 'الرؤية الحاسوبية للروبوتيك', 'cert.3d': 'OpenCV، كشف الأجسام، الشبكات العصبية و Visual SLAM',
      'cert.4t': 'معمارية أنظمة إنترنت الأشياء IoT', 'cert.4d': 'MQTT، CoAP، شبكات الحساسات، الربط السحابي والأمن',
      'cert.5t': 'برمجة أنظمة الزمن الحقيقي (FreeRTOS)', 'cert.5d': 'جدولة المهام، التواصل بين المهام، إدارة الذاكرة والتصحيح',
      'cert.6t': 'تصميم لوحات PCB المتقدم', 'cert.6d': 'التحكم في الممانعة، سلامة الإشارة، EMI/EMC وملفات التصنيع',
      'ct.eyebrow': 'التواصل', 'ct.title': 'لنبنِ معاً مشروعاً متقناً وموثوقاً.',
      'ct.lead': 'متاح لفرص العمل الهندسي، التعاون البحثي أو الدكتوراه، ومشاريع الأنظمة المدمجة والذكاء الاصطناعي الطرفي والأتمتة الصناعية.',
      'ct.acadLbl': 'البريد الأكاديمي', 'ct.secLbl': 'البريد الهندسي', 'ct.phoneLbl': 'الهاتف / واتساب',
      'ct.copy': 'اضغط للنسخ', 'ct.visit': 'فتح الحساب ↗',
      'ct.formTitle': 'رسالة مباشرة', 'ct.formHint': 'تُرسل مباشرة إلى بريدي (Supabase / FormSubmit) مع بديل تلقائي لتطبيق البريد.',
      'ct.nameLbl': 'الاسم', 'ct.namePh': 'كريم بن علي',
      'ct.emailLbl': 'البريد الإلكتروني', 'ct.emailPh': 'karim@company.com',
      'ct.subjLbl': 'الموضوع',
      'ct.opt1': 'فرصة أنظمة مدمجة / بحث وتطوير',
      'ct.opt2': 'تعاون ذكاء اصطناعي طرفي / TinyML',
      'ct.opt3': 'مشروع AquaSentinel AI / تكنولوجيا زراعية',
      'ct.opt4': 'أتمتة صناعية (PLC / SCADA)',
      'ct.opt5': 'استفسار عام',
      'ct.msgLbl': 'الرسالة', 'ct.msgPh': 'أخبرني باختصار عن مشروعك أو الفرصة…',
      'ct.send': 'إرسال الرسالة ↗', 'ct.sending': 'جارٍ الإرسال…',
      'ct.errFill': 'يرجى إدخال الاسم، بريد إلكتروني صحيح، ونص الرسالة.',
      'ct.okSent': 'تم إرسال رسالتك بنجاح — شكراً لتواصلك!',
      'ct.fallback': 'جارٍ فتح تطبيق البريد لإتمام الإرسال…',
      'footer.tag': 'من الدائرة الإلكترونية إلى الواجهة.',
      'btn.case': 'دراسة الحالة ←', 'btn.code': 'المصدر ↗', 'btn.live': 'معاينة ↗',
      'res.cite': 'نسخ BibTeX', 'res.repo': 'مستودع GitHub ↗', 'res.readPdf': 'قراءة PDF ↗', 'res.reqPdf': 'طلب النسخة PDF ←', 'res.openSlides': 'فتح الـ 60 شريحة ↗', 'res.reqSlides': 'طلب الشرائح ←', 'res.citeCopied': 'تم نسخ الاستشهاد المرجعي BibTeX', 'btn.close': 'إغلاق', 'demo.badge': 'تجربة تفاعلية', 'copied': 'تم النسخ: '
    }
  };

  /* ===== Projects & Interactive Case Studies (10 Curated Works) ===== */
  const PROJECTS = [
    {
      id: 'diainfect',
      cat: 'ai',
      span2: true,
      statusType: 'dev',
      status: { en: 'Research Prototype', fr: 'Prototype de recherche', ar: 'نموذج بحثي' },
      title: {
        en: 'DiaInfect — Bacterial Infection Risk AI',
        fr: 'DiaInfect — Risque d’infection bactérienne (IA)',
        ar: 'DiaInfect — تقدير خطر العدوى البكتيرية بالذكاء الاصطناعي'
      },
      summary: {
        en: 'End-to-end ML pipeline estimating pathogen-positive blood culture probability from public hospital EHR data (ARMD-UTSW, 2004–2025) with patient-level split and temporal holdout.',
        fr: 'Pipeline ML complet estimant la probabilité d’hémoculture positive sur données hospitalières publiques (ARMD-UTSW, 2004–2025) avec séparation patient et test temporel.',
        ar: 'سير عمل تعلم آلي متكامل لتقدير احتمالية إيجابية مزرعة الدم انطلاقاً من بيانات مستشفى عامة (2004–2025) مع فصل على مستوى المريض واختبار زمني صارم.'
      },
      metrics: [
        { v: '285,359', l: { en: 'Requests', fr: 'Demandes', ar: 'طلب' } },
        { v: '0.761', l: { en: 'Temp. AUC', fr: 'AUC temp.', ar: 'AUC زمني' } },
        { v: '123', l: { en: 'Features', fr: 'Variables', ar: 'متغير' } }
      ],
      tags: ['Python', 'scikit-learn', '7 Algorithms', 'Temporal Audit'],
      url: 'https://github.com/ahmedoukali-pixel/dia-infect',
      case: {
        problem: {
          en: 'Standard random splits leak patient history in clinical datasets. The challenge was building a leak-free retrospective benchmark across 285,359 blood culture requests (6,648 positive; ~2.9% test prevalence after excluding unresolved cases).',
          fr: 'Les séparations aléatoires créent des fuites de données patient. L’enjeu était un benchmark rétrospectif sans fuite sur 285 359 demandes (6 648 positives ; prévalence ~2,9 % après exclusion des cas non résolus).',
          ar: 'التقسيم العشوائي في البيانات الطبية يسرّب بيانات المرضى؛ التحدي كان بناء تقييم زمني نزيه لـ 285,359 طلباً (6,648 إيجابية؛ بنسبة ~2.9% بعد استبعاد الحالات غير المحسومة).'
        },
        approach: {
          en: 'Data cleaning, target definition, engineering of 123 tabular features, comparison of 7 algorithms (including HistGradientBoosting and Logistic Regression), patient-level splitting, temporal holdout, and data quality audit.',
          fr: 'Préparation des données, ingénierie de 123 variables, comparaison de 7 algorithmes (dont HistGradientBoosting et Régression Logistique), séparation par patient et audit qualité.',
          ar: 'تنظيف البيانات، هندسة 123 خاصية، مقارنة 7 خوارزميات (منها HistGradientBoosting وLogistic Regression)، فصل على مستوى المريض وتدقيق جودة البيانات.'
        },
        outcome: {
          en: 'Achieved 0.761 ROC-AUC and 0.114 average precision on the temporal holdout set. Explicitly documented as a retrospective research prototype — NOT a clinical diagnostic tool; external validation is required.',
          fr: 'ROC-AUC temporel de 0,761 et précision moyenne de 0,114. Prototype de recherche rétrospectif (non diagnostic clinique) nécessitant une validation externe.',
          ar: 'حقق ROC-AUC بقيمة 0.761 ومتوسط دقة 0.114. نموذج بحثي استرجاعي وليس أداة تشخيص سريرية، ويتطلب تحققاً خارجياً.'
        }
      }
    },
    {
      id: 'paint-ai',
      cat: 'embedded',
      statusType: 'done',
      demo: 'rgb',
      status: { en: 'Completed & Tested', fr: 'Réalisé & testé', ar: 'منجز ومختبَر' },
      title: {
        en: 'Smart Paint Color Detection & Mixing',
        fr: 'Détection couleur & mélange peinture auto',
        ar: 'كشف ألوان دهان السيارات وحساب نسب المزج'
      },
      summary: {
        en: 'Embedded AI assistant helping automotive painters match colors and compute mixing proportions via LCD + PC interface and low-level Assembly firmware.',
        fr: 'Système embarqué d’aide à la reproduction des teintes auto avec écran LCD, interface PC et firmware bas niveau en Assembleur.',
        ar: 'نظام مدمج يساعد مختصي دهان السيارات على مطابقة اللون وحساب نسب المزج عبر شاشة LCD وواجهة حاسوب وبرمجة Assembly.'
      },
      tags: ['Assembly', 'Embedded AI', 'LCD + PC', 'RGB'],
      case: {
        problem: {
          en: 'Reproducing exact automotive paint tones manually is time-consuming and sensitive to human error.',
          fr: 'La reproduction manuelle exacte des teintes automobiles demande du temps et reste sujette aux erreurs.',
          ar: 'إعادة مطابقة درجات دهان السيارات يدوياً تستغرق وقتاً وتتعرض للأخطاء البشرية.'
        },
        approach: {
          en: 'Built a compact embedded unit running low-level Assembly firmware with AI color identification, LCD feedback, and a PC-linked dashboard for formula inspection. Initial testing focused on RGB with wider-gamut target support.',
          fr: 'Firmware bas niveau en Assembleur, identification IA, écran LCD et interface PC. Premiers tests en RGB vers une gamme plus large.',
          ar: 'تطوير وحدة مدمجة بـ Assembly مع ذكاء اصطناعي لتحديد اللون وشاشة LCD وواجهة حاسوب؛ اختبارات أولية بنطاق RGB.'
        },
        outcome: {
          en: 'Functional, tested prototype. Controller model and proprietary mixing algorithms remain confidential.',
          fr: 'Prototype fonctionnel et testé. Le contrôleur et les algorithmes propriétaires restent confidentiels.',
          ar: 'نموذج عملي تم اختباره بنجاح. نوع المتحكم والخوارزميات الداخلية تبقى سرية.'
        }
      }
    },
    {
      id: 'pcb-catar',
      cat: 'embedded',
      span2: true,
      statusType: 'done',
      status: { en: 'Completed', fr: 'Réalisé', ar: 'مكتمل' },
      title: {
        en: 'PCB CATAR COLAR — Multi-Layer Design',
        fr: 'PCB CATAR COLAR — Conception multicouche',
        ar: 'تصميم لوحة PCB متعددة الطبقات (CATAR COLAR)'
      },
      summary: {
        en: 'Multi-layer board engineered for signal integrity, power distribution, EMI/EMC discipline, and thermal constraints. Click a 3D render to inspect.',
        fr: 'Circuit imprimé multicouche intégrant intégrité du signal, distribution de puissance, EMI/EMC et contraintes thermiques. Cliquez pour agrandir.',
        ar: 'لوحة دوائر مطبوعة متعددة الطبقات مع مراعاة سلامة الإشارة وتوزيع الطاقة والتوافق الكهرومغناطيسي والتبريد. اضغط على الصورة للتكبير.'
      },
      tags: ['Altium Designer', 'Signal Integrity', 'EMI/EMC', 'Thermal'],
      pcbThumbs: [
        { src: 'ahmed-assets/pcb-top.webp', cap: 'PCB CATAR COLAR — Top 3D Render' },
        { src: 'ahmed-assets/pcb-chip.webp', cap: 'PCB CATAR COLAR — Microcontroller Side Render' }
      ],
      case: {
        problem: {
          en: 'Compact embedded systems suffer noise, crosstalk, and heat concentration without deliberate PCB stack-up and routing.',
          fr: 'Les cartes compactes souffrent de bruit et d’échauffement sans routage et empilement maîtrisés.',
          ar: 'اللوحات المدمجة تعاني من التشويش والحرارة إذا لم يُراعَ تخطيط الطبقات والمسارات بدقة.'
        },
        approach: {
          en: 'Designed architecture, power/ground planes, component placement, and routing prioritizing thermal dissipation and clean return paths.',
          fr: 'Architecture, plans d’alimentation, placement et routage en priorisant la dissipation thermique et les chemins de retour.',
          ar: 'تخطيط المعمارية ومسارات الطاقة والأرضي والتوزيع الحراري لضمان مسارات عودة نظيفة للإشارة.'
        },
        outcome: {
          en: 'Completed multi-layer design verified through 3D visualization and design-rule inspection.',
          fr: 'Conception multicouche finalisée et vérifiée en rendu 3D et DRC.',
          ar: 'تصميم نهائي متعدد الطبقات تم التحقق منه بالعرض ثلاثي الأبعاد وفحص قواعد التصميم.'
        }
      }
    },
    {
      id: 'can-encyclopedia',
      cat: 'web',
      statusType: 'done',
      demo: 'can',
      isLive: true,
      resourceKey: 'canBusSlidesUrl',
      status: { en: '60-Slide Interactive Guide', fr: 'Guide interactif · 60 vues', ar: 'موسوعة تفاعلية · 60 شريحة' },
      title: {
        en: 'CAN Bus Interactive Encyclopedia',
        fr: 'Encyclopédie interactive du Bus CAN',
        ar: 'موسوعة بروتوكول CAN Bus التفاعلية'
      },
      summary: {
        en: '60-slide interactive engineering reference explaining CAN 2.0A/B frames, bitwise arbitration, bit timing, error confinement, and automotive/industrial diagnostics.',
        fr: 'Référence technique interactive de 60 diapositives couvrant les trames CAN 2.0A/B, l’arbitrage bit à bit, le bit timing et la gestion des erreurs.',
        ar: 'مرجع هندسي تفاعلي من 60 شريحة يشرح إطارات CAN 2.0A/B، التحكيم بالبت، توقيت الإشارة، وإدارة الأخطاء في الأنظمة الصناعية والسيارات.'
      },
      tags: ['CAN Bus', 'Embedded Comms', '60 Slides', 'Interactive UI'],
      case: {
        problem: {
          en: 'Engineers and students often struggle to bridge abstract ISO 11898 specifications with real frame arbitration and transceiver timing.',
          fr: 'Les étudiants et ingénieurs peinent souvent à relier la norme ISO 11898 à l’arbitrage réel et au timing physique.',
          ar: 'يجد الطلبة والمهندسون صعوبة في ربط مواصفة ISO 11898 النظرية بكيفية التحكيم والتوقيت الفعلي على الناقل.'
        },
        approach: {
          en: 'Structured 60 progressive visual slides covering physical differential signaling, frame fields, CRC/stuffing, error counters (TEC/REC), and practical debugging.',
          fr: 'Conception de 60 diapositives progressives : couche différentielle, champs de trame, CRC/bit-stuffing, compteurs d’erreurs et diagnostic.',
          ar: 'بناء 60 شريحة بصرية متدرجة تغطي الإشارة التفاضلية، حقول الإطار، CRC، عدادات الأخطاء والتشخيص العملي.'
        },
        outcome: {
          en: 'Reusable educational & engineering reference supporting embedded networking instruction.',
          fr: 'Support pédagogique et technique complet pour l’enseignement des réseaux embarqués.',
          ar: 'مرجع تعليمي وهندسي جاهز لدعم تكوين المهندسين في شبكات الأنظمة المدمجة.'
        }
      }
    },
    {
      id: 'robot',
      cat: 'robotics',
      statusType: 'done',
      demo: 'bfs',
      status: { en: 'Completed', fr: 'Réalisé', ar: 'مكتمل' },
      title: {
        en: 'Autonomous Robot with AI Vision',
        fr: 'Robot autonome avec vision par IA',
        ar: 'روبوت ذاتي القيادة برؤية ذكية'
      },
      summary: {
        en: 'Embedded robotics platform integrating onboard computer vision for object recognition and autonomous navigation. Includes an interactive BFS pathfinder demo.',
        fr: 'Plateforme robotique intégrant la vision embarquée et la navigation autonome. Inclut une démo interactive de recherche de chemin BFS.',
        ar: 'منصة روبوتية تستخدم الرؤية الحاسوبية المدمجة للتعرّف على الأجسام والملاحة الذاتية. تتضمن محاكي بحث عن المسار (BFS).'
      },
      tags: ['ESP32', 'TF Lite', 'OpenCV', 'ROS'],
      url: 'https://github.com/ahmedoukali-pixel/autonomous-robot',
      case: {
        problem: { en: 'Bringing real-time perception and obstacle navigation onto constrained embedded hardware.', fr: 'Embarquer la perception temps réel sur un matériel contraint.', ar: 'تشغيل الرؤية والملاحة الفورية على عتاد محدود الموارد.' },
        approach: { en: 'Combined ESP32 actuation with TensorFlow Lite inference, OpenCV vision pipeline, and ROS orchestration.', fr: 'ESP32 couplé à TF Lite, OpenCV et ROS.', ar: 'دمج ESP32 مع TensorFlow Lite وOpenCV وROS.' },
        outcome: { en: 'Working autonomous navigation and object detection prototype.', fr: 'Prototype fonctionnel de navigation et détection.', ar: 'نموذج عملي للملاحة الذاتية واكتشاف الأجسام.' }
      }
    },
    {
      id: 'lighting',
      cat: 'robotics',
      statusType: 'done',
      demo: 'light',
      status: { en: 'Completed', fr: 'Réalisé', ar: 'مكتمل' },
      title: {
        en: 'Smart Lighting Control System',
        fr: 'Système d’éclairage intelligent',
        ar: 'نظام التحكم الذكي في الإضاءة'
      },
      summary: {
        en: 'Remote lighting management and energy optimization powered by ESP32, MQTT telemetry, Wi-Fi/BLE, React Native, and cloud API.',
        fr: 'Pilotage à distance et optimisation énergétique via ESP32, MQTT, Wi-Fi/BLE, React Native et API cloud.',
        ar: 'تحكم عن بُعد وترشيد طاقوي باستخدام ESP32 وMQTT وتطبيق React Native وواجهة سحابية.'
      },
      tags: ['ESP32', 'MQTT', 'React Native', 'TensorFlow'],
      url: 'https://github.com/ahmedoukali-pixel/lighting-control',
      case: {
        problem: { en: 'Static lighting wastes power across residential and commercial spaces.', fr: 'L’éclairage fixe engendre un gaspillage énergétique.', ar: 'الإضاءة التقليدية تستهلك طاقة زائدة دون تحكم تكيفي.' },
        approach: { en: 'Connected ESP32 control nodes over Wi-Fi/BLE and MQTT to a cloud API and mobile interface with adaptive dimming logic.', fr: 'Nœuds ESP32 via MQTT, API cloud et application mobile avec gradation adaptative.', ar: 'ربط عقد ESP32 عبر MQTT بواجهة سحابية وتطبيق موبايل مع خوارزمية تعتيم تكيفي.' },
        outcome: { en: 'End-to-end remote control and supervision system.', fr: 'Système complet de supervision et contrôle à distance.', ar: 'نظام متكامل للمراقبة والتحكم عن بُعد.' }
      }
    },
    {
      id: 'maze-garden',
      cat: 'web',
      statusType: 'done',
      isLive: true,
      status: { en: 'Live Web App', fr: 'En ligne', ar: 'منشور على الويب' },
      title: { en: 'MAZE GARDEN Web Platform', fr: 'Plateforme web MAZE GARDEN', ar: 'منصة الويب التفاعلية MAZE GARDEN' },
      summary: {
        en: 'Interactive browser-based gaming and puzzle platform built with clean responsive HTML5, CSS3, and JavaScript at SIINE Academy.',
        fr: 'Plateforme web interactive de jeux et énigmes (HTML5, CSS3, JS) réalisée au sein de SIINE Academy.',
        ar: 'منصة ألعاب وألغاز تفاعلية على الويب بـ HTML5 وCSS3 وJavaScript ضمن SIINE Academy.'
      },
      tags: ['HTML5', 'CSS3', 'JavaScript', 'UI Design'],
      url: 'https://hostinghosting144-star.github.io/MAZE_GARDEN/',
      case: {
        problem: { en: 'Delivering an engaging, responsive puzzle experience directly in the browser for learners.', fr: 'Offrir une expérience ludique fluide directement dans le navigateur.', ar: 'تقديم تجربة ألغاز تفاعلية سريعة ومتجاوبة داخل المتصفح.' },
        approach: { en: 'Modular vanilla JS game state with lightweight responsive CSS layout deployed on GitHub Pages.', fr: 'JavaScript léger et CSS responsive sur GitHub Pages.', ar: 'بنية JavaScript خفيفة وتصميم متجاوب منشور عبر GitHub Pages.' },
        outcome: { en: 'Live web application used during SIINE Academy activities.', fr: 'Application en ligne utilisée lors des activités SIINE Academy.', ar: 'تطبيق منشور ومستخدم في أنشطة الأكاديمية.' }
      }
    },
    {
      id: 'drought',
      cat: 'ai',
      statusType: 'dev',
      status: { en: 'In Development', fr: 'En développement', ar: 'قيد التطوير' },
      title: { en: 'Drought Prediction & Water Stress', fr: 'Prédiction de sécheresse & stress hydrique', ar: 'التنبؤ بالجفاف وتحليل الإجهاد المائي' },
      summary: {
        en: 'Applying KNN and MLP models to environmental and climate time-series for early water-stress assessment in precision irrigation.',
        fr: 'Application des modèles KNN et MLP aux données climatiques pour anticiper le stress hydrique.',
        ar: 'تطبيق نماذج KNN وMLP على بيانات مناخية وبيئية لتوقع الإجهاد المائي المبكر.'
      },
      tags: ['Python', 'KNN', 'MLP', 'AgriTech'],
      case: {
        problem: { en: 'Anticipating irrigation stress before crop damage occurs.', fr: 'Anticiper le stress hydrique avant la détérioration des cultures.', ar: 'رصد الإجهاد المائي قبل تضرر المحاصيل.' },
        approach: { en: 'Feature exploration and baseline model comparison across environmental variables.', fr: 'Exploration et comparaison de modèles KNN/MLP.', ar: 'دراسة المتغيرات ومقارنة نماذج KNN وMLP.' },
        outcome: { en: 'Ongoing R&D supporting the AquaSentinel AI roadmap.', fr: 'Travaux R&D en soutien à AquaSentinel AI.', ar: 'بحث مستمر يدعم مشروع AquaSentinel AI.' }
      }
    },
    {
      id: 'drone',
      cat: 'robotics',
      statusType: 'dev',
      status: { en: 'In Development', fr: 'En développement', ar: 'قيد التطوير' },
      title: { en: 'Autonomous Environmental Drone', fr: 'Drone autonome de surveillance', ar: 'درون ذاتي للمراقبة البيئية' },
      summary: {
        en: 'Concept and R&D platform for aerial agricultural monitoring and environmental data acquisition.',
        fr: 'Concept R&D de drone destiné à la surveillance environnementale et l’acquisition agricole.',
        ar: 'مفهوم وتطوير لطائرة مسيّرة لجمع البيانات البيئية ومراقبة الحقول.'
      },
      tags: ['UAV Concept', 'Sensors', 'AgriTech', 'Telemetry'],
      case: {
        problem: { en: 'Covering large agricultural plots beyond static probe spacing.', fr: 'Couvrir de vastes parcelles au-delà des sondes fixes.', ar: 'تغطية مساحات زراعية واسعة تتجاوز نطاق المسابير الثابتة.' },
        approach: { en: 'Architectural design pairing airborne data acquisition with ground telemetry.', fr: 'Architecture d’acquisition embarquée et télémétrie sol.', ar: 'تصميم معماري يجمع بين الاستشعار الجوي ونقل البيانات الأرضي.' },
        outcome: { en: 'Early R&D concept aligned with Drone Innovation Challenge finalist work.', fr: 'Concept en cours de développement aligné avec la finale Drone Innovation.', ar: 'مشروع بحث وتطوير مرتبط بمشاركة نهائي Drone Innovation.' }
      }
    },
    {
      id: 'arabic-ocr',
      cat: 'ai',
      statusType: 'dev',
      status: { en: 'Preliminary Research', fr: 'Recherche préliminaire', ar: 'بحث أولي' },
      title: { en: 'Compact Arabic Character Recognition', fr: 'Reconnaissance de caractères arabes', ar: 'التعرّف المضغوط على الحروف العربية' },
      summary: {
        en: 'Unpublished experiments with compact 8×8 grayscale and 4-bit encoding (~46% preliminary experimental accuracy — not a final benchmark).',
        fr: 'Expérimentations non publiées (8×8 niveaux de gris, codage 4 bits, ~46 % préliminaire).',
        ar: 'تجارب أولية غير منشورة بتمثيل 8×8 وترميز 4-bit (دقة أولية ~46% وليست معياراً نهائياً).'
      },
      tags: ['8×8 Grayscale', '4-bit Encoding', 'Neural Nets'],
      case: {
        problem: { en: 'Exploring extreme memory compression for Arabic character recognition on constrained devices.', fr: 'Explorer une compression extrême pour la reconnaissance arabe.', ar: 'اختبار ضغط شديد للبيانات للتعرف على الحروف العربية على متحكمات محدودة.' },
        approach: { en: 'Downsampled 8×8 grayscale matrices with 4-bit quantization tested in exploratory neural networks.', fr: 'Matrices 8×8 quantifiées sur 4 bits testées en réseaux de neurones.', ar: 'مصفوفات 8×8 بترميز 4 بت مع شبكات عصبية استكشافية.' },
        outcome: { en: '~46% preliminary accuracy reported strictly as an early exploratory result, not a final benchmark.', fr: 'Résultat préliminaire (~46 %), non publié et non final.', ar: 'نتيجة استكشافية أولية (~46%) وليست تقييماً نهائياً.' }
      }
    }
  ];

  let currentLang = localStorage.getItem('ao_lang') || 'en';
  if (!I18N[currentLang]) currentLang = 'en';
  let currentFilter = 'all';

  /* ===== Icons via Simple Icons CDN ===== */
  const icon = (slug) => {
    const img = new Image();
    img.className = 'ico';
    img.alt = '';
    img.loading = 'lazy';
    img.src = `https://cdn.jsdelivr.net/npm/simple-icons@11/icons/${slug}.svg`;
    img.onerror = () => img.remove();
    return img;
  };
  $$('[data-i]').forEach(el => el.prepend(icon(el.dataset.i)));

  const mq = $('#mq');
  const stack = [
    ['c','C'], ['cplusplus','C++'], ['python','Python'], ['fastapi','FastAPI'],
    ['arduino','Arduino'], ['espressif','ESP32'], ['stmicroelectronics','STM32'],
    ['raspberrypi','Raspberry Pi 5'], ['tensorflow','TinyML / TF Lite'], ['scikitlearn','scikit-learn'],
    ['opencv','OpenCV'], ['kicad','KiCad'], ['altiumdesigner','Altium'],
    ['sqlite','SQLite'], ['mqtt','MQTT'], ['freertos','FreeRTOS'],
    ['typescript','TypeScript'], ['docker','Docker'], ['git','Git']
  ];
  [...stack, ...stack].forEach(([s, n]) => {
    const sp = document.createElement('span');
    sp.append(icon(s), document.createTextNode(n));
    mq.append(sp);
  });

  /* ===== Render Projects ===== */
  const renderProjects = () => {
    const grid = $('#projectsGrid');
    const items = currentFilter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === currentFilter);
    const t = I18N[currentLang];

    grid.innerHTML = items.map(p => `
      <article class="project-card${p.span2 && currentFilter === 'all' ? ' span-2' : ''}" data-cat="${p.cat}">
        <div class="proj-top-row">
          <span class="status-tag ${p.statusType}">${p.status[currentLang]}</span>
          ${p.demo ? `<span class="demo-pill">${t['demo.badge']}</span>` : ''}
        </div>
        <h3>${p.title[currentLang]}</h3>
        <p>${p.summary[currentLang]}</p>
        ${p.metrics ? `<div class="proj-metrics">${p.metrics.map(m => `<div><b>${m.v}</b><small>${m.l[currentLang]}</small></div>`).join('')}</div>` : ''}
        ${p.pcbThumbs ? `<div class="pcb-preview-row">${p.pcbThumbs.map(im => `<button type="button" class="pcb-thumb" data-lb="${im.src}" data-cap="${im.cap}"><img src="${im.src}" alt="${im.cap}" loading="lazy"></button>`).join('')}</div>` : ''}
        <div class="chipset">${p.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
        <div class="card-foot">
          <button type="button" class="card-link" data-open="${p.id}">${t['btn.case']}</button>
          ${(() => {
            const href = p.resourceKey ? RESOURCES_CONFIG[p.resourceKey] : p.url;
            if (href) {
              const lbl = p.resourceKey === 'canBusSlidesUrl' ? t['res.openSlides'] : (p.isLive ? t['btn.live'] : t['btn.code']);
              return `<a class="card-link" href="${href}" target="_blank" rel="noopener">${lbl}</a>`;
            }
            if (p.resourceKey === 'canBusSlidesUrl') {
              return `<button type="button" class="card-link" data-req-slides="1">${t['res.reqSlides']}</button>`;
            }
            return '';
          })()}
        </div>
      </article>
    `).join('');

    $$('[data-open]', grid).forEach(btn => btn.addEventListener('click', () => openCaseModal(btn.dataset.open)));
    $$('[data-lb]', grid).forEach(btn => btn.addEventListener('click', () => openLightbox(btn.dataset.lb, btn.dataset.cap)));
    $$('[data-req-slides]', grid).forEach(btn => btn.addEventListener('click', () => prefillResourceRequest('Embedded Systems / R&D Opportunity', 'CAN Bus Interactive Encyclopedia (60 Slides)')));
  };

  /* ===== Case Study Modal + Interactive Demos (RGB, BFS, Smart Lighting) ===== */
  const caseModal = $('#caseModal');
  const openCaseModal = (id) => {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    const L = {
      en: {
        prob: 'Challenge', app: 'Engineering Approach', out: 'Result & Scope',
        rgb: 'Conceptual Color Matching Preview (Proprietary Model Confidential)',
        bfs: 'Educational BFS Pathfinding Simulator (Click cells to toggle obstacles)',
        bfsRun: 'Run BFS', bfsReset: 'Reset Grid', bfsNote: 'Illustrative shortest-path demo (not robot firmware).',
        light: 'Adaptive PWM Dimming & Energy Estimator',
        lux: 'Ambient Daylight (lux)', occ: 'Occupancy Detected',
        pwmLbl: 'LED PWM Output', powerLbl: 'Power Draw', saveLbl: 'Est. Savings',
        can: 'Interactive CAN 2.0A Frame & Bitwise Arbitration Explorer',
        canNote: 'Click any ISO 11898 field to inspect its bits, or compare two 11-bit IDs below.'
      },
      fr: {
        prob: 'Défi', app: 'Approche technique', out: 'Résultats & limites',
        rgb: 'Aperçu conceptuel couleur (modèle propriétaire confidentiel)',
        bfs: 'Simulateur pédagogique BFS (cliquez sur les cases pour ajouter des obstacles)',
        bfsRun: 'Lancer BFS', bfsReset: 'Réinitialiser', bfsNote: 'Démo pédagogique de plus court chemin (hors firmware réel).',
        light: 'Simulateur de gradation PWM & économie d’énergie',
        lux: 'Lumière ambiante (lux)', occ: 'Présence détectée',
        pwmLbl: 'Sortie PWM LED', powerLbl: 'Puissance', saveLbl: 'Économie est.',
        can: 'Explorateur interactif de trame CAN 2.0A & arbitrage',
        canNote: 'Cliquez sur un champ ISO 11898 pour l’inspecter ou comparez deux ID 11 bits.'
      },
      ar: {
        prob: 'التحدي', app: 'المنهجية الهندسية', out: 'النتيجة والنطاق',
        rgb: 'معاينة تفاعلية لمفهوم مطابقة الألوان (الخوارزمية الأصلية سرية)',
        bfs: 'محاكي تعليمي لخوارزمية BFS (اضغط على المربعات لإضافة أو إزالة العوائق)',
        bfsRun: 'تشغيل BFS', bfsReset: 'إعادة الشبكة', bfsNote: 'محاكاة تعليمية لأقصر مسار وليست كود الروبوت الفعلي.',
        light: 'محاكي التعتيم التكيفي PWM وتقدير توفير الطاقة',
        lux: 'الإضاءة الطبيعية (lux)', occ: 'وجود أشخاص',
        pwmLbl: 'خرج PWM للإضاءة', powerLbl: 'الاستهلاك', saveLbl: 'التوفير المقدر',
        can: 'مستكشف تفاعلي لإطار CAN 2.0A والتحكيم بالبت',
        canNote: 'اضغط على أي حقل من حقول ISO 11898 لعرض تفاصيله، أو قارن معرّفين (11-bit) أدناه.'
      }
    }[currentLang];

    $('#caseStatus').className = `status-tag ${p.statusType}`;
    $('#caseStatus').textContent = p.status[currentLang];
    $('#caseTitle').textContent = p.title[currentLang];

    let html = `
      <div class="modal-block"><h4>${L.prob}</h4><p>${p.case.problem[currentLang]}</p></div>
      <div class="modal-block"><h4>${L.app}</h4><p>${p.case.approach[currentLang]}</p></div>
      <div class="modal-block"><h4>${L.out}</h4><p>${p.case.outcome[currentLang]}</p></div>
    `;

    if (p.demo === 'rgb') {
      html += `
        <div class="modal-block">
          <h4>${L.rgb}</h4>
          <div class="demo-box">
            <div class="rgb-demo">
              <div class="swatch" id="rgbSwatch" style="background:rgb(44,120,168)"></div>
              <div class="rgb-sliders">
                <label>R <input type="range" id="rIn" min="0" max="255" value="44"><span id="rVal">44</span></label>
                <label>G <input type="range" id="gIn" min="0" max="255" value="120"><span id="gVal">120</span></label>
                <label>B <input type="range" id="bIn" min="0" max="255" value="168"><span id="bVal">168</span></label>
              </div>
            </div>
            <div class="mix-out" id="mixOut"></div>
          </div>
        </div>
      `;
    } else if (p.demo === 'bfs') {
      html += `
        <div class="modal-block">
          <h4>${L.bfs}</h4>
          <div class="demo-box">
            <div class="bfs-grid" id="bfsGrid"></div>
            <div class="demo-bar">
              <div style="display:flex;gap:8px">
                <button type="button" class="btn primary sm" id="bfsRun">${L.bfsRun}</button>
                <button type="button" class="btn ghost sm" id="bfsReset">${L.bfsReset}</button>
              </div>
              <span class="mono-label" id="bfsOut"></span>
            </div>
            <span class="demo-note">${L.bfsNote}</span>
          </div>
        </div>
      `;
    } else if (p.demo === 'light') {
      html += `
        <div class="modal-block">
          <h4>${L.light}</h4>
          <div class="demo-box">
            <div class="light-preview">
              <div class="bulb-orb" id="bulbOrb"></div>
              <div class="light-stats">
                <div><span>${L.pwmLbl}</span><b id="pwmOut">60%</b></div>
                <div><span>${L.powerLbl}</span><b id="wattOut">7.2 W</b></div>
                <div><span>${L.saveLbl}</span><b id="saveOut">40%</b></div>
              </div>
            </div>
            <div class="rgb-sliders">
              <label style="grid-template-columns:1fr 1fr 56px"><span>${L.lux}</span><input type="range" id="luxIn" min="0" max="500" value="180"><span id="luxVal">180 lx</span></label>
              <label style="grid-template-columns:auto 1fr;gap:10px;cursor:pointer"><input type="checkbox" id="occIn" checked style="width:auto"><span>${L.occ}</span></label>
            </div>
          </div>
        </div>
      `;
    } else if (p.demo === 'can') {
      html += `
        <div class="modal-block">
          <h4>${L.can}</h4>
          <div class="demo-box">
            <div class="can-frame" id="canFrame"></div>
            <div class="can-detail" id="canDetail"></div>
            <div class="can-arb">
              <label>Node A ID (0x000–0x7FF)<input type="text" id="canIdA" value="0x105" maxlength="5"></label>
              <label>Node B ID (0x000–0x7FF)<input type="text" id="canIdB" value="0x18A" maxlength="5"></label>
            </div>
            <div class="can-arb-out" id="canArbOut"></div>
            <span class="demo-note">${L.canNote}</span>
          </div>
        </div>
      `;
    }

    html += `<div class="chipset">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>`;
    const modalHref = p.resourceKey ? RESOURCES_CONFIG[p.resourceKey] : p.url;
    if (modalHref) {
      const btnLbl = p.resourceKey === 'canBusSlidesUrl' ? I18N[currentLang]['res.openSlides'] : (p.isLive ? I18N[currentLang]['btn.live'] : I18N[currentLang]['btn.code']);
      html += `<div style="margin-top:6px"><a class="btn primary sm" href="${modalHref}" target="_blank" rel="noopener">${btnLbl}</a></div>`;
    } else if (p.resourceKey === 'canBusSlidesUrl') {
      html += `<div style="margin-top:6px"><button type="button" class="btn ghost sm" id="modalReqSlides">${I18N[currentLang]['res.reqSlides']}</button></div>`;
    }

    $('#caseBody').innerHTML = html;

    if (p.demo === 'rgb') initRgbDemo();
    if (p.demo === 'bfs') initBfsDemo();
    if (p.demo === 'light') initLightDemo();
    if (p.demo === 'can') initCanDemo();
    const mReq = $('#modalReqSlides');
    if (mReq) mReq.addEventListener('click', () => { caseModal.close(); prefillResourceRequest('Embedded Systems / R&D Opportunity', 'CAN Bus Interactive Encyclopedia (60 Slides)'); });

    caseModal.showModal();
  };

  const initRgbDemo = () => {
    const updateRgb = () => {
      const r = +$('#rIn').value, g = +$('#gIn').value, b = +$('#bIn').value;
      $('#rVal').textContent = r; $('#gVal').textContent = g; $('#bVal').textContent = b;
      $('#rgbSwatch').style.background = `rgb(${r},${g},${b})`;
      const hex = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
      const rn = r/255, gn = g/255, bn = b/255;
      const k = 1 - Math.max(rn, gn, bn);
      const c = k === 1 ? 0 : Math.round(((1 - rn - k) / (1 - k)) * 100);
      const m = k === 1 ? 0 : Math.round(((1 - gn - k) / (1 - k)) * 100);
      const y = k === 1 ? 0 : Math.round(((1 - bn - k) / (1 - k)) * 100);
      const kv = Math.round(k * 100);
      const prefix = currentLang === 'ar' ? 'نسب CMYK تقريبية' : currentLang === 'fr' ? 'Ratio CMYK approx.' : 'Approx. CMYK mix';
      $('#mixOut').textContent = `${hex} · ${prefix}: C ${c}% · M ${m}% · Y ${y}% · K ${kv}%`;
    };
    ['#rIn','#gIn','#bIn'].forEach(sel => $(sel).addEventListener('input', updateRgb));
    updateRgb();
  };

  const initBfsDemo = () => {
    const W = 9, H = 5, start = [0, 0], goal = [8, 4];
    const defaultWalls = new Set(['2,0','2,1','2,2','5,2','5,3','5,4','6,1']);
    let walls = new Set(defaultWalls);
    const gridEl = $('#bfsGrid'), outEl = $('#bfsOut');

    const draw = (pathSet = new Set()) => {
      gridEl.innerHTML = '';
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const key = `${x},${y}`;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'bfs-cell';
          if (x === start[0] && y === start[1]) { btn.classList.add('start'); btn.textContent = 'S'; }
          else if (x === goal[0] && y === goal[1]) { btn.classList.add('goal'); btn.textContent = 'G'; }
          else {
            if (walls.has(key)) btn.classList.add('wall');
            else if (pathSet.has(key)) btn.classList.add('path');
            btn.addEventListener('click', () => {
              if (walls.has(key)) walls.delete(key); else walls.add(key);
              solve();
            });
          }
          gridEl.append(btn);
        }
      }
    };

    const solve = () => {
      const q = [[start[0], start[1]]], prev = new Map([[`${start[0]},${start[1]}`, null]]);
      const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
      let found = false;
      while (q.length) {
        const [cx, cy] = q.shift();
        if (cx === goal[0] && cy === goal[1]) { found = true; break; }
        for (const [dx, dy] of dirs) {
          const nx = cx + dx, ny = cy + dy, k = `${nx},${ny}`;
          if (nx >= 0 && nx < W && ny >= 0 && ny < H && !walls.has(k) && !prev.has(k)) {
            prev.set(k, `${cx},${cy}`);
            q.push([nx, ny]);
          }
        }
      }
      const pathSet = new Set();
      if (found) {
        let cur = `${goal[0]},${goal[1]}`;
        while (cur) { pathSet.add(cur); cur = prev.get(cur); }
        const steps = pathSet.size - 1;
        outEl.textContent = currentLang === 'ar' ? `أقصر مسار: ${steps} خطوة` : currentLang === 'fr' ? `Plus court chemin : ${steps} étapes` : `Shortest path: ${steps} steps`;
      } else {
        outEl.textContent = currentLang === 'ar' ? 'لا يوجد مسار مفتوح' : currentLang === 'fr' ? 'Aucun chemin trouvé' : 'No open path';
      }
      draw(pathSet);
    };

    $('#bfsRun').addEventListener('click', solve);
    $('#bfsReset').addEventListener('click', () => { walls = new Set(defaultWalls); solve(); });
    solve();
  };

  const initLightDemo = () => {
    const update = () => {
      const lux = +$('#luxIn').value;
      const occ = $('#occIn').checked;
      $('#luxVal').textContent = `${lux} lx`;
      const pwm = !occ ? 8 : Math.max(0, Math.min(100, Math.round((1 - lux / 450) * 100)));
      const watts = ((pwm / 100) * 12).toFixed(1);
      const save = 100 - pwm;
      $('#pwmOut').textContent = `${pwm}%`;
      $('#wattOut').textContent = `${watts} W`;
      $('#saveOut').textContent = `${save}%`;
      const orb = $('#bulbOrb');
      orb.style.opacity = Math.max(0.15, pwm / 100);
      orb.style.boxShadow = `0 0 ${Math.round(pwm * 0.35)}px rgba(214,180,110,${(pwm / 140).toFixed(2)})`;
    };
    $('#luxIn').addEventListener('input', update);
    $('#occIn').addEventListener('change', update);
    update();
  };


  const initCanDemo = () => {
    const segs = [
      { id: 'SOF', bits: '1 bit', en: 'Start of Frame (Dominant 0) — synchronizes all ECUs on the bus.', fr: 'Start of Frame (0 dominant) — synchronise tous les nœuds du bus.', ar: 'بداية الإطار (0 مهيمن) — لمزامنة جميع العقد على ناقل CAN.' },
      { id: 'ID', bits: '11 bits', en: 'Standard Arbitration ID (0x000–0x7FF) — lower numeric ID wins priority non-destructively.', fr: 'ID d’arbitrage standard (11 bits) — l’identifiant le plus petit obtient la priorité.', ar: 'معرّف التحكيم القياسي (11 بت) — الرقم الأصغر يفوز بالأولوية دون تصادم.' },
      { id: 'RTR', bits: '1 bit', en: 'Remote Transmission Request — 0 for Data Frame, 1 for Remote Frame request.', fr: 'Remote Transmission Request — 0 pour trame de données, 1 pour requête distante.', ar: 'طلب الإرسال البعيد — 0 لإطار بيانات و1 لطلب بيانات من عقدة أخرى.' },
      { id: 'CTRL', bits: '6 bits', en: 'Control field (IDE, r0, and 4-bit DLC specifying 0–8 payload bytes).', fr: 'Champ contrôle (IDE, r0 et DLC sur 4 bits indiquant 0 à 8 octets).', ar: 'حقل التحكم (IDE وr0 وDLC من 4 بت لتحديد طول البيانات 0–8 بايت).' },
      { id: 'DATA', bits: '0–64 bits', cls: 'data-seg', en: 'Payload data (0 to 8 bytes) carrying sensor readings, actuator commands, or diagnostics.', fr: 'Données utiles (0 à 8 octets) : mesures capteurs, commandes ou diagnostics.', ar: 'حقل البيانات (0 إلى 8 بايت) يحمل قراءات الحساسات أو أوامر التحكم.' },
      { id: 'CRC', bits: '16 bits', en: '15-bit CRC checksum + 1 recessive delimiter to verify bit-level frame integrity.', fr: 'Somme de contrôle CRC 15 bits + délimiteur récessif pour l’intégrité de trame.', ar: 'فحص CRC من 15 بت + فاصل للتأكد من سلامة الإطار وخلوّه من الأخطاء.' },
      { id: 'ACK', bits: '2 bits', en: 'Acknowledge slot — any receiving node pulls dominant 0 if CRC matched cleanly.', fr: 'Champ ACK — tout récepteur valide tire le bus à 0 dominant si le CRC est correct.', ar: 'خانة الإقرار (ACK) — أي مستقبل سليم يرسل 0 مهيمن لتأكيد الاستلام.' },
      { id: 'EOF', bits: '7 bits', en: 'End of Frame — 7 consecutive recessive (1) bits marking frame completion.', fr: 'Fin de trame — 7 bits récessifs (1) consécutifs clôturant la transmission.', ar: 'نهاية الإطار — 7 بتات متنحية (1) متتالية تعلن اكتمال الإرسال.' }
    ];
    const frameEl = $('#canFrame'), detailEl = $('#canDetail');
    const selectSeg = (idx) => {
      $$('.can-seg', frameEl).forEach((b, i) => b.classList.toggle('active', i === idx));
      const s = segs[idx];
      detailEl.innerHTML = `<strong>${s.id} (${s.bits}):</strong> ${s[currentLang]}`;
    };
    frameEl.innerHTML = segs.map((s, i) =>
      `<button type="button" class="can-seg ${s.cls || ''}" data-seg="${i}">${s.id}<small>${s.bits}</small></button>`
    ).join('');
    $$('.can-seg', frameEl).forEach(b => b.addEventListener('click', () => selectSeg(+b.dataset.seg)));
    selectSeg(1);

    const calcArb = () => {
      const parseId = (v) => {
        const n = parseInt(String(v).trim(), 16);
        return Number.isFinite(n) ? Math.max(0, Math.min(0x7FF, n)) : 0;
      };
      const a = parseId($('#canIdA').value), b = parseId($('#canIdB').value);
      const binA = a.toString(2).padStart(11, '0'), binB = b.toString(2).padStart(11, '0');
      const out = $('#canArbOut');
      if (a === b) {
        out.textContent = currentLang === 'ar' ? `المعرّفان متساويان (0x${a.toString(16).toUpperCase()})` : currentLang === 'fr' ? `IDs identiques (0x${a.toString(16).toUpperCase()})` : `Equal IDs (0x${a.toString(16).toUpperCase()})`;
        return;
      }
      let diffBit = 0;
      while (diffBit < 11 && binA[diffBit] === binB[diffBit]) diffBit++;
      const winner = a < b ? 'Node A' : 'Node B';
      const winHex = '0x' + Math.min(a, b).toString(16).toUpperCase().padStart(3, '0');
      out.textContent = currentLang === 'ar'
        ? `الفائز بالتحكيم: ${winner} (${winHex}) عند البت #${10 - diffBit} (0 مهيمن يغلب 1)`
        : currentLang === 'fr'
        ? `Priorité : ${winner} (${winHex}) remporté au bit #${10 - diffBit} (0 dominant)`
        : `Arbitration winner: ${winner} (${winHex}) decided at bit #${10 - diffBit} (dominant 0 wins)`;
    };
    $('#canIdA').addEventListener('input', calcArb);
    $('#canIdB').addEventListener('input', calcArb);
    calcArb();
  };

  const prefillResourceRequest = (topic, resourceTitle) => {
    const sel = $('#topicSelect');
    if (sel && [...sel.options].some(o => o.value === topic)) sel.value = topic;
    const msgEl = $('textarea[name="message"]', $('#inquiryForm'));
    if (msgEl) {
      msgEl.value = currentLang === 'ar'
        ? `مرحباً أحمد، أرغب في الاطلاع على نسخة من: ${resourceTitle}.`
        : currentLang === 'fr'
        ? `Bonjour Ahmed, j'aimerais consulter une copie de : ${resourceTitle}.`
        : `Hello Ahmed, I would like to request access to: ${resourceTitle}.`;
    }
    $('#contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => $('input[name="name"]', $('#inquiryForm'))?.focus(), 450);
  };

  const updateResearchLinks = () => {
    const t = I18N[currentLang];
    $$('.res-link').forEach(el => {
      const key = el.dataset.resource;
      const url = RESOURCES_CONFIG[key];
      if (url) {
        el.href = url;
        el.target = '_blank';
        el.rel = 'noopener';
        el.textContent = t['res.readPdf'];
        el.dataset.mode = 'direct';
      } else {
        el.href = '#contact';
        el.removeAttribute('target');
        el.removeAttribute('rel');
        el.textContent = t['res.reqPdf'];
        el.dataset.mode = 'request';
      }
    });
  };

  $$('.res-link').forEach(el => el.addEventListener('click', e => {
    if (el.dataset.mode === 'request') {
      e.preventDefault();
      prefillResourceRequest(el.dataset.topic || 'General Inquiry', el.dataset.paperName || 'Technical Paper');
    }
  }));

  $$('.cite-btn').forEach(btn => btn.addEventListener('click', async () => {
    const bib = CITATIONS[btn.dataset.cite];
    if (!bib) return;
    try { await navigator.clipboard.writeText(bib); showToast(I18N[currentLang]['res.citeCopied']); }
    catch { showToast(I18N[currentLang]['res.citeCopied']); }
  }));

  $('#closeCase').addEventListener('click', () => caseModal.close());
  caseModal.addEventListener('click', e => { if (e.target === caseModal) caseModal.close(); });

  /* ===== PCB Lightbox ===== */
  const lb = $('#lightbox');
  const openLightbox = (src, cap) => {
    $('#lbImg').src = src;
    $('#lbImg').alt = cap;
    $('#lbCaption').textContent = cap;
    lb.showModal();
  };
  $('#closeLb').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

  /* ===== Language Switcher ===== */
  const applyLang = (lang) => {
    currentLang = lang;
    localStorage.setItem('ao_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const dict = I18N[lang];
    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    $$('[data-i18n-ph]').forEach(el => {
      const key = el.dataset.i18nPh;
      if (dict[key]) el.placeholder = dict[key];
    });
    $$('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    $('#toggleLive').textContent = waveRunning ? dict['probe.pause'] : dict['probe.resume'];
    renderProjects();
    updateResearchLinks();
    updateProbe();
  };
  $$('.lang-btn').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ===== Filter Bar ===== */
  $$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    $$('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderProjects();
  }));

  /* ===== Theme Toggle ===== */
  const themeBtn = $('#themeToggle');
  const setTheme = (mode) => {
    document.documentElement.dataset.theme = mode;
    localStorage.setItem('ao_theme', mode);
    $('.theme-icon', themeBtn).textContent = mode === 'dark' ? '☀' : '☾';
  };
  setTheme(localStorage.getItem('ao_theme') || 'dark');
  themeBtn.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

  /* ===== Mobile Nav ===== */
  const menuToggle = $('#menuToggle'), nav = $('#nav');
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open);
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  /* ===== Interactive Multi-Depth Soil Probe (Moisture + Temp + Irrigation Wave) ===== */
  const depths = [10, 20, 30, 40, 60], root = [20, 30, 40];
  const soilBias = { black: 7, red: -7, brown: 0 };
  let activeSoil = 'black', waveRunning = true, faultSim = false, tickNum = 0, pulseAge = 99;

  const layersBox = $('#layers');
  layersBox.innerHTML = depths.map(d =>
    `<div class="layer${root.includes(d) ? ' root' : ''}"><span>${d} cm</span><div class="bar"><i></i></div><span class="readout">0%<em>22°C</em></span></div>`
  ).join('');
  const rows = $$('.layer', layersBox);

  const updateProbe = () => {
    const bias = soilBias[activeSoil] || 0;
    const vals = depths.map((d, i) => {
      const wave = 50 + bias + 22 * Math.sin(tickNum / 3.2 - i * 0.65) + i * 3.2;
      const frontDist = Math.abs(pulseAge - i * 1.1);
      const boost = pulseAge < 8 ? Math.max(0, 28 - frontDist * 11) : 0;
      return Math.round(Math.min(96, Math.max(12, wave + boost)));
    });
    const temps = depths.map((d, i) => (25.5 - i * 1.4 - (vals[i] - 50) * 0.04).toFixed(1));

    rows.forEach((row, i) => {
      const isFaulty = faultSim && i === 2;
      row.classList.toggle('faulty', isFaulty);
      $('i', row).style.width = isFaulty ? '100%' : `${vals[i]}%`;
      $('.readout', row).innerHTML = isFaulty ? 'ERR' : `${vals[i]}%<em>${temps[i]}°C</em>`;
    });

    const validRootVals = depths.reduce((arr, d, i) => {
      if (root.includes(d) && !(faultSim && i === 2)) arr.push(vals[i]);
      return arr;
    }, []);
    const avg = Math.round(validRootVals.reduce((a, b) => a + b, 0) / validRootVals.length);

    const status = $('#probeStatus'), cls = $('#probeClass'), verdict = $('#verdict');
    const t = I18N[currentLang];
    if (avg < 45) { cls.className = 'class-chip dry'; cls.textContent = t['probe.dry']; }
    else if (avg > 76) { cls.className = 'class-chip sat'; cls.textContent = t['probe.sat']; }
    else { cls.className = 'class-chip'; cls.textContent = t['probe.opt']; }

    if (faultSim) {
      status.className = 'status-chip fault';
      status.textContent = 'FAULT';
      verdict.className = 'verdict alert';
      verdict.textContent = currentLang === 'ar'
        ? `تم عزل الحساس عند 30 سم (انحراف شاذ). متوسط الجذور الآمن: ${avg}%`
        : currentLang === 'fr'
        ? `Capteur 30 cm isolé (anomalie). Moyenne fiable : ${avg}%`
        : `30 cm node isolated (drift flagged). Fallback root-zone avg: ${avg}%`;
    } else {
      status.className = waveRunning ? 'status-chip' : 'status-chip paused';
      status.textContent = waveRunning ? 'LIVE' : 'HOLD';
      verdict.className = 'verdict';
      const needsWater = avg < 45, sat = avg > 76;
      verdict.textContent = currentLang === 'ar'
        ? (needsWater ? `منطقة الجذور عند ${avg}% — يُوصى بالري` : sat ? `منطقة الجذور عند ${avg}% — تربة مشبعة (إيقاف الري)` : `منطقة الجذور عند ${avg}% — الرطوبة مثالية`)
        : currentLang === 'fr'
        ? (needsWater ? `Zone racinaire à ${avg}% — irrigation recommandée` : sat ? `Zone racinaire à ${avg}% — sol saturé (stop)` : `Zone racinaire à ${avg}% — état optimal`)
        : (needsWater ? `Root zone at ${avg}% — irrigation recommended` : sat ? `Root zone at ${avg}% — saturated (hold irrigation)` : `Root zone at ${avg}% — moisture optimal`);
    }
  };

  $$('.soil-tab').forEach(tab => tab.addEventListener('click', () => {
    activeSoil = tab.dataset.soil;
    $$('.soil-tab').forEach(b => b.classList.toggle('active', b === tab));
    updateProbe();
  }));
  $('#pulseWater').addEventListener('click', () => {
    pulseAge = 0;
    updateProbe();
  });
  $('#toggleLive').addEventListener('click', () => {
    waveRunning = !waveRunning;
    $('#toggleLive').textContent = waveRunning ? I18N[currentLang]['probe.pause'] : I18N[currentLang]['probe.resume'];
    updateProbe();
  });
  $('#toggleFault').addEventListener('click', () => {
    faultSim = !faultSim;
    $('#toggleFault').classList.toggle('active', faultSim);
    updateProbe();
  });

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (waveRunning) { tickNum += 1; if (pulseAge < 10) pulseAge += 1; updateProbe(); }
    }, 1900);
  }

  /* ===== Scroll Progress, Header Shadow, Back-to-Top, Scrollspy & Reveal ===== */
  const bar = $('.scroll-progress'), topbar = $('#topbar'), toTop = $('#toTop');
  const navLinks = $$('#nav a');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);

  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    bar.style.transform = `scaleX(${pct})`;
    topbar.classList.toggle('scrolled', h.scrollTop > 24);
    toTop.classList.toggle('show', h.scrollTop > 520);
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(s => spy.observe(s));

  const revObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('revealed'); revObs.unobserve(en.target); }
    });
  }, { threshold: 0.08 });
  $$('[data-reveal]').forEach(el => revObs.observe(el));

  /* ===== Copy-to-Clipboard & Multi-Backend Contact Form ===== */
  const toast = $('#toast');
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };
  $$('.copy-trigger').forEach(btn => btn.addEventListener('click', async () => {
    const val = btn.dataset.copy;
    try { await navigator.clipboard.writeText(val); showToast(`${I18N[currentLang].copied}${val}`); }
    catch { showToast(val); }
  }));

  const form = $('#inquiryForm'), statusEl = $('#formStatus'), submitBtn = $('#submitBtn');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = new FormData(form);
    if (f.get('_gotcha')) return; // Bot honeypot

    const name = String(f.get('name') || '').trim();
    const email = String(f.get('email') || '').trim();
    const subject = String(f.get('subject') || '').trim();
    const message = String(f.get('message') || '').trim();
    const t = I18N[currentLang];

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      statusEl.className = 'form-status err';
      statusEl.textContent = t['ct.errFill'];
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = t['ct.sending'];
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    let delivered = false;
    const fullMessage = `[${subject}] ${message}`;

    // 1) Optional Supabase REST insert (matches hardened supabase.sql)
    if (CONTACT_CONFIG.supabaseUrl && CONTACT_CONFIG.supabaseAnonKey) {
      try {
        const res = await fetch(`${CONTACT_CONFIG.supabaseUrl}/rest/v1/contact_messages`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': CONTACT_CONFIG.supabaseAnonKey,
            'Authorization': `Bearer ${CONTACT_CONFIG.supabaseAnonKey}`,
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify({ name, email, message: fullMessage })
        });
        if (res.ok) delivered = true;
      } catch { /* fallback below */ }
    }

    // 2) FormSubmit AJAX endpoint
    if (CONTACT_CONFIG.enableFormSubmit && CONTACT_CONFIG.formSubmitEmail) {
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_CONFIG.formSubmitEmail)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name, email, _subject: `[Portfolio] ${subject}`, message })
        });
        if (res.ok) delivered = true;
      } catch { /* fallback below */ }
    }

    submitBtn.disabled = false;
    submitBtn.textContent = t['ct.send'];

    if (delivered) {
      statusEl.className = 'form-status';
      statusEl.textContent = t['ct.okSent'];
      form.reset();
      showToast(t['ct.okSent']);
    } else {
      statusEl.className = 'form-status';
      statusEl.textContent = t['ct.fallback'];
      const s = encodeURIComponent(`[Portfolio] ${subject} — ${name}`);
      const b = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${CONTACT_CONFIG.formSubmitEmail}?subject=${s}&body=${b}`;
    }
  });

  /* ===== Initialize ===== */
  applyLang(currentLang);
})();
