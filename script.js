(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  $('#year').textContent = new Date().getFullYear();

  /* ===== Trilingual UI Copy (EN / FR / AR) ===== */
  const I18N = {
    en: {
      'nav.flagship': 'AquaSentinel AI', 'nav.projects': 'Projects', 'nav.experience': 'Experience',
      'nav.awards': 'Awards', 'nav.skills': 'Skills', 'nav.contact': 'Contact', 'nav.menu': 'Menu',
      'hero.badge': 'Master 2 · Open to R&D, Embedded & Edge AI',
      'hero.kicker': 'Ahmed Oukali · Tiaret, Algeria',
      'hero.title': 'Engineering smart hardware that turns raw signals into decisions.',
      'hero.lead': 'Embedded systems and electronics engineer (Master 2, Dec 2026). From multi-layer PCBs and bare-metal firmware to industrial PLC/SCADA automation and Edge AI dashboards — built as one coherent system.',
      'hero.ctaProjects': 'Explore Case Studies', 'hero.ctaCv': 'Download CV (FR)', 'hero.ctaContact': 'Get in touch',
      'probe.title': 'Multi-Depth Root-Zone Simulator',
      'probe.black': 'Black Soil', 'probe.red': 'Red Soil', 'probe.brown': 'Brown Soil',
      'probe.pause': 'Pause Wave', 'probe.resume': 'Resume Wave', 'probe.fault': 'Simulate Sensor Fault',
      'probe.disclaimer': 'Illustrative simulation (TRL-4 concept), not measured field data.',
      'kpi.rank': 'Ranked in Electronics', 'kpi.sme': 'SME 2026 · AgriTech & Biotech',
      'kpi.seminnov': "SEM'INNOV CRTSE Final Phase", 'kpi.auc': 'DiaInfect Temporal AUC',
      'about.eyebrow': 'Profile', 'about.title': 'Hardware rigor meets intelligent software.',
      'about.p1': "I'm Ahmed Oukali, a Master 2 graduate in Embedded Systems & Electronics at Université Ibn Khaldoun de Tiaret (December 2026), based in Tiaret, Algeria. I design end-to-end systems where sensors, electronics, low-level firmware, and AI work as one reliable pipeline.",
      'about.p2': 'Beyond embedded engineering (PIC, dsPIC, STM32, ESP32, Raspberry Pi 5, Altium Designer), I bridge field requirements with industrial automation (Siemens PLC, HMI, SCADA) and clean, usable monitoring interfaces.',
      'about.nowLbl': 'Now', 'about.nowVal': 'Technical Team & Commercial at Tassyir Digital Agency (PLC / HMI / SCADA & client-engineering coordination)',
      'about.beforeLbl': 'Before', 'about.beforeVal': 'Software Dev Team & Robotics Instructor at SIINE Academy (Dec 2025 – Apr 2026)',
      'about.langLbl': 'Languages', 'about.langVal': 'Arabic (native) · French (intermediate) · English (intermediate)',
      'about.focusLbl': 'Research Focus', 'about.focusVal': 'Edge AI, smart sensor reliability, signal conditioning, precision agriculture & computer vision',
      'about.caption': 'Embedded & Edge AI',
      'flag.eyebrow': 'Flagship R&D System', 'flag.title': 'AquaSentinel AI · FLA7PRO',
      'status.dev': 'In Development · TRL-4 Lab PoC',
      'flag.lead': 'Multi-depth soil moisture and temperature profiling for root-zone hydrological reconstruction and reliability-aware smart irrigation.',
      'flag.b1': 'Custom multi-depth probe combining helical capacitive electrodes with thermal sensing across the root profile.',
      'flag.b2': 'Analog front-end & signal conditioning stage (TLV272) for stable acquisition before digital filtering.',
      'flag.b3': 'Research on faulty-sensor detection via local neighbor cross-checking and dry / wet / saturated state interpretation.',
      'flag.b4': 'Two months of lab tests across black, red, and brown soils evaluated with KNN and MLP models.',
      'flag.note': 'Transparency note: Full field autonomy and long-term outdoor performance are still under validation; roadmap components are planned, not yet deployed.',
      'pipe.1': 'Custom Probe', 'pipe.2': 'Conditioning', 'pipe.3': 'Embedded MCU', 'pipe.4': 'Sensor Validation', 'pipe.5': 'Edge Inference', 'pipe.6': 'Local Interface',
      'flag.roadTitle': 'Hardware Roadmap & Recognition',
      'flag.roadText': "Target architecture transitions PIC sensor nodes toward STM32 with nRF24L01 wireless links feeding a Raspberry Pi 5 hub. Selected for SME 2026 (2nd, AgriTech & Biotech), SEM'INNOV – CRTSE (ref. SEM26-0081), Moustachir / PAIDEL-DZ EcoShift (Tiaret IJI 2026), and Riwam Innovation Selection (16/60).",
      'flag.platTitle': 'Platform & Documentation',
      'flag.platText': 'Explore the live dashboard concept and watch project demos documented on YouTube @FLA7PRO.',
      'flag.openPlat': 'Open Platform',
      'proj.eyebrow': 'Selected Work', 'proj.title': 'Projects & Case Studies',
      'filter.all': 'All', 'filter.embedded': 'Embedded & PCB', 'filter.ai': 'AI & Data', 'filter.robotics': 'Robotics & IoT', 'filter.web': 'Web & UI',
      'exp.eyebrow': 'Background', 'exp.title': 'Experience & Education',
      'exp.workHeading': 'Work Experience', 'exp.eduHeading': 'Education & Credentials',
      'exp.tassyirRole': 'Technical Team Member & Commercial',
      'exp.tassyirDesc': 'Industrial automation & digital solutions (PLC upgrades, HMI, SCADA integration), commercial operations, and bridging engineering work with client needs.',
      'exp.siineRole': 'Software Development Team & Robotics Instructor',
      'exp.siineDesc': 'Contributed to software and web projects (including MAZE GARDEN) and led hands-on robotics instruction and learner mentoring.',
      'edu.m2': 'Université Ibn Khaldoun de Tiaret, Faculty of Applied Sciences, Dept. of Electrical Engineering.',
      'edu.innov': 'Technical innovation & engineering certification program.',
      'edu.lic': 'Université Ibn Khaldoun de Tiaret · Ranked 1st in Electronics.',
      'edu.startup': 'Université de Tiaret.',
      'aw.eyebrow': 'Recognition', 'aw.title': 'Competitions & Distinctions',
      'aw.sme': 'Official Finalist with AquaSentinel AI. Selected among 16 out of 60 projects in AgriTech & Biotech (2nd place reported in track).',
      'aw.seminnov': 'Selected among 40 projects out of 111 applications in AI & Energy Efficiency.',
      'aw.inapi': 'World IP Examiners Day — 3rd place reported in the Trademarks category.',
      'aw.invtech': '5G & IoT Hackathon, Sidi Abdellah — Special Prize for smart-city, edge computing, and predictive maintenance concepts.',
      'aw.drone': 'Autonomous agricultural drones: navigation, object detection, and real-time telemetry.',
      'aw.nova': 'Smart-city sustainability track: IoT energy management, traffic optimization, and smart waste prototype.',
      'aw.moreLbl': 'Additional Selections & Programs:',
      'sk.eyebrow': 'Capabilities', 'sk.title': 'Technical Stack & Training',
      'sk.c1': 'Embedded & Microcontrollers', 'sk.c2': 'Firmware & Protocols', 'sk.c3': 'Industrial Automation',
      'sk.c4': 'Electronics & EDA', 'sk.c5': 'AI, ML & Computer Vision', 'sk.c6': 'Software, Web & Tools',
      'sk.certHeading': 'Complementary Technical Training',
      'ct.eyebrow': 'Contact', 'ct.title': "Let's build something reliable together.",
      'ct.lead': 'Available for engineering roles, R&D collaborations, and embedded / Edge AI / industrial automation projects.',
      'ct.copy': 'Click to copy', 'ct.visit': 'Open profile ↗',
      'ct.formTitle': 'Quick Message', 'ct.formHint': 'Opens your email client pre-addressed to ahmed.oukali@univ-tiaret.dz.',
      'ct.nameLbl': 'Your Name', 'ct.subjLbl': 'Topic', 'ct.msgLbl': 'Message', 'ct.send': 'Compose Email ↗',
      'footer.tag': 'Engineered from silicon to interface.',
      'btn.case': 'Case Study →', 'btn.code': 'Source ↗', 'copied': 'Copied: '
    },
    fr: {
      'nav.flagship': 'AquaSentinel AI', 'nav.projects': 'Projets', 'nav.experience': 'Parcours',
      'nav.awards': 'Distinctions', 'nav.skills': 'Compétences', 'nav.contact': 'Contact', 'nav.menu': 'Menu',
      'hero.badge': 'Master 2 · Ouvert R&D, Embarqué & IA Edge',
      'hero.kicker': 'Ahmed Oukali · Tiaret, Algérie',
      'hero.title': 'Des systèmes embarqués qui transforment les signaux en décisions.',
      'hero.lead': 'Ingénieur en systèmes embarqués et électronique (Master 2, déc. 2026). PCB multicouches, firmware bare-metal, automatisation PLC/SCADA et IA embarquée — conçus comme un seul système cohérent.',
      'hero.ctaProjects': 'Voir les études de cas', 'hero.ctaCv': 'Télécharger le CV (FR)', 'hero.ctaContact': 'Me contacter',
      'probe.title': 'Simulateur de sonde multi-profondeurs',
      'probe.black': 'Sol noir', 'probe.red': 'Sol rouge', 'probe.brown': 'Sol brun',
      'probe.pause': 'Mettre en pause', 'probe.resume': 'Reprendre', 'probe.fault': 'Simuler capteur défaillant',
      'probe.disclaimer': 'Simulation illustrative (concept TRL-4), non issue de mesures terrain.',
      'kpi.rank': 'Classé en Électronique', 'kpi.sme': 'SME 2026 · AgriTech & Biotech',
      'kpi.seminnov': "SEM'INNOV CRTSE (Phase finale)", 'kpi.auc': 'DiaInfect AUC temporel',
      'about.eyebrow': 'Profil', 'about.title': "La rigueur matérielle au service de l'intelligence.",
      'about.p1': "Ahmed Oukali, titulaire d'un Master 2 en Systèmes embarqués et Électronique (Université Ibn Khaldoun de Tiaret, 7 décembre 2026). Je conçois des systèmes complets reliant capteurs, électronique, firmware bas niveau et IA.",
      'about.p2': "Au-delà de l'embarqué (PIC, dsPIC, STM32, ESP32, Raspberry Pi 5, Altium Designer), j'interviens en automatisation industrielle (Siemens PLC, IHM, SCADA) et sur des interfaces de supervision claires.",
      'about.nowLbl': 'Actuellement', 'about.nowVal': 'Équipe technique & commercial chez Tassyir Digital Agency (PLC / IHM / SCADA & liaison client)',
      'about.beforeLbl': 'Avant', 'about.beforeVal': 'Développement logiciel & formateur robotique chez SIINE Academy (déc. 2025 – avr. 2026)',
      'about.langLbl': 'Langues', 'about.langVal': 'Arabe (maternelle) · Français (intermédiaire) · Anglais (intermédiaire)',
      'about.focusLbl': 'Axes R&D', 'about.focusVal': 'IA embarquée, fiabilité des capteurs, traitement du signal, agriculture de précision et vision',
      'about.caption': 'Embarqué & IA Edge',
      'flag.eyebrow': 'Projet Phare R&D', 'flag.title': 'AquaSentinel AI · FLA7PRO',
      'status.dev': 'En développement · PoC Lab TRL-4',
      'flag.lead': "Profilage d'humidité et de température du sol à plusieurs profondeurs pour l'analyse de la zone racinaire et l'irrigation de précision.",
      'flag.b1': 'Sonde sur mesure combinant électrodes capacitives hélicoïdales et mesure thermique multi-niveaux.',
      'flag.b2': 'Étage analogique et conditionnement du signal (TLV272) pour une acquisition fiable avant filtrage.',
      'flag.b3': 'Détection des capteurs défaillants par recoupement local et interprétation sec / humide / saturé.',
      'flag.b4': 'Deux mois d’essais sur sols noir, rouge et brun évalués avec KNN et MLP.',
      'flag.note': "Transparence : l'autonomie complète et les performances terrain restent en cours de validation.",
      'pipe.1': 'Sonde dédiée', 'pipe.2': 'Conditionnement', 'pipe.3': 'MCU Embarqué', 'pipe.4': 'Validation', 'pipe.5': 'Inférence Edge', 'pipe.6': 'Interface locale',
      'flag.roadTitle': 'Feuille de route & distinctions',
      'flag.roadText': "Évolution prévue des nœuds PIC vers STM32 + nRF24L01 reliés à un hub Raspberry Pi 5. Sélectionné : SME 2026 (2e AgriTech & Biotech), SEM'INNOV – CRTSE (SEM26-0081), EcoShift Tiaret IJI 2026 et Riwam (16/60).",
      'flag.platTitle': 'Plateforme & démonstrations',
      'flag.platText': 'Découvrez le tableau de bord du projet et les vidéos sur YouTube @FLA7PRO.',
      'flag.openPlat': 'Ouvrir la plateforme',
      'proj.eyebrow': 'Sélection', 'proj.title': 'Projets & Études de cas',
      'filter.all': 'Tous', 'filter.embedded': 'Embarqué & PCB', 'filter.ai': 'IA & Données', 'filter.robotics': 'Robotique & IoT', 'filter.web': 'Web & UI',
      'exp.eyebrow': 'Parcours', 'exp.title': 'Expérience & Formation',
      'exp.workHeading': 'Expérience professionnelle', 'exp.eduHeading': 'Formation & certificats',
      'exp.tassyirRole': "Membre de l'équipe technique & Commercial",
      'exp.tassyirDesc': 'Automatisation industrielle (PLC, IHM, SCADA), opérations commerciales et coordination entre ingénierie et besoins clients.',
      'exp.siineRole': 'Développement logiciel & Formateur en robotique',
      'exp.siineDesc': 'Contribution à des projets logiciels et web (MAZE GARDEN) et animation d’ateliers pratiques de robotique.',
      'edu.m2': 'Université Ibn Khaldoun de Tiaret, Faculté des Sciences Appliquées, Génie Électrique.',
      'edu.innov': 'Programme d’innovation technique et d’ingénierie.',
      'edu.lic': 'Université Ibn Khaldoun de Tiaret · Classé premier en Électronique.',
      'edu.startup': 'Université de Tiaret.',
      'aw.eyebrow': 'Distinctions', 'aw.title': 'Concours & Sélections',
      'aw.sme': 'Finaliste officiel (AquaSentinel AI), 16 retenus sur 60 en AgriTech & Biotech (2e place rapportée).',
      'aw.seminnov': 'Sélection phase finale (40 projets sur 111) en IA et efficacité énergétique.',
      'aw.inapi': 'Journée mondiale des examinateurs PI — 3e place rapportée catégorie Marques.',
      'aw.invtech': 'Hackathon 5G & IoT (Sidi Abdellah) — Prix spécial ville intelligente et maintenance prédictive.',
      'aw.drone': 'Drones agricoles autonomes : navigation, détection d’objets et télémétrie.',
      'aw.nova': 'Smart city & durabilité : gestion énergétique IoT, trafic et déchets intelligents.',
      'aw.moreLbl': 'Autres sélections & programmes :',
      'sk.eyebrow': 'Savoir-faire', 'sk.title': 'Compétences & Formations',
      'sk.c1': 'Embarqué & Microcontrôleurs', 'sk.c2': 'Firmware & Protocoles', 'sk.c3': 'Automatisation industrielle',
      'sk.c4': 'Électronique & CAO (EDA)', 'sk.c5': 'IA, ML & Vision', 'sk.c6': 'Logiciel, Web & Outils',
      'sk.certHeading': 'Formations techniques complémentaires',
      'ct.eyebrow': 'Contact', 'ct.title': 'Construisons un projet fiable ensemble.',
      'ct.lead': 'Disponible pour des postes d’ingénieur, collaborations R&D et projets embarqués, IA Edge ou automatisation.',
      'ct.copy': 'Cliquer pour copier', 'ct.visit': 'Ouvrir le profil ↗',
      'ct.formTitle': 'Message rapide', 'ct.formHint': 'Ouvre votre messagerie vers ahmed.oukali@univ-tiaret.dz.',
      'ct.nameLbl': 'Votre nom', 'ct.subjLbl': 'Sujet', 'ct.msgLbl': 'Message', 'ct.send': 'Préparer l’e-mail ↗',
      'footer.tag': 'Du silicium jusqu’à l’interface.',
      'btn.case': 'Étude de cas →', 'btn.code': 'Code ↗', 'copied': 'Copié : '
    },
    ar: {
      'nav.flagship': 'AquaSentinel AI', 'nav.projects': 'المشاريع', 'nav.experience': 'المسار',
      'nav.awards': 'الجوائز', 'nav.skills': 'المهارات', 'nav.contact': 'تواصل', 'nav.menu': 'القائمة',
      'hero.badge': 'ماستر 2 · متاح لفرص البحث والتطوير والأنظمة المدمجة',
      'hero.kicker': 'أحمد عوكالي · تيارت، الجزائر',
      'hero.title': 'أبني عتاداً ذكياً يحوّل الإشارات الخام إلى قرارات دقيقة.',
      'hero.lead': 'مهندس أنظمة مدمجة وإلكترونيات (ماستر 2، ديسمبر 2026). من تصميم لوحات PCB متعددة الطبقات وبرمجة المتحكمات إلى الأتمتة الصناعية PLC/SCADA وواجهات الذكاء الاصطناعي الطرفي.',
      'hero.ctaProjects': 'تصفح دراسات الحالة', 'hero.ctaCv': 'تحميل السيرة الذاتية (FR)', 'hero.ctaContact': 'تواصل معي',
      'probe.title': 'محاكي مسبار رطوبة التربة متعدد الأعماق',
      'probe.black': 'تربة سوداء', 'probe.red': 'تربة حمراء', 'probe.brown': 'تربة بنية',
      'probe.pause': 'إيقاف الموجة', 'probe.resume': 'تشغيل الموجة', 'probe.fault': 'محاكاة عطل حساس',
      'probe.disclaimer': 'محاكاة توضيحية لنموذج مخبري (TRL-4)، وليست قياسات ميدانية فعلية.',
      'kpi.rank': 'الأول في تخصص الإلكترونيات', 'kpi.sme': 'SME 2026 · المرتبة 2 AgriTech',
      'kpi.seminnov': "SEM'INNOV CRTSE (النهائي)", 'kpi.auc': 'دقة DiaInfect الزمنية (AUC)',
      'about.eyebrow': 'نبذة', 'about.title': 'دقة الهندسة المادية مع ذكاء البرمجيات.',
      'about.p1': 'أنا أحمد عوكالي، خريج ماستر 2 في الأنظمة المدمجة والإلكترونيات بجامعة ابن خلدون بتيارت (ديسمبر 2026). أعمل على بناء أنظمة متكاملة تربط بين الحساسات والدوائر والـ Firmware والذكاء الاصطناعي.',
      'about.p2': 'إلى جانب الأنظمة المدمجة (PIC, dsPIC, STM32, ESP32, Raspberry Pi 5, Altium)، أعمل على الأتمتة الصناعية (Siemens PLC/HMI/SCADA) وبناء واجهات مراقبة واضحة وسهلة الاستخدام.',
      'about.nowLbl': 'حالياً', 'about.nowVal': 'عضو الفريق التقني والتجاري في Tassyir Digital Agency (PLC/HMI/SCADA والتنسيق مع العملاء)',
      'about.beforeLbl': 'سابقاً', 'about.beforeVal': 'فريق تطوير البرمجيات ومكوّن روبوتيك في SIINE Academy (ديسمبر 2025 – أفريل 2026)',
      'about.langLbl': 'اللغات', 'about.langVal': 'العربية (لغة أم) · الفرنسية (متوسط) · الإنجليزية (متوسط)',
      'about.focusLbl': 'الاهتمامات البحثية', 'about.focusVal': 'الذكاء الاصطناعي الطرفي، موثوقية الحساسات، معالجة الإشارة، الزراعة الدقيقة والرؤية الحاسوبية',
      'about.caption': 'أنظمة مدمجة وذكاء اصطناعي',
      'flag.eyebrow': 'المشروع الرئيسي للبحث والتطوير', 'flag.title': 'AquaSentinel AI · FLA7PRO',
      'status.dev': 'قيد التطوير · نموذج مخبري TRL-4',
      'flag.lead': 'نظام لقياس رطوبة وحرارة التربة في عدة أعماق لإعادة بناء حالة منطقة الجذور ودعم قرارات الري الذكي.',
      'flag.b1': 'مسبار مخصص يجمع بين أقطاب سعوية حلزونية واستشعار حراري متعدد المستويات.',
      'flag.b2': 'مرحلة تكييف وتضخيم إشارة تناظرية (TLV272) لرفع استقرار القراءات قبل المعالجة الرقمية.',
      'flag.b3': 'البحث في كشف الحساسات المعطلة عبر المقارنة المحلية وتصنيف التربة (جافة، رطبة، مشبعة).',
      'flag.b4': 'شهرَان من التجارب المخبرية على التربة السوداء والحمراء والبنية باستخدام KNN وMLP.',
      'flag.note': 'ملاحظة شفافية: الاستقلالية الكاملة والأداء الميداني طويل المدى لا يزالان قيد التحقق والتطوير.',
      'pipe.1': 'المسبار المخصص', 'pipe.2': 'تكييف الإشارة', 'pipe.3': 'المتحكم المدمج', 'pipe.4': 'التحقق من القراءة', 'pipe.5': 'الاستدلال الطرفي', 'pipe.6': 'واجهة محلية',
      'flag.roadTitle': 'خارطة التطوير والاعتمادات',
      'flag.roadText': 'الانتقال المستهدف من عقد PIC إلى STM32 مع روابط nRF24L01 مرتبطة بـ Raspberry Pi 5. تم اختيار المشروع في SME 2026 (المرتبة 2) وSEM\'INNOV – CRTSE (40/111) وEcoShift IJI 2026 وRiwam (16/60).',
      'flag.platTitle': 'المنصة والتوثيق',
      'flag.platText': 'تصفّح واجهة المنصة التجريبية وشاهد الفيديوهات الموثّقة على قناة FLA7PRO.',
      'flag.openPlat': 'فتح المنصة',
      'proj.eyebrow': 'أعمال مختارة', 'proj.title': 'المشاريع ودراسات الحالة',
      'filter.all': 'الكل', 'filter.embedded': 'مدمج و PCB', 'filter.ai': 'ذكاء وبيانات', 'filter.robotics': 'روبوتيك و IoT', 'filter.web': 'ويب وواجهات',
      'exp.eyebrow': 'المسار', 'exp.title': 'الخبرة والتعليم',
      'exp.workHeading': 'الخبرة العملية', 'exp.eduHeading': 'الشهادات والتكوين',
      'exp.tassyirRole': 'عضو الفريق التقني والتجاري',
      'exp.tassyirDesc': 'الأتمتة الصناعية والحلول الرقمية (تحديثات PLC وHMI وSCADA)، العمليات التجارية، والربط بين الهندسة واحتياجات الزبائن.',
      'exp.siineRole': 'عضو تطوير البرمجيات ومكوّن روبوتيك',
      'exp.siineDesc': 'المساهمة في مشاريع برمجية وويب (مثل MAZE GARDEN) وتأطير الورشات التطبيقية في الروبوتيك.',
      'edu.m2': 'جامعة ابن خلدون بتيارت، كلية العلوم التطبيقية، قسم الهندسة الكهربائية.',
      'edu.innov': 'برنامج الابتكار التقني والهندسي.',
      'edu.lic': 'جامعة ابن خلدون بتيارت · المرتبة الأولى في تخصص الإلكترونيات.',
      'edu.startup': 'جامعة تيارت.',
      'aw.eyebrow': 'التميز', 'aw.title': 'المسابقات والجوائز',
      'aw.sme': 'متأهل نهائي رسمي بمشروع AquaSentinel AI ضمن 16 من 60 مشروعاً (المرتبة 2 مسجلة في AgriTech & Biotech).',
      'aw.seminnov': 'اختيار للمرحلة النهائية ضمن 40 من 111 مشروعاً في الذكاء الاصطناعي والنجاعة الطاقوية.',
      'aw.inapi': 'اليوم العالمي لفاحصي الملكية الفكرية — المرتبة 3 مسجلة في فئة العلامات التجارية.',
      'aw.invtech': 'هاكاثون الجيل الخامس وإنترنت الأشياء — جائزة خاصة لحلول المدن الذكية والصيانة التنبؤية.',
      'aw.drone': 'طائرات مسيّرة زراعية ذاتية: الملاحة، كشف الأجسام ونقل البيانات الفوري.',
      'aw.nova': 'مسار الاستدامة والمدن الذكية: إدارة الطاقة بـ IoT وتحسين المرور والنفايات.',
      'aw.moreLbl': 'اختيارات وبرامج إضافية:',
      'sk.eyebrow': 'القدرات', 'sk.title': 'المهارات والتكوينات التقنية',
      'sk.c1': 'الأنظمة المدمجة والمتحكمات', 'sk.c2': 'الـ Firmware والبروتوكولات', 'sk.c3': 'الأتمتة الصناعية',
      'sk.c4': 'الإلكترونيات و EDA', 'sk.c5': 'الذكاء الاصطناعي والرؤية', 'sk.c6': 'البرمجيات والويب والأدوات',
      'sk.certHeading': 'التكوينات التقنية التكميلية',
      'ct.eyebrow': 'التواصل', 'ct.title': 'لنبنِ معاً مشروعاً متقناً وموثوقاً.',
      'ct.lead': 'متاح لفرص العمل الهندسي، التعاون البحثي، ومشاريع الأنظمة المدمجة والذكاء الاصطناعي الطرفي والأتمتة الصناعية.',
      'ct.copy': 'اضغط للنسخ', 'ct.visit': 'فتح الحساب ↗',
      'ct.formTitle': 'رسالة سريعة', 'ct.formHint': 'يفتح تطبيق البريد تلقائياً موجّهاً إلى ahmed.oukali@univ-tiaret.dz.',
      'ct.nameLbl': 'الاسم', 'ct.subjLbl': 'الموضوع', 'ct.msgLbl': 'الرسالة', 'ct.send': 'إنشاء البريد ↗',
      'footer.tag': 'من الدائرة الإلكترونية إلى الواجهة.',
      'btn.case': 'دراسة الحالة ←', 'btn.code': 'المصدر ↗', 'copied': 'تم النسخ: '
    }
  };

  /* ===== Projects & Rich Case Studies ===== */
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
        fr: 'Pipeline ML complet estimant la probabilité d’hémoculture positive sur données hospitalières publiques (ARMD-UTSW, 2004–2025) avec test temporel.',
        ar: 'سير عمل تعلم آلي متكامل لتقدير احتمالية إيجابية مزرعة الدم انطلاقاً من بيانات مستشفى عامة (2004–2025) مع اختبار زمني صارم.'
      },
      metrics: [
        { v: '285,359', l: { en: 'Requests', fr: 'Demandes', ar: 'طلب' } },
        { v: '0.761', l: { en: 'Temp. AUC', fr: 'AUC temp.', ar: 'AUC زمني' } },
        { v: '123', l: { en: 'Features', fr: 'Variables', ar: 'متغير' } }
      ],
      tags: ['Python', 'ML', '7 Algorithms', 'Temporal Audit'],
      url: 'https://github.com/ahmedoukali-pixel/dia-infect',
      case: {
        problem: {
          en: 'Standard random splits leak patient history in clinical datasets. The challenge was building a leak-free retrospective ML benchmark across 285,359 blood culture requests (6,648 positive, ~2.9% test prevalence).',
          fr: 'Les séparations aléatoires créent des fuites de données patient. L’enjeu était de bâtir un benchmark rétrospectif sans fuite sur 285 359 demandes (6 648 positives, prévalence ~2,9%).',
          ar: 'التقسيم العشوائي في البيانات الطبية يسرّب بيانات المرضى؛ التحدي كان بناء تقييم زمني نزيه لـ 285,359 طلباً (6,648 إيجابية، بنسبة ~2.9%).'
        },
        approach: {
          en: 'Data cleaning, target definition, engineering of 123 tabular features, comparison of 7 algorithms, patient-level splitting, temporal holdout evaluation, and quality audit.',
          fr: 'Préparation des données, définition cible, ingénierie de 123 variables, comparaison de 7 algorithmes, séparation par patient et audit qualité.',
          ar: 'تنظيف البيانات، هندسة 123 خاصية، مقارنة 7 خوارزميات، فصل على مستوى المريض وتقييم على فترة زمنية لاحقة.'
        },
        outcome: {
          en: 'Achieved 0.761 AUC and 0.114 average precision on the temporal holdout set. Explicitly documented as a retrospective research prototype — NOT a clinical diagnostic tool; external validation is still required.',
          fr: 'AUC temporel de 0,761 et précision moyenne de 0,114. Prototype de recherche rétrospectif (non diagnostic clinique) nécessitant une validation externe.',
          ar: 'حقق AUC بقيمة 0.761 ومتوسط دقة 0.114. نموذج بحثي استرجاعي وليس أداة تشخيص سريرية، ويتطلب تحققاً خارجياً.'
        }
      }
    },
    {
      id: 'paint-ai',
      cat: 'embedded',
      statusType: 'done',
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
      interactiveRgb: true,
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
        en: 'Multi-layer Altium Designer board engineered for signal integrity, power distribution, EMI/EMC discipline, and thermal constraints. Click a render to inspect.',
        fr: 'Circuit imprimé multicouche sous Altium Designer intégrant intégrité du signal, distribution de puissance, EMI/EMC et contraintes thermiques.',
        ar: 'لوحة دوائر مطبوعة متعددة الطبقات عبر Altium Designer مع مراعاة سلامة الإشارة وتوزيع الطاقة والتبريد.'
      },
      tags: ['Altium Designer', 'Signal Integrity', 'EMI/EMC', 'Thermal'],
      pcbThumbs: [
        { src: 'ahmed-assets/pcb-top.webp', cap: 'PCB Top View — 3D Render (Altium Designer)' },
        { src: 'ahmed-assets/pcb-chip.webp', cap: 'Microcontroller Side — 3D Render (Altium Designer)' }
      ],
      case: {
        problem: {
          en: 'Compact embedded systems suffer noise, crosstalk, and heat concentration without deliberate PCB stack-up and routing.',
          fr: 'Les cartes compactes souffrent de bruit et d’échauffement sans routage et empilement maîtrisés.',
          ar: 'اللوحات المدمجة تعاني من التشويش والحرارة إذا لم يُراعَ تخطيط الطبقات والمسارات بدقة.'
        },
        approach: {
          en: 'Designed architecture, power/ground planes, component placement, and routing inside Altium Designer prioritizing thermal dissipation and clean return paths.',
          fr: 'Architecture, plans d’alimentation, placement et routage sous Altium Designer.',
          ar: 'تخطيط المعمارية ومسارات الطاقة والتوزيع الحراري داخل Altium Designer.'
        },
        outcome: {
          en: 'Completed multi-layer manufacturing-ready design verified through 3D visualization.',
          fr: 'Conception multicouche finalisée et validée en rendu 3D.',
          ar: 'تصميم نهائي متعدد الطبقات تم التحقق منه بالعرض ثلاثي الأبعاد.'
        }
      }
    },
    {
      id: 'robot',
      cat: 'robotics',
      statusType: 'done',
      status: { en: 'Completed', fr: 'Réalisé', ar: 'مكتمل' },
      title: {
        en: 'Autonomous Robot with AI Vision',
        fr: 'Robot autonome avec vision par IA',
        ar: 'روبوت ذاتي القيادة برؤية ذكية'
      },
      summary: {
        en: 'Embedded robotics platform integrating onboard computer vision for object recognition and autonomous navigation.',
        fr: 'Plateforme robotique intégrant la vision embarquée pour la détection d’objets et la navigation.',
        ar: 'منصة روبوتية تستخدم الرؤية الحاسوبية المدمجة للتعرّف على الأجسام والملاحة الذاتية.'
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
        approach: { en: 'Connected ESP32 control nodes over Wi-Fi/BLE and MQTT to a cloud API and mobile interface with optimization logic.', fr: 'Nœuds ESP32 via MQTT, API cloud et application mobile.', ar: 'ربط عقد ESP32 عبر MQTT بواجهة سحابية وتطبيق موبايل.' },
        outcome: { en: 'End-to-end remote control and supervision system.', fr: 'Système complet de supervision et contrôle à distance.', ar: 'نظام متكامل للمراقبة والتحكم عن بُعد.' }
      }
    },
    {
      id: 'maze-garden',
      cat: 'web',
      statusType: 'done',
      status: { en: 'Completed', fr: 'Réalisé', ar: 'مكتمل' },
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
        outcome: { en: 'Early R&D concept aligned with Drone Innovation Challenge finalist work.', fr: 'Concept en cours de développement.', ar: 'مشروع بحث وتطوير قيد الاستكمال.' }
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
        fr: 'Expérimentations non publiées (8×8 niveaux de gris, codage 4 bits, ~46% préliminaire).',
        ar: 'تجارب أولية غير منشورة بتمثيل 8×8 وترميز 4-bit (دقة أولية ~46% وليست معياراً نهائياً).'
      },
      tags: ['8×8 Grayscale', '4-bit Encoding', 'Neural Nets'],
      case: {
        problem: { en: 'Exploring extreme memory compression for Arabic character recognition on constrained devices.', fr: 'Explorer une compression extrême pour la reconnaissance arabe.', ar: 'اختبار ضغط شديد للبيانات للتعرف على الحروف العربية على متحكمات محدودة.' },
        approach: { en: 'Downsampled 8×8 grayscale matrices with 4-bit quantization tested in exploratory neural networks.', fr: 'Matrices 8×8 quantifiées sur 4 bits testées en réseaux de neurones.', ar: 'مصفوفات 8×8 بترميز 4 بت مع شبكات عصبية استكشافية.' },
        outcome: { en: '~46% preliminary accuracy reported strictly as an early exploratory result, not a final benchmark.', fr: 'Résultat préliminaire (~46%), non publié et non final.', ar: 'نتيجة استكشافية أولية (~46%) وليست تقييماً نهائياً.' }
      }
    }
  ];

  let currentLang = localStorage.getItem('ao_lang') || 'en';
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
  const stack = [['c','C'],['cplusplus','C++'],['python','Python'],['arduino','Arduino'],['espressif','ESP32'],['stmicroelectronics','STM32'],['raspberrypi','Raspberry Pi'],['tensorflow','TensorFlow Lite'],['opencv','OpenCV'],['kicad','KiCad'],['altiumdesigner','Altium'],['sqlite','SQLite'],['mqtt','MQTT'],['freertos','FreeRTOS'],['docker','Docker'],['git','Git'],['javascript','JavaScript']];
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
        <div><span class="status-tag ${p.statusType}">${p.status[currentLang]}</span></div>
        <h3>${p.title[currentLang]}</h3>
        <p>${p.summary[currentLang]}</p>
        ${p.metrics ? `<div class="proj-metrics">${p.metrics.map(m => `<div><b>${m.v}</b><small>${m.l[currentLang]}</small></div>`).join('')}</div>` : ''}
        ${p.pcbThumbs ? `<div class="pcb-preview-row">${p.pcbThumbs.map(im => `<button type="button" class="pcb-thumb" data-lb="${im.src}" data-cap="${im.cap}"><img src="${im.src}" alt="${im.cap}" loading="lazy"></button>`).join('')}</div>` : ''}
        <div class="chipset">${p.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
        <div class="card-foot">
          <button type="button" class="card-link" data-open="${p.id}">${t['btn.case']}</button>
          ${p.url ? `<a class="card-link" href="${p.url}" target="_blank" rel="noopener">${t['btn.code']}</a>` : ''}
        </div>
      </article>
    `).join('');

    $$('[data-open]', grid).forEach(btn => btn.addEventListener('click', () => openCaseModal(btn.dataset.open)));
    $$('[data-lb]', grid).forEach(btn => btn.addEventListener('click', () => openLightbox(btn.dataset.lb, btn.dataset.cap)));
  };

  /* ===== Case Study Modal (+ Interactive RGB Demo) ===== */
  const caseModal = $('#caseModal');
  const openCaseModal = (id) => {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    const labels = {
      en: { prob: 'Challenge', app: 'Engineering Approach', out: 'Result & Scope', rgb: 'Conceptual RGB Mixing Preview (Proprietary Model Confidential)' },
      fr: { prob: 'Défi', app: 'Approche technique', out: 'Résultats & limites', rgb: 'Aperçu conceptuel RGB (modèle propriétaire confidentiel)' },
      ar: { prob: 'التحدي', app: 'المنهجية الهندسية', out: 'النتيجة والنطاق', rgb: 'معاينة تفاعلية لمفهوم مطابقة RGB (الخوارزمية الأصلية سرية)' }
    }[currentLang];

    $('#caseStatus').className = `status-tag ${p.statusType}`;
    $('#caseStatus').textContent = p.status[currentLang];
    $('#caseTitle').textContent = p.title[currentLang];

    let html = `
      <div class="modal-block"><h4>${labels.prob}</h4><p>${p.case.problem[currentLang]}</p></div>
      <div class="modal-block"><h4>${labels.app}</h4><p>${p.case.approach[currentLang]}</p></div>
      <div class="modal-block"><h4>${labels.out}</h4><p>${p.case.outcome[currentLang]}</p></div>
    `;

    if (p.interactiveRgb) {
      html += `
        <div class="modal-block">
          <h4>${labels.rgb}</h4>
          <div class="rgb-demo">
            <div class="swatch" id="rgbSwatch" style="background:rgb(44,120,168)"></div>
            <div class="rgb-sliders">
              <label>R <input type="range" id="rIn" min="0" max="255" value="44"><span id="rVal">44</span></label>
              <label>G <input type="range" id="gIn" min="0" max="255" value="120"><span id="gVal">120</span></label>
              <label>B <input type="range" id="bIn" min="0" max="255" value="168"><span id="bVal">168</span></label>
            </div>
            <div class="mix-out" id="mixOut">Base ratio (approx. CMY conceptual): C 74% · M 29% · Y 0% · K 34%</div>
          </div>
        </div>
      `;
    }
    html += `<div class="chipset">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>`;
    if (p.url) html += `<div style="margin-top:6px"><a class="btn primary sm" href="${p.url}" target="_blank" rel="noopener">${I18N[currentLang]['btn.code']}</a></div>`;

    $('#caseBody').innerHTML = html;

    if (p.interactiveRgb) {
      const updateRgb = () => {
        const r = +$('#rIn').value, g = +$('#gIn').value, b = +$('#bIn').value;
        $('#rVal').textContent = r; $('#gVal').textContent = g; $('#bVal').textContent = b;
        $('#rgbSwatch').style.background = `rgb(${r},${g},${b})`;
        const rn = r/255, gn = g/255, bn = b/255;
        const k = 1 - Math.max(rn, gn, bn);
        const c = k === 1 ? 0 : Math.round(((1 - rn - k) / (1 - k)) * 100);
        const m = k === 1 ? 0 : Math.round(((1 - gn - k) / (1 - k)) * 100);
        const y = k === 1 ? 0 : Math.round(((1 - bn - k) / (1 - k)) * 100);
        $('#mixOut').textContent = `Conceptual pigment mix (CMYK approx.): C ${c}% · M ${m}% · Y ${y}% · K ${Math.round(k*100)}%`;
      };
      ['#rIn','#gIn','#bIn'].forEach(sel => $(sel).addEventListener('input', updateRgb));
    }

    caseModal.showModal();
  };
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
    $$('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    $('#toggleLive').textContent = waveRunning ? dict['probe.pause'] : dict['probe.resume'];
    renderProjects();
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

  /* ===== Interactive Multi-Depth Soil Probe ===== */
  const depths = [10, 20, 30, 40, 60], root = [20, 30, 40];
  const soilBias = { black: 6, red: -6, brown: 0 };
  let activeSoil = 'black', waveRunning = true, faultSim = false, tickNum = 0;

  const layersBox = $('#layers');
  layersBox.innerHTML = depths.map(d =>
    `<div class="layer${root.includes(d) ? ' root' : ''}"><span>${d} cm</span><div class="bar"><i></i></div><b>0%</b></div>`
  ).join('');
  const rows = $$('.layer', layersBox);

  const updateProbe = () => {
    const bias = soilBias[activeSoil] || 0;
    const vals = depths.map((d, i) => Math.round(Math.min(96, Math.max(10, 50 + bias + 26 * Math.sin(tickNum / 3.0 - i * 0.65) + i * 3.5))));
    rows.forEach((row, i) => {
      const isFaulty = faultSim && i === 2;
      row.classList.toggle('faulty', isFaulty);
      $('i', row).style.width = isFaulty ? '100%' : `${vals[i]}%`;
      $('b', row).textContent = isFaulty ? 'ERR' : `${vals[i]}%`;
    });

    const validRootVals = depths.reduce((arr, d, i) => {
      if (root.includes(d) && !(faultSim && i === 2)) arr.push(vals[i]);
      return arr;
    }, []);
    const avg = Math.round(validRootVals.reduce((a, b) => a + b, 0) / validRootVals.length);

    const status = $('#probeStatus'), verdict = $('#verdict');
    if (faultSim) {
      status.className = 'status-chip fault';
      status.textContent = 'FAULT';
      verdict.className = 'verdict alert';
      verdict.textContent = currentLang === 'ar'
        ? `تم عزل الحساس عند 30 سم (قراءة شاذة). متوسط الجذور الآمن: ${avg}%`
        : currentLang === 'fr'
        ? `Capteur 30 cm isolé (anomalie). Moyenne fiable : ${avg}%`
        : `30 cm node isolated (drift flagged). Fallback root-zone avg: ${avg}%`;
    } else {
      status.className = waveRunning ? 'status-chip' : 'status-chip paused';
      status.textContent = waveRunning ? 'LIVE' : 'HOLD';
      verdict.className = 'verdict';
      const needsWater = avg < 46;
      verdict.textContent = currentLang === 'ar'
        ? (needsWater ? `منطقة الجذور عند ${avg}% — يُوصى بالري` : `منطقة الجذور عند ${avg}% — الرطوبة مناسبة`)
        : currentLang === 'fr'
        ? (needsWater ? `Zone racinaire à ${avg}% — irriguer` : `Zone racinaire à ${avg}% — état optimal`)
        : (needsWater ? `Root zone at ${avg}% — irrigate recommended` : `Root zone at ${avg}% — hold, moisture optimal`);
    }
  };

  $$('.soil-tab').forEach(tab => tab.addEventListener('click', () => {
    activeSoil = tab.dataset.soil;
    $$('.soil-tab').forEach(b => b.classList.toggle('active', b === tab));
    updateProbe();
  }));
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
    setInterval(() => { if (waveRunning) { tickNum += 1; updateProbe(); } }, 2000);
  }

  /* ===== Scroll Progress & Scrollspy ===== */
  const bar = $('.scroll-progress');
  const navLinks = $$('#nav a');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    bar.style.transform = `scaleX(${pct})`;
  }, { passive: true });

  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(s => spy.observe(s));

  /* ===== Copy-to-Clipboard & Inquiry Form ===== */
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
    try {
      await navigator.clipboard.writeText(val);
      showToast(`${I18N[currentLang].copied}${val}`);
    } catch {
      showToast(val);
    }
  }));

  $('#inquiryForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subj = encodeURIComponent(`[Portfolio] ${f.get('subject')} — ${f.get('name')}`);
    const body = encodeURIComponent(`Hello Ahmed,\n\n${f.get('message')}\n\n— ${f.get('name')}`);
    window.location.href = `mailto:ahmed.oukali@univ-tiaret.dz?subject=${subj}&body=${body}`;
  });

  /* ===== Initialize ===== */
  applyLang(currentLang);
})();
