// data.js — Single source of truth (edit content here)

window.PORTFOLIO = {
  person: {
    fullName: "Mohamed Reda Mohamed",
    title: "Flutter Developer",
    location: "El-Minya, Egypt",
    availability: "Available for Relocation or Remote Work",
    email: "m.reda.tech@gmail.com",
    phone: "+201019422125",
    // ضع روابطك الحقيقية هنا
    links: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      youtube: "https://youtube.com",
      udemy: "https://udemy.com"
    },

    // ✅ CV داخل assets (هيشتغل محليًا وعلى الدومين)
    // لو موقعك هيتفتح من root: https://yourdomain.com/
    // استخدم: "/assets/..."
    // لو من فولدر: https://yourdomain.com/portfolio/
    // استخدم: "./assets/..."
    cvUrl: "./assets/Mohamed-Reda-CvvFlutter.pdf",

    // لو عندك صورة: ضع المسار هنا مثلا: "./assets/avatar.jpg"
    avatarUrl: ""
  },

  hero: {
    headline:
      "Mobile Developer & Founder of Code Plus. I deliver production-level Flutter apps with clean architecture, smooth UX, and performance optimizations.",
    quickChips: [
      { icon: "fa-solid fa-sitemap", label: "Clean Architecture" },
      { icon: "fa-solid fa-layer-group", label: "BLoC / Riverpod / Provider" },
      { icon: "fa-solid fa-fire", label: "Firebase" },
      { icon: "fa-solid fa-gauge-high", label: "Performance Optimization" },
      { icon: "fa-solid fa-rocket", label: "Production Delivery" }
    ],
    stats: [
      { label: "Focus", value: "Flutter Apps" },
      { label: "Strength", value: "Architecture" },
      { label: "Delivery", value: "Production-ready" },
      { label: "Work", value: "Remote / Relocation" }
    ]
  },

  about: {
    paragraphs: [
      "Mobile Developer & Founder of Code Plus, a startup software company. Successfully closed and managed the first client (Takamol – a training and business coaching company). Negotiated pricing, signed the project contract, and led the team to deliver the product ahead of deadline.",
      "Oversaw task distribution across the team (mobile app, dashboard, backend) while contributing directly to app development. Former Flutter Instructor at GDG On Campus (EELU Sohag). Certified in Artificial Intelligence Fundamentals (IBM SkillsBuild & Cisco Networking Academy), with skills in ML, DL, NLP, and ethical AI."
    ],
    bullets: [
      "Product mindset: ship, measure, iterate.",
      "Clean code + scalable architecture for teams.",
      "Performance-first: faster load + higher stability.",
      "Clear communication with stakeholders and teams."
    ],
    focusAreas: [
      "Flutter Development",
      "State Management",
      "Firebase",
      "REST APIs",
      "CI/CD",
      "UI Motion"
    ]
  },

  skills: [
    {
      group: "Flutter Development",
      icon: "fa-brands fa-flutter",
      hint: "Mobile Engineering",
      items: [
        { icon: "fa-brands fa-flutter", name: "Flutter" },
        { icon: "fa-solid fa-code", name: "Dart (OOP)" },
        { icon: "fa-solid fa-mobile-screen", name: "Responsive UI Design" },
        { icon: "fa-solid fa-wand-magic-sparkles", name: "Animations & Transitions" },
        { icon: "fa-solid fa-store", name: "Play Store & App Store Deployment" }
      ]
    },
    {
      group: "State Management",
      icon: "fa-solid fa-layer-group",
      hint: "App Architecture",
      items: [
        { icon: "fa-solid fa-diagram-project", name: "BLoC" },
        { icon: "fa-solid fa-leaf", name: "Riverpod" },
        { icon: "fa-solid fa-plug", name: "Provider" },
        { icon: "fa-solid fa-bolt", name: "GetX" }
      ]
    },
    {
      group: "Backend Integration",
      icon: "fa-solid fa-cloud",
      hint: "APIs & Tools",
      items: [
        { icon: "fa-solid fa-link", name: "RESTful APIs (GET/POST/CRUD)" },
        { icon: "fa-solid fa-brackets-curly", name: "JSON Parsing" },
        { icon: "fa-solid fa-vial", name: "Postman (API Testing)" },
        { icon: "fa-solid fa-credit-card", name: "Payment Integration" }
      ]
    },
    {
      group: "Data & Cloud",
      icon: "fa-solid fa-database",
      hint: "Persistence",
      items: [
        { icon: "fa-solid fa-database", name: "SQLite" },
        { icon: "fa-solid fa-box", name: "Hive" },
        { icon: "fa-solid fa-gear", name: "Shared Preferences" },
        { icon: "fa-solid fa-fire", name: "Firebase Auth" },
        { icon: "fa-solid fa-table", name: "Firestore" },
        { icon: "fa-solid fa-bell", name: "Notifications (FCM)" }
      ]
    },
    {
      group: "Architecture & Workflow",
      icon: "fa-solid fa-sitemap",
      hint: "Professional Setup",
      items: [
        { icon: "fa-solid fa-sitemap", name: "Clean Architecture" },
        { icon: "fa-solid fa-shield-halved", name: "SOLID Principles" },
        { icon: "fa-solid fa-cubes", name: "Design Patterns (Singleton/Factory/MVC/MVVM)" },
        { icon: "fa-brands fa-git-alt", name: "Git / GitHub" },
        { icon: "fa-solid fa-rotate", name: "CI/CD (GitHub Actions / Fastlane)" },
        { icon: "fa-solid fa-people-group", name: "Agile Workflow" }
      ]
    },
    {
      group: "Problem Solving",
      icon: "fa-solid fa-brain",
      hint: "DSA & More",
      items: [
        { icon: "fa-solid fa-brain", name: "Data Structures & Algorithms" },
        { icon: "fa-solid fa-trophy", name: "Competitive Programming (Codeforces)" },
        { icon: "fa-solid fa-code", name: "C++ Problem Solving" },
        { icon: "fa-brands fa-python", name: "Python (Practical Training)" },
        { icon: "fa-brands fa-java", name: "Java Fundamentals & OOP" }
      ]
    }
  ],

  projects: [
    {
      name: "Takamol Mobile Application (Enterprise App)",
      date: "08/2025 – 10/2025",
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.takamol.takamol", icon: "fa-brands fa-google-play" },
        { label: "App Store", url: "#", icon: "fa-brands fa-apple" }
      ],
      badges: ["Enterprise", "Flutter", "UI/UX"],
      description:
        "Contributed to the development of Takamol, a large-scale Flutter application serving enterprise clients.",
      bullets: [
        "Built scalable features and enhanced UI/UX.",
        "Reliable performance for 100+ enterprise users.",
        "Supported tens of thousands of daily transactions."
      ]
    },
    {
      name: "Dar Al-Akhera (Islamic Mobile App)",
      date: "08/2025 – 09/2025",
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.codeplus.dar_alakhera", icon: "fa-brands fa-google-play" }
      ],
      badges: ["Flutter", "Clean Architecture", "Performance"],
      description:
        "Flutter-based Islamic app with 10+ features including Quran, Hadith, and prayer times.",
      bullets: [
        "Implemented clean architecture with smooth UI/UX.",
        "Performance optimizations for a reliable experience.",
        "Used by 500+ active users."
      ]
    },
    {
      name: "Mr Vet App (Flutter Mobile App + Web Dashboard)",
      date: "11/2025 – 12/2025",
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.code_plus.mr_vet", icon: "fa-brands fa-google-play" }
      ],
      badges: ["Flutter", "FCM", "Bilingual", "Dashboard"],
      description:
        "Educational courses platform for a veterinary doctor with subscriptions and web dashboard.",
      bullets: [
        "Auth + course subscription access control.",
        "Firebase Cloud Messaging notifications.",
        "Arabic/English runtime switching.",
        "Web dashboard for courses and subscriptions."
      ]
    },
    {
      name: "StbtrFx (Mobile App + Web Dashboard)",
      date: "12/2025 – 01/2026",
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.code_plus.stbtrfx", icon: "fa-brands fa-google-play" }
      ],
      badges: ["Google Sign-In", "AdMob", "FCM", "Bilingual"],
      description:
        "Trading and financial analysis app with account tiers, recommendations, and learning content.",
      bullets: [
        "Free & VIP account management.",
        "Notifications via FCM + integrated AdMob.",
        "Arabic/English runtime switching.",
        "User-friendly interface for smooth navigation."
      ]
    },
    {
      name: "Alreef App (Mobile App + Firebase Dashboard)",
      date: "11/2025",
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.code_plus.al_reef_water", icon: "fa-brands fa-google-play" }
      ],
      badges: ["E-commerce", "Cart", "Favorites"],
      description:
        "Saudi-based e-commerce app for water services for mosques and individual customers.",
      bullets: [
        "Product/service selection + cart flow.",
        "Favorites + organized cards for clarity.",
        "Simple, efficient ordering process."
      ]
    },
    {
      name: "Tasky — Task Management App",
      date: "Ongoing",
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.codeplus.tasky", icon: "fa-brands fa-google-play" }
      ],
      badges: ["Productivity", "Simple UX"],
      description:
        "Task management app to organize daily tasks with a clean, fast interface.",
      bullets: [
        "Create, categorize, and complete tasks.",
        "Organized list view for quick tracking.",
        "Focus on simplicity and usability."
      ]
    }
  ],

  experience: [
    {
      role: "Flutter Developer — Full-time",
      org: "Takamol Company – Cairo, Egypt",
      time: "01/2025",
      description:
        "Delivered a fully functional production-level app used by real customers. Reduced loading time and improved stability through performance optimization. Collaborated with cross-functional teams to release features efficiently. Wrote clean, maintainable, scalable Flutter code."
    },
    {
      role: "Founder & CEO",
      org: "Code Plus",
      time: "2025 – Present",
      description:
        "Secured first client: Takamol. Negotiated pricing, drafted and signed the contract, delivered ahead of deadline. Delivered a complete solution (Mobile Application + Website). Led a small team across mobile, dashboard, backend while contributing directly to development."
    }
  ],

  training: [
    {
      title: "Flutter Development Training",
      org: "Information Technology Institute (ITI), Minya Branch",
      time: "07/2025 – 08/2025",
      description:
        "120 hours intensive Flutter & Dart training covering UI design, state management, backend integration through lectures and hands-on projects."
    },
    {
      title: "Mobile Development Track",
      org: "Sprints × Microsoft Summer Camp",
      time: "07/2025 – 09/2025",
      description:
        "3-month intensive program with hands-on training in modern tools and frameworks. Earned a joint certificate from Sprints and Microsoft."
    }
  ],

  education: [
    {
      title: "Bachelor’s Degree in Business Information Systems (BIS)",
      org: "Higher Institute, El-Zarqa — Damietta, Egypt",
      time: "Damietta, Egypt",
      description:
        "Focused on technology, data analysis, and business process optimization. Strong foundation in problem-solving and analytical thinking applied to real-world business challenges."
    }
  ],

  languages: "English (Proficient)"
};
