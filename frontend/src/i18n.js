import i18n from "i18next";
import { initReactI18next } from "react-i18next";


/* ==========================================================
   ENGLISH TRANSLATIONS
========================================================== */

const en = {

  /* ========================================================
     01. COMMON
  ======================================================== */

  common: {
    companyName: "International Operations Company",
    learnMore: "Learn More",
    arrow: "→",
  },


  /* ========================================================
     02. NAVBAR
  ======================================================== */

  navbar: {
    home: "Home",
    about: "About Us",
    journey: "Our Journey",
    team: "Our Team",
    services: "Services",
    coverage: "Coverage",
    clients: "Our Clients",
    contact: "Contact Us",
    gallery: "Gallery",
    quote: "Get A Quote",
    openMenu: "Open Navigation Menu",
    closeMenu: "Close Navigation Menu",
    selectLanguage: "Select Language",
    aboutIOC: "About IOC",
    overview: "Overview",
    insights: "Blogs & Insights"
  },


  /* ========================================================
     03. OUR TEAM
  ======================================================== */

  team: {
    hero: {
      label: "Our Team",
      title: "Leadership Behind",
      accent: "Operational Excellence",
      description:
        "Our leadership team brings together commercial, operational, financial and people-management expertise to support IOC's continued growth and service excellence.",
    },

    leadership: {
      label: "Leadership Team",
      title: "People Guiding IOC Forward",
      description:
        "Our leadership structure combines strategic direction with specialist management across the key functions that support our operations.",
    },

    photoPlaceholder: "Photo Coming Soon",

    linkedinButton: "LinkedIn Profile",

    managingDirector: {
      name: "Charbel Keyrouz",
      position: "Managing Director",
      description:
        "An accomplished Operating Partner and Senior Executive with extensive experience in driving transformational growth, operational excellence, and value creation across multi-country markets. As Managing Director of International Operations Company (IOC), he provides strategic leadership and direction across the company's operations, growth initiatives, and long-term development. He specialises in turning around underperforming businesses, integrating acquisitions, scaling operations, and optimising portfolios, with a strong focus on sustainable profitability and long-term enterprise value.",
    },

    members: {
      finance: {
        name: "Rajesh Kulkarni",
        position: "Finance Director",
        description:
          "A Chartered Accountant with over 25 years of experience in financial management, auditing, IFRS, and ERP. As Finance Director of IOC, he leads financial strategy, planning, and risk management, ensuring regulatory compliance and sustainable growth.",
      },

      sales: {
        name: "Saif AlMajali",
        position: "Sales Manager",
        description:
          "An accomplished commercial leader with expertise in sales strategy, business development, and operational management. Focused on driving revenue growth, optimising business performance, ensuring service excellence, and building long-term client relationships at IOC.",
      },

      operations: {
        name: "Ramy Youssef",
        position: "Operations Manager",
        description:
          "An experienced Operations Manager with over 14 years of expertise in waste management, facilities management, oil & gas, and transportation. Specialised in fleet management, cost optimisation, and operational excellence, with a proven ability to achieve operational targets.",
      },

      hrAdmin: {
        name: "Arwa Bin Ashban",
        position: "HR Manager",
        description:
          "An experienced HR professional specialising in HR operations, process improvement, and employee management. Focused on streamlining HR processes, enhancing workforce efficiency, and improving employee experience while supporting IOC's organisational growth.",
      },

    },

    structure: {
      label: "Organization Structure",
      title: "Clear Leadership. Integrated Operations.",
      description:
        "IOC's management structure supports coordinated decision-making across commercial, operational, financial and people functions.",
    },
  },


  /* ========================================================
     04. HOME HERO
  ======================================================== */

  hero: {
    label: "Established 1982 · Saudi Arabia",
    titleFirst: "Embracing",
    titleSecond: "Sustainable Living.",
    description:
      "Delivering integrated waste management, janitorial, pest control, MEP and environmental services for cleaner, safer and more sustainable communities across Saudi Arabia.",
    explore: "Explore Services",
    requestQuote: "Request A Quote",

    badges: [
      "Nationwide Coverage",
      "Integrated Services",
      "24/7 Operations",
    ],

    stats: [
      {
        value: "40+",
        label: "Years Of Excellence",
      },
      {
        value: "600+",
        label: "Clients Nationwide",
      },
      {
        value: "500+",
        label: "Employees",
      },
      {
        value: "24/7",
        label: "Customer Support",
      },
    ],

    scroll: "Scroll To Discover",
    scrollLabel: "Scroll To About Section",
  },


  /* ========================================================
     05. ABOUT
  ======================================================== */

  about: {
    imageAlt:
      "IOC Employee Representing Decades Of Operational Excellence",

    label: "About IOC/ECO",

    title: "Delivering Excellence",

    titleAccent: "Since 1982",

    paragraphOne:
      "International operations company provides integrated facility management and environmental services across Saudi Arabia.",

    paragraphTwo:
      "With more than four decades of experience, we support businesses, industries and communities through reliable, sustainable and professionally managed solutions.",

    highlights: [
      {
        value: "600+",
        label: "Clients Served",
      },
      {
        value: "500+",
        label: "Employees",
      },
      {
        value: "40+",
        label: "Years Of Experience",
      },
      {
        value: "1982",
        label: "Established",
      },
    ],

    button: "Learn More About Us",
  },


  /* ========================================================
     06. SERVICES SECTION
  ======================================================== */

  servicesSection: {
    label: "Our Services",

    title: "Four Verticals. One Standard Of Delivery.",

    description:
      "From daily workplace care to critical building systems, IOC/ECO delivers services shaped around your facility and operational needs.",

    viewLabel: "View {{service}}",

    learnMore: "Learn More",
  },


  /* ========================================================
     07. COVERAGE
  ======================================================== */

  coverage: {
    label: "Our Coverage",

    title: "Operational Coverage Across The",

    titleAccent: "Kingdom Of Saudi Arabia",

    description:
      "IOC provides integrated facility management and operational support across major cities and industrial regions throughout the kingdom.",

    currentCoverageLabel: "Current Coverage",

    currentCoverageCount: "{{count}} Locations",

    locationsLabel: "Operational Locations",

    locationsCount: "{{count}} Locations",

    locations: {
      Riyadh: {
        name: "Riyadh",
        region: "Central Region",
      },
      Jeddah: {
        name: "Jeddah",
        region: "Western Region",
      },
      Dammam: {
        name: "Dammam",
        region: "Eastern Region",
      },
      Jubail: {
        name: "Jubail",
        region: "Eastern Industrial Region",
      },
    },

    futureCoverageLabel: "Future Coverage",

    futureCoverageCount: "{{count}} Locations",

    futureLocations: {
      Makkah: {
        name: "Makkah",
        region: "Western Region",
      },
      Madinah: {
        name: "Madinah",
        region: "Western Region",
      },
      Yanbu: {
        name: "Yanbu",
        region: "Western Region",
      },
    },

    network: "IOC Operational Network",

    networkTitle: "Kingdom-Wide Service Coverage",

    active: "Active",

    popup: "IOC Operational Service Coverage",

    stats: [
      {
        value: "4",
        label: "Operational Hubs",
      },
      {
        value: "24/7",
        label: "Support Services",
      },
      {
        value: "KSA",
        label: "Nationwide Capability",
      },
    ],
  },


  /* ========================================================
     08. OUR JOURNEY
  ======================================================== */

  journey: {
    hero: {
      label: "Our Journey",
      title: "A Legacy Of",
      accent: "Operational Excellence",
      description:
        "From the establishment of Mawarid Group in 1968 to decades of operational experience through ECO and IOC, our journey reflects a lasting commitment to reliable service, sustainable growth and customer-focused solutions.",
      startYear: "1968",
      today: "IOC TODAY",
    },

    foundation: {
      label: "Where The Journey Began",
      title: "A Strong Saudi Heritage",
      description:
        "Our journey is rooted in an established Saudi family group with decades of diverse business and operational experience.",
      companyType: "Holding Company",
      company: "Mawarid Holding",
      year: "1968",
      text:
        "Founded in 1968, Mawarid Holding established the foundation for a diverse group of companies operating across multiple sectors in Saudi Arabia.",
    },

    connection: {
      label: "A Shared Heritage",
      title: "Two Companies. One Established Operational Legacy.",
      description:
        "ECO and IOC are sister companies under Mawarid Holding, sharing a common heritage, operational experience and commitment to delivering dependable services across Saudi Arabia.",
      holdingLabel: "Holding Company",
      sisterCompany: "Sister Company",
    },

    eco: {
      name: "ECO",
      fullName: "Eastern Catering & Operations Company",
      description:
        "ECO has long been recognized by clients for its operational services and extensive experience across facility support, environmental services and related operational activities.",
      note:
        "For many longstanding clients, ECO represents a familiar name associated with dependable operational service delivery.",
    },

    ioc: {
      name: "IOC",
      fullName: "International Operations Company",
      established: "Established 1982",
      description:
        "Established in 1982, IOC has developed more than four decades of market presence across Saudi Arabia, delivering integrated facility management and operational solutions to a diverse client base.",
      note:
        "IOC builds on the same group heritage, experience and commitment to quality while presenting a modern, integrated facility management identity.",
    },

    legacy: {
      label: "A Familiar Legacy",
      title: "You May Already Know Us Through ECO.",
      description:
        "Many of our clients are familiar with ECO and its history of operational service delivery. IOC shares the same Mawarid heritage and brings forward decades of group experience, capability and commitment to service excellence.",
      highlight:
        "The name may be different, but the experience, operational understanding and commitment to dependable service are built on the same longstanding group legacy.",
    },

    today: {
      label: "IOC Today",
      title: "Experience Built For",
      accent: "The Future",
      description:
        "Today, IOC combines decades of operational experience with modern technology, skilled teams and sustainable practices to deliver integrated facility management solutions across the Kingdom.",
      sustainabilityLabel: "Our Commitment",
      sustainability: "Embracing sustainable living",

      stats: {
        years: {
          value: "40+",
          label: "Years Of Market Experience",
        },
        clients: {
          value: "600+",
          label: "Clients Served",
        },
        coverage: {
          value: "KSA",
          label: "Nationwide Capability",
        },
      },
    },

    cta: {
      label: "Moving Forward",
      title:
        "Building On Decades Of Experience To Deliver Better Operations.",
      description:
        "Discover how IOC combines operational expertise, integrated services and sustainable practices to support your business.",
      button: "Explore Our Services",
    },
  },

  /* ------------------------------------------------------
     08C. MAWARID / ECO / IOC CONNECTION
  ------------------------------------------------------ */

  connection: {
    label: "A Shared Heritage",
    title:
      "Two Companies. One Established Operational Legacy.",
    description:
      "ECO and IOC are sister companies under Mawarid Holding, sharing a common heritage, operational experience and commitment to delivering dependable services across Saudi Arabia.",
    holdingLabel: "Holding Company",
    sisterCompany: "Sister Company",
  },


  /* ------------------------------------------------------
     08D. ECO
  ------------------------------------------------------ */

  eco: {
    name: "ECO",
    fullName:
      "Eastern Catering & Operations Company",
    description:
      "ECO has long been recognized by clients for its operational services and extensive experience across facility support, environmental services and related operational activities.",
    note:
      "For many longstanding clients, ECO represents a familiar name associated with dependable operational service delivery.",
  },

  /* ------------------------------------------------------
     08E. IOC
  ------------------------------------------------------ */

  ioc: {
    name: "IOC",
    fullName:
      "International Operations Company",
    established:
      "Established 1982",
    description:
      "Established in 1982, IOC has developed more than four decades of market presence across Saudi Arabia, delivering integrated facility management and operational solutions to a diverse client base.",
    note:
      "IOC builds on the same group heritage, experience and commitment to quality while presenting a modern, integrated facility management identity.",
  },


  /* ------------------------------------------------------
     08F. FAMILIAR LEGACY
  ------------------------------------------------------ */

  legacy: {
    label: "A Familiar Legacy",
    title:
      "You May Already Know Us Through ECO.",
    description:
      "Many of our clients are familiar with ECO and its history of operational service delivery. IOC shares the same Mawarid heritage and brings forward decades of group experience, capability and commitment to service excellence.",
    highlight:
      "The name may be different, but the experience, operational understanding and commitment to dependable service are built on the same longstanding group legacy.",
  },


  /* ------------------------------------------------------
     08G. IOC TODAY
  ------------------------------------------------------ */

  today: {
    label: "IOC Today",
    title: "Experience Built For",
    accent: "The Future",
    description:
      "Today, IOC combines decades of operational experience with modern technology, skilled teams and sustainable practices to deliver integrated facility management solutions across the kingdom.",
    sustainabilityLabel:
      "Our Commitment",
    sustainability:
      "Embracing sustainable living",

    stats: {
      years: {
        value: "40+",
        label: "Years Of Market Experience",
      },
      clients: {
        value: "600+",
        label: "Clients Served",
      },
      coverage: {
        value: "KSA",
        label: "Nationwide Capability",
      },
    },
  },


  /* ------------------------------------------------------
     08H. CALL TO ACTION
  ------------------------------------------------------ */

  cta: {
    label: "Moving Forward",
    title:
      "Building On Decades Of Experience To Deliver Better Operations.",
    description:
      "Discover how IOC combines operational expertise, integrated services and sustainable practices to support your business.",
    button:
      "Explore Our Services",
  },



  /* ========================================================
     09. WHY CHOOSE IOC
  ======================================================== */

  whyChoose: {
    label: "Why Choose IOC",
    title: "A Trusted Partner For",
    titleAccent:
      "Integrated Facility Management",
    intro:
      "IOC combines operational expertise, skilled professionals and reliable service systems to deliver solutions tailored to each client’s requirements.",
    years:
      "Years Of Proven Operational Excellence",

    strengths: [
      {
        title: "Operational Excellence",
        description:
          "Efficient, reliable and performance-driven services designed to support continuous business operations.",
        points: [
          "Reliable Service Delivery",
          "Continuous Improvement",
          "Performance-Focused Operations",
        ],
      },

      {
        title: "Quality & Compliance",
        description:
          "Our operations follow strict quality, safety and regulatory standards across every service.",
        points: [
          "Safety-First Approach",
          "Quality Control Systems",
          "Regulatory Compliance",
        ],
      },

      {
        title: "Experienced Team",
        description:
          "Skilled professionals and experienced operational teams committed to delivering dependable results.",
        points: [
          "Qualified Professionals",
          "Dedicated Support Teams",
          "Industry Experience",
        ],
      },

      {
        title: "Nationwide Capability",
        description:
          "Strategic operational presence supporting clients across major commercial and industrial cities.",
        points: [
          "Riyadh And Jeddah",
          "Dammam And Jubail",
          "Flexible Service Deployment",
        ],
      },
    ],

    bottom:
      "Delivering safe, reliable and sustainable operational support throughout the kingdom.",

    industriesLink:
      "Industries We Serve",
  },


  /* ========================================================
     10. INDUSTRIES
  ======================================================== */

  industries: {
    heroLabel:
      "Industries We Serve",
    heroTitle:
      "Tailored Solutions For",
    heroAccent:
      "Diverse Industries",
    heroDescription:
      "IOC delivers integrated facility management and operational support designed around the requirements of each industry.",
    expertiseLabel:
      "Our Industry Expertise",
    expertiseTitle:
      "Supporting Complex Operational Environments Across The Kingdom",
    expertiseDescription:
      "From commercial and industrial facilities to healthcare, education and hospitality environments, IOC provides reliable, safe and efficient service delivery.",

    items: [
      {
        title: "Commercial",
        description:
          "Integrated facility management solutions for offices, corporate buildings and business centres.",
      },
      {
        title: "Industrial",
        description:
          "Reliable operational support for factories, warehouses and industrial facilities.",
      },
      {
        title: "Healthcare",
        description:
          "Safe, hygienic and compliant facility services for hospitals, clinics and medical centres.",
      },
      {
        title: "Hospitality",
        description:
          "Professional facility support for hotels, accommodation facilities and hospitality properties.",
      },
      {
        title: "Education",
        description:
          "Clean, safe and efficient environments for schools, colleges and universities.",
      },
      {
        title: "Retail",
        description:
          "Responsive facility management for shopping malls, showrooms and retail outlets.",
      },
    ],

    clientsLabel:
      "Our Clients",
    clientsTitle:
      "Trusted Partnerships Across The Industries We Serve",
    clientsDescription:
      "We are proud to support leading organizations through dependable facility management, technical services and operational expertise.",
    clientLogoAlt:
      "{{client}} Logo",
    partnerLabel:
      "Partner With IOC",
    partnerTitle:
      "Reliable Operational Support For Your Industry",
    partnerButton:
      "Discuss Your Requirements",
  },


  /* ========================================================
     11. CONTACT
  ======================================================== */

  contact: {
    cards: [
      {
        title: "Head Office",
        lines: [
          "Al Murabba, Riyadh 12626",
          "Western Region : Jeddhah",
          "Eastern Region : Dammam",
        ],
      },
      {
        title: "Customer Service",
        lines: [
          "+966 9200 51300",
        ],
      },
      {
        title: "Email",
        lines: [
          "info@iocl.sa",
        ],
      },
      {
        title: "Working Hours",
        lines: [
          "Sunday – Thursday",
          "8:00 AM – 5:00 PM",
        ],
      },
    ],

    heroLabel:
      "Contact International Operations Company",
    heroTitle:
      "Let’s Build Better",
    heroAccent:
      "Operations Together.",
    heroDescription:
      "Speak with our team about integrated facility management, environmental services and operational solutions across Saudi Arabia.",

    sendEnquiry:
      "Send An Enquiry",

    callTeam:
      "Call Our Team",

    getInTouch:
      "Get In Touch",

    reachTitle:
      "Choose The Easiest Way To Reach Us.",

    reachDescription:
      "Our team is available to support enquiries, quotations, service requests and business partnerships.",

    supportLabel:
      "Reliable Support",

    supportTitle:
      "Solutions Designed Around Your Operations.",

    supportDescription:
      "Share your requirements with us and our team will recommend the right service solution for your business.",

    coverageFeature:
      "Nationwide Operational Coverage",

    responsiveFeature:
      "Responsive Customer Support",

    formLabel:
      "Send An Enquiry",

    formTitle:
      "Tell Us How We Can Assist You.",

    formDescription:
      "Complete the form and our team will contact you as soon as possible.",

    fullName:
      "Full Name",

    fullNamePlaceholder:
      "Enter Your Full Name",

    companyName:
      "Company Name",

    companyPlaceholder:
      "Enter Company Name",

    email:
      "Email Address",

    emailPlaceholder:
      "name@company.com",

    phone:
      "Phone Number",

    phonePlaceholder:
      "+966",

    service:
      "Interested Service",

    selectService:
      "Select A Service",

    other:
      "Other",

    message:
      "Message",

    messagePlaceholder:
      "Tell Us About Your Requirements",

    submit:
      "Send Enquiry",

    success:
      "Thank you. Your enquiry has been recorded. Our team will contact you shortly.",
  },


  /* ========================================================
     12. SERVICE DETAILS
  ======================================================== */

  serviceDetails: {

    notFound:
      "Service Not Found",

    notFoundDescription:
      "The Service You’re Looking For Is Not Available.",

    returnHome:
      "Return To Homepage",

    allServices:
      "All Services",

    discuss:
      "Discuss Your Requirements",

    benefitsLabel:
      "Service Benefits",

    expect:
      "What You Can Expect",

    overview:
      "Service Overview",

    sectors:
      "Supporting Your Sector",

    capabilities:
      "Our Capabilities",

    provide:
      "What We Provide",

    processLabel:
      "How We Work",

    processTitle:
      "A Clear Path From Assessment To Improvement",

    processDescription:
      "Every programme is shaped around the facility, its risks and the standards that matter to your operation.",


    /* ------------------------------------------------------
       SOFT FACILITY MANAGEMENT — INTEGRATED MEP
    ------------------------------------------------------ */

    softMep: {

      label:
        "Integrated Technical Support",

      title:
        "Services",

      description:
        "Our soft facilities management solutions are supported by integrated MEP services covering mechanical, electrical, plumbing and HVAC systems. Our technical teams support preventive maintenance, inspections and responsive repairs to help maintain reliable, safe and efficient building operations.",

      imageAlt:
        "MEP Services",

      imageKicker:
        "MEP",

      imageTitle:
        "Technical Building Services",

      mechanical: {
        title: "Mechanical",
        description:
          "Reliable maintenance and support for essential mechanical building systems.",
      },

      electrical: {
        title: "Electrical",
        description:
          "Inspection, maintenance and responsive support for electrical systems.",
      },

      plumbing: {
        title: "Plumbing",
        description:
          "Planned and responsive plumbing maintenance to keep facilities operating smoothly.",
      },

      hvac: {
        title: "HVAC",
        description:
          "HVAC servicing and performance support for comfortable and efficient facilities.",
      },

      support: {
        preventive: "Preventive Maintenance",
        inspections: "Technical Inspections",
        repairs: "Corrective Repairs",
        building: "Building Systems Support",
      },
    },


    /* ------------------------------------------------------
       WASTE MANAGEMENT EQUIPMENT
    ------------------------------------------------------ */

    wasteEquipment: {

      label:
        "Operational Capability",

      title:
        "Waste Management",

      titleAccent:
        "Fleet & Equipment",

      description:
        "Our operational capability includes a versatile range of containers, collection vehicles and compaction systems designed to support commercial, industrial and high-volume waste management requirements.",

      containers: {
        title:
          "Waste Container Solutions",

        description:
          "A comprehensive container range supporting everything from routine commercial collection to high-volume industrial waste handling.",

        alt:
          "IOC Waste Container Range Including Plastic Bins, Commercial Containers, Lugger Containers And Hook Lift Containers",
      },

      fleet: {
        title:
          "Collection & Compaction Fleet",

        description:
          "Specialized collection vehicles and compaction equipment support efficient transportation, on-site volume reduction and continuous waste handling operations.",

        alt:
          "IOC Waste Collection Vehicles, Mobile Compaction Trucks And Stationary Compactors",
      },

      sewage: {
        title: "Sewage Disposal",

        description:
          "IOC/ECO supports sewage and wastewater management through specialized tankers, vacuum tankers and suction equipment. Our fleet supports reliable collection, transportation and responsible disposal for commercial, industrial and other high-volume requirements.",

        alt:
          "IOC Sewage Disposal Fleet Including 18 Cubic Meter And 32 Cubic Meter Sewage Suction Vehicles",
      },
    },
  },


  /* ========================================================
     13. FOOTER
  ======================================================== */

  footer: {

    logoAlt:
      "International Operations Company",

    description:
      "Delivering integrated facility management, environmental and operational solutions that create cleaner, safer and more sustainable environments.",

    tagline:
      "Creating Sustainable Living",

    company:
      "Company",

    companyLinksLabel:
      "Footer Company Links",

    home:
      "Home",

    about:
      "About Us",

    industries:
      "Industries",

    clients:
      "Our Clients",

    contactUs:
      "Contact Us",

    services:
      "Our Services",

    serviceLinksLabel:
      "Footer Service Links",

    contact:
      "Contact",

    riyadh:
      "Riyadh",

    country:
      "Kingdom Of Saudi Arabia",

    copyright:
      "© {{year}} International Operations Company. All Rights Reserved.",

    privacy:
      "Privacy Policy",

    terms:
      "Terms & Conditions",
  },


  /* ========================================================
   14. BLOGS & INSIGHTS
  ======================================================== */

  insights: {
    eyebrow: "KNOWLEDGE. PERSPECTIVES. INNOVATION.",
    title: "Blogs &",
    titleHighlight: "Insights",
    subtitle: "Ideas, insights and perspectives on facility management, operations, sustainability and the future of our industry.",
    exploreButton: "Explore Articles",

    featuredLabel: "EDITOR'S PICK",
    featuredTitle: "Featured Article",
    featuredBadge: "Featured",

    latestLabel: "STAY INFORMED",
    latestTitle: "Latest Articles",
    latestDescription: "Explore our perspectives on the topics shaping our industry.",

    categories: {
      all: "All",
      facilityManagement: "Facility Management",
      operations: "Operations",
      sustainability: "Sustainability",
      technology: "Technology",
      workplace: "Workplace"
    },

        articles: {
      1: {
        title: "The Future of Integrated Facility Management",
        description: "Discover how integrated facility management brings multiple services together to improve operational efficiency, service quality and business performance.",
        date: "November 2026",
        readTime: "5 min read"
      },
      2: {
        title: "Building a More Sustainable Future",
        description: "Explore the importance of sustainable practices in facility operations, resource management and responsible business growth.",
        date: "November 2026",
        readTime: "4 min read"
      },
      3: {
        title: "Why Operational Excellence Matters",
        description: "Understand how structured processes, skilled teams and consistent service delivery contribute to reliable operational performance.",
        date: "October 2026",
        readTime: "6 min read"
      },
      4: {
        title: "Technology Transforming Facility Management",
        description: "From digital monitoring to smarter maintenance planning, technology is changing how facilities are managed and maintained.",
        date: "October 2026",
        readTime: "5 min read"
      },
      5: {
        title: "Creating Better Workplace Environments",
        description: "A well-managed workplace helps improve employee comfort, safety, productivity and the overall building occupant experience.",
        date: "September 2026",
        readTime: "4 min read"
      },
      6: {
        title: "The Importance of Preventive Maintenance",
        description: "Discover how scheduled inspections and preventive maintenance help reduce unexpected downtime and extend the operational life of assets.",
        date: "September 2026",
        readTime: "5 min read"
      }
    },

    comingSoon: "Article coming soon",
    noArticles: "No articles found",
    noArticlesDescription: "There are currently no articles in this category.",

    ctaLabel: "LET'S CONNECT",
    ctaTitle: "Looking for a reliable operations partner?",
    ctaDescription: "Get in touch with our team to learn more about our services and capabilities.",
    ctaButton: "Contact Us"
  },
};






/* ==========================================================
   ARABIC TRANSLATIONS
========================================================== */

const ar = {
  /* ========================================================
     01. COMMON
  ======================================================== */

  common: {

    companyName:
      "الشركة الدولية للتشغيل",

    learnMore:
      "اعرف المزيد",

    arrow:
      "←",
  },


  /* ========================================================
     02. NAVBAR
  ======================================================== */

  navbar: {

    home:
      "الرئيسية",

    about:
      "من نحن",

    journey:
      "مسيرتنا",

    team:
      "فريقنا",

    services:
      "خدماتنا",

    coverage:
      "نطاق التغطية",

    clients:
      "عملاؤنا",

    aboutIOC: "نبذة عن شركة IOC",

    gallery:
      "المعرض",

    insights:
      "المدونات والرؤى",

    contact:
      "اتصل بنا",

    quote:
      "اطلب عرض سعر",

    openMenu:
      "فتح قائمة التنقل",

    closeMenu:
      "إغلاق قائمة التنقل",

    selectLanguage:
      "اختر اللغة",

    overview: "نظرة عامة",
  },


  /* ========================================================
     03. OUR TEAM
  ======================================================== */

  team: {
    hero: {
      label: "فريقنا",
      title: "القيادة وراء",
      accent: "التميز التشغيلي",
      description:
        "يجمع فريقنا القيادي خبرات تجارية وتشغيلية ومالية، إلى جانب خبرات إدارة الموارد البشرية، لدعم نمو الشركة المستمر وتميز خدماتها.",
    },

    leadership: {
      label: "الفريق القيادي",
      title: "قيادات تدفع الشركة نحو المستقبل",
      description:
        "يجمع هيكلنا القيادي بين التوجيه الاستراتيجي والإدارة المتخصصة في الوظائف الرئيسية الداعمة لعملياتنا.",
    },

    photoPlaceholder: "الصورة قريباً",

    linkedinButton: "الملف الشخصي على LinkedIn",

    managingDirector: {
      name: "شاربل كيروز",
      position: "المدير العام",
      description:
        "شريك تشغيلي ومدير تنفيذي متميز، يمتلك خبرة واسعة في قيادة النمو التحويلي وتحقيق التميز التشغيلي وتعزيز القيمة في الأسواق متعددة الدول. وبصفته المدير العام لشركة العمليات الدولية (IOC)، يتولى القيادة الاستراتيجية وتوجيه عمليات الشركة ومبادرات النمو والتطوير طويل الأمد. ويتخصص في إعادة هيكلة الشركات ذات الأداء المتراجع، ودمج عمليات الاستحواذ، وتوسيع نطاق العمليات، وتحسين المحافظ الاستثمارية، مع التركيز على تحقيق ربحية مستدامة وتعزيز قيمة المؤسسة على المدى الطويل.",
    },

    members: {
      finance: {
        name: "راجش كولكارني",
        position: "المدير المالي",
        description:
          "محاسب قانوني يتمتع بخبرة تزيد عن 25 عاماً في الإدارة المالية والتدقيق والمعايير الدولية لإعداد التقارير المالية (IFRS) وأنظمة تخطيط موارد المؤسسات (ERP). وبصفته المدير المالي لشركة IOC، يقود الاستراتيجية المالية والتخطيط وإدارة المخاطر، مع ضمان الامتثال للمتطلبات التنظيمية وتحقيق النمو المستدام.",
      },

      sales: {
        name: "سيف المجالي",
        position: "مدير المبيعات",
        description:
          "قائد تجاري متميز يمتلك خبرة في استراتيجيات المبيعات وتطوير الأعمال والإدارة التشغيلية. يركز على تعزيز نمو الإيرادات وتحسين أداء الأعمال وضمان التميز في تقديم الخدمات وبناء علاقات طويلة الأمد مع العملاء في شركة IOC.",
      },

      operations: {
        name: "رامي يوسف",
        position: "مدير العمليات",
        description:
          "مدير عمليات متميز يمتلك خبرة تزيد عن 14 عاماً في إدارة النفايات وإدارة المرافق وقطاع النفط والغاز والنقل. لديه خبرة في الإشراف على العمليات واسعة النطاق وإدارة الأساطيل، مع التركيز على رفع كفاءة التكاليف وتحسين جودة الخدمات وتحقيق التميز التشغيلي.",
      },

      hrAdmin: {
        name: "أروى بن أشبان",
        position: "مديرة الموارد البشرية",
        description:
          "متخصصة في الموارد البشرية، تتمتع بخبرة في عمليات الموارد البشرية وتحسين الإجراءات وإدارة الموظفين. تركز على تطوير إجراءات الموارد البشرية وتعزيز كفاءة القوى العاملة وتحسين تجربة الموظفين، مع دعم النمو التنظيمي لشركة IOC.",
      },
    },


    /* ------------------------------------------------------
       ORGANIZATION STRUCTURE
    ------------------------------------------------------ */

    structure: {

      label:
        "الهيكل التنظيمي",

      title:
        "قيادة واضحة، وعمليات متكاملة.",

      description:
        "يدعم الهيكل الإداري للشركة اتخاذ القرارات بصورة منسقة بين الوظائف التجارية والتشغيلية والمالية ووظائف الموارد البشرية.",
    },
  },


  /* ========================================================
     04. HOME HERO
  ======================================================== */

  hero: {

    label:
      "تأسست عام 1982 · المملكة العربية السعودية",

    titleFirst:
      "نحتضن",

    titleSecond:
      "الحياة المستدامة.",

    description:
      "نقدم خدمات متكاملة في إدارة النفايات والنظافة ومكافحة الآفات والأعمال الميكانيكية والكهربائية والصحية، لبناء مجتمعات أكثر نظافة وأماناً واستدامة في المملكة.",

    explore:
      "استكشف خدماتنا",

    requestQuote:
      "اطلب عرض سعر",

    badges: [
      "تغطية على مستوى المملكة",
      "خدمات متكاملة",
      "عمليات على مدار الساعة",
    ],

    stats: [

      {
        value:
          "+40",

        label:
          "عاماً من التميز",
      },

      {
        value:
          "+600",

        label:
          "عميل في المملكة",
      },

      {
        value:
          "+500",

        label:
          "موظف",
      },

      {
        value:
          "24/7",

        label:
          "دعم العملاء",
      },
    ],

    scroll:
      "اكتشف المزيد",

    scrollLabel:
      "الانتقال إلى قسم من نحن",
  },


  /* ========================================================
     05. ABOUT
  ======================================================== */

  about: {

    imageAlt:
      "موظف في الشركة الدولية للتشغيل يمثل عقوداً من التميز التشغيلي",

    label:
      "عن IOC/ECO",

    title:
      "نقدم التميز",

    titleAccent:
      "منذ عام 1982",

    paragraphOne:
      "تقدم الشركة الدولية للتشغيل خدمات متكاملة لإدارة المرافق والخدمات البيئية في مختلف أنحاء المملكة العربية السعودية.",

    paragraphTwo:
      "بخبرة تتجاوز أربعة عقود، ندعم الشركات والقطاعات والمجتمعات من خلال حلول موثوقة ومستدامة ومدارة باحترافية.",

    highlights: [

      {
        value:
          "+600",

        label:
          "عميل نخدمه",
      },

      {
        value:
          "+500",

        label:
          "موظف",
      },

      {
        value:
          "+40",

        label:
          "عاماً من الخبرة",
      },

      {
        value:
          "1982",

        label:
          "عام التأسيس",
      },
    ],

    button:
      "اعرف المزيد عنا",
  },


  /* ========================================================
     06. SERVICES SECTION
  ======================================================== */

  servicesSection: {

    label:
      "خدماتنا",

    title:
      "أربع قطاعات. معيار واحد للتوصيل",

    description:
      "من العناية اليومية بمكان العمل إلى أنظمة المباني الحيوية، تقدم IOC/ECO خدمات مصممة وفق احتياجات منشأتك وعملياتك.",

    viewLabel:
      "عرض خدمة {{service}}",

    learnMore:
      "اعرف المزيد",
  },


  /* ========================================================
     07. COVERAGE
  ======================================================== */

  coverage: {

    label:
      "نطاق التغطية",

    title:
      "تغطية تشغيلية في جميع أنحاء",

    titleAccent:
      "المملكة العربية السعودية",

    description:
      "تقدم IOC خدمات متكاملة لإدارة المرافق والدعم التشغيلي في المدن والمناطق الصناعية الرئيسية في المملكة.",


    /* ------------------------------------------------------
       CURRENT COVERAGE
    ------------------------------------------------------ */

    currentCoverageLabel:
      "مناطق التغطية الحالية",

    currentCoverageCount:
      "{{count}} مواقع",


    /* ------------------------------------------------------
       OPERATIONAL LOCATIONS
    ------------------------------------------------------ */

    locationsLabel:
      "المواقع التشغيلية",

    locationsCount:
      "{{count}} مواقع",

    locations: {

      Riyadh: {

        name:
          "الرياض",

        region:
          "المنطقة الوسطى",
      },

      Jeddah: {

        name:
          "جدة",

        region:
          "المنطقة الغربية",
      },

      Dammam: {

        name:
          "الدمام",

        region:
          "المنطقة الشرقية",
      },

      Jubail: {

        name:
          "الجبيل",

        region:
          "المنطقة الصناعية الشرقية",
      },
    },


    /* ------------------------------------------------------
       FUTURE COVERAGE
    ------------------------------------------------------ */

    futureCoverageLabel:
      "مناطق التغطية المستقبلية",

    futureCoverageCount:
      "{{count}} مواقع",

    futureLocations: {

      Makkah: {

        name:
          "مكة المكرمة",

        region:
          "المنطقة الغربية",
      },

      Madinah: {

        name:
          "المدينة المنورة",

        region:
          "المنطقة الغربية",
      },

      Yanbu: {

        name:
          "ينبع",

        region:
          "المنطقة الغربية",
      },
    },


    /* ------------------------------------------------------
       MAP
    ------------------------------------------------------ */

    network:
      "شبكة IOC التشغيلية",

    networkTitle:
      "تغطية خدمية على مستوى المملكة",

    active:
      "نشط",

    popup:
      "تغطية خدمات IOC التشغيلية",


    /* ------------------------------------------------------
       MAP STATISTICS
    ------------------------------------------------------ */

    stats: [

      {
        value:
          "4",

        label:
          "مراكز تشغيلية",
      },

      {
        value:
          "24/7",

        label:
          "خدمات الدعم",
      },

      {
        value:
          "KSA",

        label:
          "قدرات على مستوى المملكة",
      },
    ],
  },


  /* ========================================================
     08. OUR JOURNEY
  ======================================================== */

  journey: {

    /* ------------------------------------------------------
       08A. HERO
    ------------------------------------------------------ */

    hero: {

      label:
        "مسيرتنا",

      title:
        "إرث من",

      accent:
        "التميز التشغيلي",

      description:
        "من تأسيس مجموعة موارد عام 1968 إلى عقود من الخبرة التشغيلية من خلال ECO وIOC، تعكس مسيرتنا التزاماً راسخاً بالخدمة الموثوقة والنمو المستدام وتقديم الحلول التي تركز على احتياجات العملاء.",

      startYear:
        "1968",

      today:
        "اليوم",
    },


    /* ------------------------------------------------------
       08B. FOUNDATION
    ------------------------------------------------------ */

    foundation: {

      label:
        "من حيث بدأت المسيرة",

      title:
        "إرث سعودي راسخ",

      description:
        "تستند مسيرتنا إلى مجموعة سعودية عائلية عريقة تمتلك عقوداً من الخبرة المتنوعة في الأعمال والعمليات.",

      companyType:
        "الشركة القابضة",

      company:
        "مجموعة موارد",

      year:
        "1968",

      text:
        "تأسست مجموعة موارد عام 1968، وشكلت الأساس لمجموعة متنوعة من الشركات التي تعمل في قطاعات متعددة داخل المملكة العربية السعودية.",
    },


    /* ------------------------------------------------------
       08C. MAWARID / ECO / IOC CONNECTION
    ------------------------------------------------------ */

    connection: {

      label:
        "إرث مشترك",

      title:
        "شركتان بإرث تشغيلي واحد راسخ.",

      description:
        "تعد ECO وIOC شركتين شقيقتين تحت مظلة مجموعة موارد، وتشتركان في إرث واحد وخبرة تشغيلية طويلة والتزام بتقديم خدمات موثوقة في مختلف أنحاء المملكة.",

      holdingLabel:
        "الشركة القابضة",

      sisterCompany:
        "شركة شقيقة",
    },


    /* ------------------------------------------------------
       08D. ECO
    ------------------------------------------------------ */

    eco: {

      name:
        "ECO",

      fullName:
        "الشركة الشرقية للتموين والتشغيل",

      description:
        "تُعرف ECO لدى العديد من العملاء بخبرتها الطويلة في الخدمات التشغيلية ودعم المرافق والخدمات البيئية والأنشطة المرتبطة بها.",

      note:
        "بالنسبة للعديد من عملائنا منذ سنوات طويلة، تمثل ECO اسماً مألوفاً يرتبط بتقديم خدمات تشغيلية موثوقة.",
    },


    /* ------------------------------------------------------
       08E. IOC
    ------------------------------------------------------ */

    ioc: {

      name:
        "IOC",

      fullName:
        "الشركة الدولية للتشغيل",

      established:
        "تأسست عام 1982",

      description:
        "تأسست IOC عام 1982، وتمتلك أكثر من أربعة عقود من الحضور في السوق السعودي، حيث تقدم حلولاً متكاملة لإدارة المرافق والخدمات التشغيلية لقاعدة متنوعة من العملاء.",

      note:
        "تستند IOC إلى الإرث والخبرة نفسها ضمن المجموعة، مع هوية حديثة تركز على الإدارة المتكاملة للمرافق وجودة الخدمة.",
    },


    /* ------------------------------------------------------
       08F. FAMILIAR LEGACY
    ------------------------------------------------------ */

    legacy: {

      label:
        "إرث مألوف",

      title:
        "قد تكون تعرفنا بالفعل من خلال ECO.",

      description:
        "يعرف العديد من عملائنا ECO وتاريخها الطويل في تقديم الخدمات التشغيلية. وتشترك IOC معها في إرث مجموعة موارد، مستندة إلى عقود من الخبرة والقدرات والالتزام بالتميز في تقديم الخدمات.",

      highlight:
        "قد يكون الاسم مختلفاً، لكن الخبرة والفهم التشغيلي والالتزام بالخدمة الموثوقة تستند جميعها إلى الإرث نفسه الممتد عبر عقود.",
    },


    /* ------------------------------------------------------
       08G. IOC TODAY
    ------------------------------------------------------ */

    today: {

      label:
        "IOC اليوم",

      title:
        "خبرة راسخة من أجل",

      accent:
        "المستقبل",

      description:
        "تجمع IOC اليوم بين عقود من الخبرة التشغيلية والتقنيات الحديثة والكوادر المؤهلة والممارسات المستدامة لتقديم حلول متكاملة لإدارة المرافق في مختلف أنحاء المملكة.",

      sustainabilityLabel:
        "التزامنا",

      sustainability:
        "نحتضن الحياة المستدامة",


      stats: {

        years: {

          value:
            "+40",

          label:
            "عاماً من الخبرة في السوق",
        },

        clients: {

          value:
            "+600",

          label:
            "عميل تمت خدمتهم",
        },

        coverage: {

          value:
            "KSA",

          label:
            "قدرات على مستوى المملكة",
        },
      },
    },


    /* ------------------------------------------------------
       08H. CALL TO ACTION
    ------------------------------------------------------ */

    cta: {

      label:
        "نحو المستقبل",

      title:
        "نبني على عقود من الخبرة لتقديم عمليات أفضل.",

      description:
        "اكتشف كيف تجمع IOC بين الخبرة التشغيلية والخدمات المتكاملة والممارسات المستدامة لدعم أعمالك.",

      button:
        "استكشف خدماتنا",
    },
  },


  /* ========================================================
     09. WHY CHOOSE IOC
  ======================================================== */

  whyChoose: {

    label:
      "لماذا تختار IOC",

    title:
      "شريك موثوق في",

    titleAccent:
      "الإدارة المتكاملة للمرافق",

    intro:
      "تجمع IOC بين الخبرة التشغيلية والكفاءات المتخصصة وأنظمة الخدمة الموثوقة لتقديم حلول تناسب متطلبات كل عميل.",

    years:
      "عاماً من التميز التشغيلي المثبت",


    strengths: [

      {

        title:
          "التميز التشغيلي",

        description:
          "خدمات فعالة وموثوقة تركز على الأداء وتدعم استمرارية أعمالك.",

        points: [
          "تقديم خدمات موثوقة",
          "تحسين مستمر",
          "عمليات تركز على الأداء",
        ],
      },

      {

        title:
          "الجودة والامتثال",

        description:
          "تلتزم عملياتنا بمعايير صارمة للجودة والسلامة والأنظمة في جميع الخدمات.",

        points: [
          "السلامة أولاً",
          "أنظمة ضبط الجودة",
          "الامتثال للأنظمة",
        ],
      },

      {

        title:
          "فريق ذو خبرة",

        description:
          "متخصصون وفرق تشغيلية ذات خبرة ملتزمون بتقديم نتائج موثوقة.",

        points: [
          "متخصصون مؤهلون",
          "فرق دعم مخصصة",
          "خبرة قطاعية",
        ],
      },

      {

        title:
          "قدرات تغطي المملكة",

        description:
          "حضور تشغيلي استراتيجي يدعم العملاء في المدن التجارية والصناعية الرئيسية.",

        points: [
          "الرياض وجدة",
          "الدمام والجبيل",
          "مرونة في نشر الخدمات",
        ],
      },
    ],

    bottom:
      "نقدم دعماً تشغيلياً آمناً وموثوقاً ومستداماً في جميع أنحاء المملكة.",

    industriesLink:
      "القطاعات التي نخدمها",
  },


  /* ========================================================
     10. INDUSTRIES
  ======================================================== */

  industries: {

    heroLabel:
      "القطاعات التي نخدمها",

    heroTitle:
      "حلول مصممة لتناسب",

    heroAccent:
      "مختلف القطاعات",

    heroDescription:
      "تقدم IOC إدارة متكاملة للمرافق ودعماً تشغيلياً مصمماً حسب متطلبات كل قطاع.",

    expertiseLabel:
      "خبراتنا القطاعية",

    expertiseTitle:
      "ندعم البيئات التشغيلية المعقدة في جميع أنحاء المملكة",

    expertiseDescription:
      "من المنشآت التجارية والصناعية إلى مرافق الرعاية الصحية والتعليم والضيافة، تقدم IOC خدمات موثوقة وآمنة وفعالة.",


    items: [

      {

        title:
          "القطاع التجاري",

        description:
          "حلول متكاملة لإدارة المرافق للمكاتب ومباني الشركات ومراكز الأعمال.",
      },

      {

        title:
          "القطاع الصناعي",

        description:
          "دعم تشغيلي موثوق للمصانع والمستودعات والمنشآت الصناعية.",
      },

      {

        title:
          "الرعاية الصحية",

        description:
          "خدمات مرافق آمنة وصحية ومتوافقة للمستشفيات والعيادات والمراكز الطبية.",
      },

      {

        title:
          "الضيافة",

        description:
          "دعم احترافي للمرافق في الفنادق ومرافق الإقامة والمنشآت السياحية.",
      },

      {

        title:
          "التعليم",

        description:
          "بيئات نظيفة وآمنة وفعالة للمدارس والكليات والجامعات.",
      },

      {

        title:
          "التجزئة",

        description:
          "إدارة سريعة الاستجابة للمرافق في المجمعات التجارية والمعارض ومنافذ البيع.",
      },
    ],

    clientsLabel:
      "عملاؤنا",

    clientsTitle:
      "شراكات موثوقة في القطاعات التي نخدمها",

    clientsDescription:
      "نفخر بدعم المؤسسات الرائدة من خلال إدارة موثوقة للمرافق وخدمات فنية وخبرة تشغيلية.",

    clientLogoAlt:
      "شعار {{client}}",

    partnerLabel:
      "كن شريكاً لـ IOC",

    partnerTitle:
      "دعم تشغيلي موثوق لقطاعك",

    partnerButton:
      "ناقش متطلباتك معنا",
  },


  /* ========================================================
     11. CONTACT
  ======================================================== */

  contact: {

    cards: [

      {
        title:
          "المكتب الرئيسي",

        lines: [
          "المربع، الرياض 12626",
          "المنطقة الغربية: جدة",
          "المنطقة الشرقية: الدمام"
        ],
      },

      {
        title:
          "خدمة العملاء",

        lines: [
          "\u200E+966 9200 51300\u200E",
        ],
      },

      {
        title:
          "البريد الإلكتروني",

        lines: [
          "info@iocl.sa",
        ],
      },

      {
        title:
          "ساعات العمل",

        lines: [
          "الأحد – الخميس",
          "8:00 صباحاً – 5:00 مساءً",
        ],
      },
    ],

    heroLabel:
      "تواصل مع الشركة الدولية للتشغيل",

    heroTitle:
      "لنبنِ معاً",

    heroAccent:
      "عمليات أفضل.",

    heroDescription:
      "تحدث مع فريقنا حول الإدارة المتكاملة للمرافق والخدمات البيئية والحلول التشغيلية في المملكة العربية السعودية.",

    sendEnquiry:
      "أرسل استفسارك",

    callTeam:
      "اتصل بفريقنا",

    getInTouch:
      "تواصل معنا",

    reachTitle:
      "اختر الطريقة الأنسب للتواصل معنا.",

    reachDescription:
      "فريقنا متاح لدعم الاستفسارات وطلبات عروض الأسعار والخدمات والشراكات التجارية.",

    supportLabel:
      "دعم موثوق",

    supportTitle:
      "حلول مصممة وفق عملياتك.",

    supportDescription:
      "شاركنا متطلباتك وسيقترح فريقنا حل الخدمة المناسب لأعمالك.",

    coverageFeature:
      "تغطية تشغيلية على مستوى المملكة",

    responsiveFeature:
      "دعم سريع الاستجابة للعملاء",

    formLabel:
      "أرسل استفسارك",

    formTitle:
      "أخبرنا كيف يمكننا مساعدتك.",

    formDescription:
      "أكمل النموذج وسيتواصل معك فريقنا في أقرب وقت ممكن.",

    fullName:
      "الاسم الكامل",

    fullNamePlaceholder:
      "أدخل اسمك الكامل",

    companyName:
      "اسم الشركة",

    companyPlaceholder:
      "أدخل اسم الشركة",

    email:
      "البريد الإلكتروني",

    emailPlaceholder:
      "name@company.com",

    phone:
      "رقم الهاتف",

    phonePlaceholder:
      "+966",

    service:
      "الخدمة المطلوبة",

    selectService:
      "اختر خدمة",

    other:
      "أخرى",

    message:
      "الرسالة",

    messagePlaceholder:
      "أخبرنا عن متطلباتك",

    submit:
      "إرسال الاستفسار",

    success:
      "شكراً لك. تم تسجيل استفسارك وسيتواصل معك فريقنا قريباً.",
  },


  /* ========================================================
     12. SERVICE DETAILS
  ======================================================== */

  serviceDetails: {

    notFound:
      "الخدمة غير موجودة",

    notFoundDescription:
      "الخدمة التي تبحث عنها غير متاحة.",

    returnHome:
      "العودة إلى الرئيسية",

    allServices:
      "جميع الخدمات",

    discuss:
      "ناقش متطلباتك معنا",

    benefitsLabel:
      "مزايا الخدمة",

    expect:
      "ما الذي يمكنك توقعه",

    overview:
      "نظرة عامة على الخدمة",

    sectors:
      "ندعم قطاعك",

    capabilities:
      "قدراتنا",

    provide:
      "ما نقدمه",

    processLabel:
      "آلية عملنا",

    processTitle:
      "مسار واضح من التقييم إلى التحسين",

    processDescription:
      "يتم تصميم كل برنامج وفق المنشأة ومخاطرها والمعايير المهمة لعملياتك.",


    /* ------------------------------------------------------
       الإدارة العامة للمرافق — خدمات MEP المتكاملة
    ------------------------------------------------------ */

    softMep: {

      label:
        "الدعم الفني المتكامل",

      title:
        "خدمات",

      description:
        "تدعم حلولنا للإدارة العامة للمرافق خدمات MEP المتكاملة التي تشمل الأنظمة الميكانيكية والكهربائية والصحية وأنظمة التكييف والتهوية. وتعمل فرقنا الفنية على تنفيذ الصيانة الوقائية والفحوصات والإصلاحات سريعة الاستجابة للمساعدة في الحفاظ على تشغيل المباني بكفاءة وأمان وموثوقية.",

      imageAlt:
        "خدمات MEP",

      imageKicker:
        "MEP",

      imageTitle:
        "الخدمات الفنية للمباني",


      /* ----------------------------------------------------
         الأعمال الميكانيكية
      ---------------------------------------------------- */

      mechanical: {

        title:
          "الأعمال الميكانيكية",

        description:
          "صيانة ودعم موثوقان للأنظمة الميكانيكية الأساسية في المباني.",

      },


      /* ----------------------------------------------------
         الأعمال الكهربائية
      ---------------------------------------------------- */

      electrical: {

        title:
          "الأعمال الكهربائية",

        description:
          "فحص وصيانة ودعم سريع الاستجابة للأنظمة الكهربائية.",

      },


      /* ----------------------------------------------------
         أعمال السباكة
      ---------------------------------------------------- */

      plumbing: {

        title:
          "أعمال السباكة",

        description:
          "صيانة مخططة وسريعة الاستجابة لأنظمة السباكة للحفاظ على استمرارية تشغيل المرافق.",

      },


      /* ----------------------------------------------------
         التكييف والتهوية
      ---------------------------------------------------- */

      hvac: {

        title:
          "التكييف والتهوية",

        description:
          "خدمات صيانة ودعم لأداء أنظمة التكييف والتهوية لضمان مرافق مريحة وفعالة.",

      },


      /* ----------------------------------------------------
         مجالات الدعم
      ---------------------------------------------------- */

      support: {

        preventive:
          "الصيانة الوقائية",

        inspections:
          "الفحوصات الفنية",

        repairs:
          "الإصلاحات التصحيحية",

        building:
          "دعم أنظمة المباني",

      },

    },


    /* ------------------------------------------------------
       WASTE MANAGEMENT EQUIPMENT
    ------------------------------------------------------ */

    wasteEquipment: {

      label:
        "القدرات التشغيلية",

      title:
        "إدارة النفايات",

      titleAccent:
        "الأسطول والمعدات",

      description:
        "تشمل قدراتنا التشغيلية مجموعة متنوعة من الحاويات ومركبات الجمع وأنظمة الضغط المصممة لدعم متطلبات إدارة النفايات التجارية والصناعية وعمليات النفايات ذات الأحجام الكبيرة.",


      /* ----------------------------------------------------
         CONTAINERS
      ---------------------------------------------------- */

      containers: {

        title:
          "حلول حاويات النفايات",

        description:
          "مجموعة متكاملة من الحاويات لتلبية احتياجات الجمع التجاري اليومي وحتى عمليات معالجة النفايات الصناعية ذات الأحجام الكبيرة.",

        alt:
          "مجموعة حاويات النفايات التابعة لـ IOC بما في ذلك الحاويات البلاستيكية والتجارية وحاويات اللوجر والهوك ليفت",
      },


      /* ----------------------------------------------------
         FLEET
      ---------------------------------------------------- */

      fleet: {

        title:
          "أسطول الجمع والضغط",

        description:
          "مركبات جمع متخصصة ومعدات ضغط تدعم النقل الفعال وتقليل حجم النفايات في الموقع واستمرارية عمليات إدارة النفايات.",

        alt:
          "مركبات جمع النفايات وشاحنات الضغط المتنقلة والضواغط الثابتة التابعة لـ IOC",
      },


      /* ----------------------------------------------------
        Sewage Disposal
      ---------------------------------------------------- */

      sewage: {
        title: "التخلص من مياه الصرف الصحي",
        description:
          "تدعم IOC/ECO إدارة مياه الصرف الصحي والمياه العادمة من خلال صهاريج متخصصة وصهاريج شفط ومعدات سحب متخصصة. ويساعد أسطولنا في تنفيذ عمليات جمع ونقل موثوقة والتخلص المسؤول من مياه الصرف الصحي للمتطلبات التجارية والصناعية وغيرها من العمليات ذات الأحجام الكبيرة.",
        alt:
          "أسطول IOC للتخلص من مياه الصرف الصحي ويشمل مركبات شفط بسعة 18 و32 متراً مكعباً",
      },
    },
  },


  /* ========================================================
     13. FOOTER
  ======================================================== */

  footer: {

    logoAlt:
      "الشركة الدولية للتشغيل",

    description:
      "نقدم حلولاً متكاملة لإدارة المرافق والخدمات البيئية والتشغيلية لبيئات أكثر نظافة وأماناً واستدامة.",

    tagline:
      "نصنع حياة مستدامة",

    company:
      "الشركة",

    companyLinksLabel:
      "روابط الشركة في التذييل",

    home:
      "الرئيسية",

    about:
      "من نحن",

    industries:
      "القطاعات",

    clients:
      "عملاؤنا",

    contactUs:
      "اتصل بنا",

    services:
      "خدماتنا",

    serviceLinksLabel:
      "روابط الخدمات في التذييل",

    contact:
      "التواصل",

    riyadh:
      "الرياض",

    country:
      "المملكة العربية السعودية",

    copyright:
      "© {{year}} الشركة الدولية للتشغيل. جميع الحقوق محفوظة.",

    privacy:
      "سياسة الخصوصية",

    terms:
      "الشروط والأحكام",
  },

  /* ========================================================
   BLOGS & INSIGHTS
======================================================== */

  insights: {
    eyebrow: "المعرفة. وجهات النظر. الابتكار.",
    title: "المدونات و",
    titleHighlight: "الرؤى",
    subtitle: "أفكار ورؤى ووجهات نظر حول إدارة المرافق والعمليات والاستدامة ومستقبل قطاعنا.",
    exploreButton: "استكشف المقالات",

    featuredLabel: "اختيار المحرر",
    featuredTitle: "مقال مميز",
    featuredBadge: "مميز",

    latestLabel: "ابقَ على اطلاع",
    latestTitle: "أحدث المقالات",
    latestDescription: "اكتشف وجهات نظرنا حول الموضوعات التي تشكل مستقبل قطاعنا.",

    categories: {
      all: "الكل",
      facilityManagement: "إدارة المرافق",
      operations: "العمليات",
      sustainability: "الاستدامة",
      technology: "التكنولوجيا",
      workplace: "بيئة العمل"
    },

        articles: {
      1: {
        title: "مستقبل الإدارة المتكاملة للمرافق",
        description: "اكتشف كيف تجمع الإدارة المتكاملة للمرافق بين خدمات متعددة لتحسين الكفاءة التشغيلية وجودة الخدمات وأداء الأعمال.",
        date: "نوفمبر 2026",
        readTime: "5 دقائق للقراءة"
      },
      2: {
        title: "بناء مستقبل أكثر استدامة",
        description: "تعرّف على أهمية الممارسات المستدامة في تشغيل المرافق وإدارة الموارد وتعزيز نمو الأعمال بمسؤولية.",
        date: "نوفمبر 2026",
        readTime: "4 دقائق للقراءة"
      },
      3: {
        title: "لماذا يُعد التميز التشغيلي مهماً؟",
        description: "تعرّف على دور العمليات المنظمة والفرق المؤهلة وتقديم الخدمات باستمرار في تحقيق أداء تشغيلي موثوق.",
        date: "أكتوبر 2026",
        readTime: "6 دقائق للقراءة"
      },
      4: {
        title: "التكنولوجيا تُحدث تحولاً في إدارة المرافق",
        description: "من المراقبة الرقمية إلى التخطيط الأكثر ذكاءً للصيانة، تُغيّر التكنولوجيا أساليب إدارة المرافق وصيانتها.",
        date: "أكتوبر 2026",
        readTime: "5 دقائق للقراءة"
      },
      5: {
        title: "تهيئة بيئات عمل أفضل",
        description: "تسهم بيئة العمل المُدارة بكفاءة في تعزيز راحة الموظفين وسلامتهم وإنتاجيتهم وتحسين تجربة شاغلي المبنى.",
        date: "سبتمبر 2026",
        readTime: "4 دقائق للقراءة"
      },
      6: {
        title: "أهمية الصيانة الوقائية",
        description: "تعرّف على كيفية مساهمة الفحوصات المجدولة والصيانة الوقائية في تقليل التوقفات غير المتوقعة وإطالة العمر التشغيلي للأصول.",
        date: "سبتمبر 2026",
        readTime: "5 دقائق للقراءة"
      }
    },

    comingSoon: "المقال قادم قريباً",
    noArticles: "لم يتم العثور على مقالات",
    noArticlesDescription: "لا توجد حالياً مقالات ضمن هذه الفئة.",

    ctaLabel: "لنتواصل معاً",
    ctaTitle: "هل تبحث عن شريك موثوق في إدارة العمليات؟",
    ctaDescription: "تواصل مع فريقنا لمعرفة المزيد عن خدماتنا وقدراتنا.",
    ctaButton: "اتصل بنا"
  },


  /* ========================================================
     14. SERVICE ITEMS - ARABIC
  ======================================================== */

  serviceItems: {

    /* ------------------------------------------------------
       SOFT FACILITY MANAGEMENT
    ------------------------------------------------------ */

    "Soft-Facility-Management": {

      title:
        "الإدارة العامة للمرافق",

      menuTitle:
        "الإدارة العامة للمرافق",

      category:
        "خدمات الأفراد وبيئة العمل",

      shortDescription:
        "خدمات منسقة تحافظ على نظافة المنشآت وترحيبها وجاهزيتها للعمليات اليومية.",

      description:
        "تجمع IOC/ECO الخدمات غير الفنية الأساسية تحت مسؤولية فريق واحد. نصمم كل برنامج وفق المنشأة وشاغليها ومعايير العميل التشغيلية، ثم ننسق الأفراد والجداول والمواد وفحوصات الجودة لتقديم تجربة متسقة في مكان العمل.",

      overviewTitle:
        "تجربة يومية أفضل لكل منشأة",

      features: [
        "التدبير المنزلي ودعم مكان العمل",
        "خدمات الضيافة والبانتري",
        "دعم الاستقبال والواجهة الأمامية",
        "إدارة دورات المياه والنظافة",
        "العناية بالمناطق الخارجية والمشتركة",
        "تخطيط المستهلكات وإعادة تزويدها",
      ],

      outcomes: [
        "خطة خدمة موحدة ومنسقة",
        "معايير عرض متسقة",
        "دعم سريع في الموقع",
      ],

      process: [

        {
          title:
            "الفهم",

          text:
            "مراجعة الموقع ونمط الإشغال ومتطلبات التشغيل اليومية.",
        },

        {
          title:
            "التخطيط",

          text:
            "تحديد القوى العاملة والجداول والمواد والمسؤوليات ومستويات الخدمة.",
        },

        {
          title:
            "التجهيز",

          text:
            "نشر فرق مدربة بإجراءات واضحة وإشراف مخصص للموقع.",
        },

        {
          title:
            "التحسين",

          text:
            "مراقبة الأداء ومعالجة الملاحظات وتطوير البرنامج باستمرار.",
        },
      ],

      sectors: [
        "المكاتب",
        "الضيافة",
        "التعليم",
        "المجمعات السكنية",
      ],
    },


    /* ------------------------------------------------------
       HARD FACILITY MANAGEMENT
    ------------------------------------------------------ */

    "Hard-Facility-Management": {

      title:
        "الإدارة الفنية للمرافق",

      menuTitle:
        "الإدارة الفنية للمرافق",

      category:
        "أداء الأصول والمباني",

      shortDescription:
        "عناية فنية مخططة بأصول المباني والبنية التحتية وأنظمة السلامة الحيوية.",

      description:
        "تدعم IOC/ECO أداء وموثوقية أنظمة المباني الأساسية من خلال العناية المنظمة بالأصول. تجمع فرقنا بين الصيانة المخططة والإصلاحات السريعة والفحوصات ومراقبة الأداء لحماية الأصول وتقليل التعطل ودعم التشغيل الآمن.",

      overviewTitle:
        "حماية الأنظمة التي تعتمد عليها عملياتك",

      features: [
        "فحص الأصول وتقارير حالتها",
        "الصيانة الوقائية المخططة",
        "الصيانة التصحيحية والطارئة",
        "دعم هيكل المبنى والبنية التحتية",
        "تنسيق أنظمة الحريق وسلامة الأرواح",
        "سجلات الأصول وتقارير الصيانة",
      ],

      outcomes: [
        "تحسين موثوقية الأصول",
        "تقليل التعطل التشغيلي",
        "إطالة العمر التشغيلي للمعدات",
      ],

      process: [

        {
          title:
            "المسح",

          text:
            "تقييم المنشأة وحالة الأصول والمخاطر وممارسات الصيانة الحالية.",
        },

        {
          title:
            "تحديد الأولويات",

          text:
            "تحديد الأنظمة الحرجة ووضع استراتيجية الصيانة.",
        },

        {
          title:
            "الصيانة",

          text:
            "تنفيذ الأعمال المخططة والتصحيحية بواسطة فرق فنية مؤهلة.",
        },

        {
          title:
            "التقارير",

          text:
            "متابعة الأداء والمشكلات المتكررة وفرص التحسين.",
        },
      ],

      sectors: [
        "العقارات التجارية",
        "الرعاية الصحية",
        "التعليم",
        "المنشآت الصناعية",
      ],
    },


    /* ------------------------------------------------------
       PEST CONTROL
    ------------------------------------------------------ */

    PestControl: {

      title:
        "خدمات مكافحة الآفات",

      menuTitle:
        "مكافحة الآفات",

      category:
        "الإدارة المتكاملة للآفات",

      shortDescription:
        "إدارة مستهدفة ومسؤولة بيئياً للآفات تعتمد على الفحص والوقاية والمراقبة.",

      description:
        "تقدم IOC/ECO برامج مستدامة لمكافحة الآفات في أنحاء المملكة. نبدأ بمسح تفصيلي للموقع وتحديد النشاط والظروف المسببة، ثم نجمع بين إرشادات النظافة ومنع الدخول والعلاج المستهدف والمراقبة المستمرة للمساعدة في الحفاظ على بيئة آمنة وخالية من الآفات.",

      overviewTitle:
        "نعالج السبب، وليس المشكلة الظاهرة فقط",

      features: [
        "مكافحة الحشرات الزاحفة والطائرة",
        "مكافحة القوارض والنمل الأبيض وبق الفراش",
        "التبخير والمعالجات المتخصصة",
        "منع دخول الآفات والوقاية منها",
        "توصيات النظافة وتقليل المخاطر",
        "المراقبة المجدولة والتقارير",
      ],

      outcomes: [
        "خطط معالجة مخصصة للموقع",
        "تقليل احتمالات تكرار الإصابة",
        "اختيار مسؤول للمواد",
      ],

      process: [

        {
          title:
            "الفحص",

          text:
            "مسح الموقع وتحديد علامات النشاط ونقاط الدخول ومناطق الخطر.",
        },

        {
          title:
            "التحديد",

          text:
            "تحديد نوع الآفة وتقييم ظروف النظافة والبيئة.",
        },

        {
          title:
            "المكافحة",

          text:
            "تطبيق إجراءات المنع والوقاية والعلاجات المستهدفة عند الحاجة.",
        },

        {
          title:
            "المراقبة",

          text:
            "متابعة النشاط وتوثيق النتائج وتعديل البرنامج بمرور الوقت.",
        },
      ],

      sectors: [
        "المنشآت الغذائية",
        "الرعاية الصحية",
        "الضيافة",
        "المواقع السكنية والصناعية",
      ],
    },


    /* ------------------------------------------------------
       JANITORIAL
    ------------------------------------------------------ */

    Janitorial: {

      title:
        "خدمات النظافة",

      menuTitle:
        "خدمات النظافة",

      category:
        "التنظيف الاحترافي",

      shortDescription:
        "تنظيف يومي ومتخصص لبيئات أكثر صحة وأماناً وحسن مظهر.",

      description:
        "من التنظيف اليومي إلى المهام المتخصصة، تطور IOC/ECO برامج تنظيف عملية وفق استخدام كل منشأة وكثافة الحركة ومتطلبات النظافة. تساعد الفرق المدربة والمعدات المناسبة والإشراف الفعال في الحفاظ على معايير موثوقة للمساحات الداخلية والخارجية.",

      overviewTitle:
        "لمسة من الإتقان نقدمها باستمرار",

      features: [
        "التنظيف اليومي وإزالة الغبار والتعقيم",
        "التنظيف العميق للمناطق الداخلية والخارجية",
        "كنس الأرضيات ومسحها وشفطها",
        "تنظيف دورات المياه ونقاط اللمس العالية",
        "تنظيف النوافذ والواجهات",
        "تنظيف المنشآت التجارية والتعليمية والصحية والصناعية",
      ],

      outcomes: [
        "أماكن عمل أنظف وأكثر صحة",
        "خطط خدمة تناسب استخدام الموقع",
        "مظهر احترافي كل يوم",
      ],

      process: [

        {
          title:
            "التقييم",

          text:
            "مراجعة الأسطح وأنماط الحركة ومخاطر النظافة وساعات التشغيل.",
        },

        {
          title:
            "التصميم",

          text:
            "تحديد نطاق التنظيف وتكراره وطرقه والقوى العاملة والمعدات.",
        },

        {
          title:
            "التنفيذ",

          text:
            "تنفيذ المهام اليومية والدورية بواسطة فرق مدربة وتحت الإشراف.",
        },

        {
          title:
            "التحقق",

          text:
            "فحص النتائج وتسجيل الأداء ومعالجة ملاحظات الخدمة.",
        },
      ],

      sectors: [
        "التجاري",
        "التعليم",
        "الرعاية الصحية",
        "الصناعي",
      ],
    },


    /* ------------------------------------------------------
       MEP
    ------------------------------------------------------ */

    MEP: {

      title:
        "خدمات الأعمال الميكانيكية والكهربائية والصحية",

      menuTitle:
        "خدمات MEP",

      category:
        "الصيانة الفنية",

      shortDescription:
        "صيانة استباقية لأنظمة MEP والتكييف تدعم عمليات مبانٍ موثوقة وفعالة وآمنة.",

      description:
        "تدير IOC/ECO الأنظمة الميكانيكية والكهربائية والصحية وتصونها من خلال الصيانة المخططة والفحوصات الفنية والدعم السريع في الموقع. نركز على تحسين موثوقية الأنظمة وتقليل الأعطال الممكن تجنبها ومساعدة خدمات المبنى الحيوية على العمل بكفاءة.",

      overviewTitle:
        "نحافظ على استمرارية أنظمة المبنى الأساسية",

      features: [
        "صيانة الأنظمة الميكانيكية",
        "فحص وإصلاح الأنظمة الكهربائية",
        "صيانة وتمديدات السباكة",
        "خدمة أنظمة التكييف وفحص أدائها",
        "الصيانة الوقائية والتصحيحية",
        "أتمتة المباني والدعم الفني",
      ],

      outcomes: [
        "أعطال أقل يمكن تجنبها",
        "تحسين الكفاءة التشغيلية",
        "أنظمة أكثر أماناً وموثوقية",
      ],

      process: [

        {
          title:
            "الفحص",

          text:
            "مراجعة حالة الأنظمة وسجل التشغيل واحتياجات الصيانة الحرجة.",
        },

        {
          title:
            "الجدولة",

          text:
            "بناء خطة وقائية وفق الأصول والمخاطر والأولويات التشغيلية.",
        },

        {
          title:
            "الخدمة",

          text:
            "تنفيذ الأعمال المخططة والإصلاحات السريعة بواسطة فنيين مجهزين.",
        },

        {
          title:
            "التحسين",

          text:
            "متابعة الأعطال المتكررة واقتراح تحسينات عملية للأداء.",
        },
      ],

      sectors: [
        "الرعاية الصحية",
        "العقارات التجارية",
        "مراكز البيانات",
        "المنشآت الصناعية",
      ],
    },


    /* ------------------------------------------------------
       WASTE MANAGEMENT
    ------------------------------------------------------ */

    WasteManagement: {

      title:
        "خدمات إدارة النفايات",

      menuTitle:
        "إدارة النفايات",

      category:
        "الخدمات البيئية",

      shortDescription:
        "حلول مسؤولة لجمع ومعالجة النفايات البلدية والإنشائية ومياه الصرف والنفايات المتخصصة.",

      description:
        "تقدم IOC/ECO خدمات موثوقة للنفايات ومياه الصرف للمنشآت والمشاريع في أنحاء المملكة. نطابق طريقة الجمع والمعدات وتكرار الخدمة مع كل نوع من النفايات، مع دعم التداول الآمن والتخلص المسؤول وبيئات تشغيلية أنظف.",

      overviewTitle:
        "حلول عملية لإدارة النفايات بمسؤولية",

      features: [
        "جمع النفايات البلدية الصلبة",
        "نفايات البناء والهدم",
        "إزالة مياه الصرف والمياه العادمة",
        "دعم النفايات الخطرة والطبية",
        "برامج إعادة التدوير وتحويل النفايات",
        "حاويات RORO وLugger والضواغط والصهاريج",
      ],

      outcomes: [
        "جداول جمع موثوقة",
        "معدات مناسبة لكل موقع",
        "عمليات أنظف وأكثر أماناً",
      ],

      process: [

        {
          title:
            "التصنيف",

          text:
            "تحديد أنواع النفايات وأحجامها وقيود الموقع واحتياجات الجمع.",
        },

        {
          title:
            "الإعداد",

          text:
            "اختيار الحاويات والمركبات والتكرار وإجراءات المناولة المناسبة.",
        },

        {
          title:
            "الجمع",

          text:
            "تقديم جمع مجدول أو سريع بواسطة فرق تشغيل مجهزة.",
        },

        {
          title:
            "التوثيق",

          text:
            "حفظ سجلات الخدمة ودعم النقل والتخلص المسؤول.",
        },
      ],

      sectors: [
        "التجاري",
        "الرعاية الصحية",
        "الإنشاءات",
        "الصناعي",
      ],
    },
  },
};


/* ==========================================================
   I18N RESOURCES
========================================================== */

const resources = {
  en: {
    translation: en,
  },

  ar: {
    translation: ar,
  },
};


/* ==========================================================
   SAVED LANGUAGE
========================================================== */

const savedLanguage =
  localStorage.getItem("language") || "en";


/* ==========================================================
   DOCUMENT LANGUAGE / RTL
========================================================== */

const applyDocumentLanguage = (language) => {

  const normalizedLanguage =
    language?.startsWith("ar")
      ? "ar"
      : "en";

  document.documentElement.lang =
    normalizedLanguage;

  document.documentElement.dir =
    normalizedLanguage === "ar"
      ? "rtl"
      : "ltr";
};


/* ==========================================================
   I18N CONFIGURATION
========================================================== */

i18n
  .use(initReactI18next)
  .init({

    resources,

    lng: savedLanguage,

    fallbackLng: "en",

    interpolation: {
      escapeValue: false,
    },
  });


/* ==========================================================
   APPLY INITIAL LANGUAGE
========================================================== */

applyDocumentLanguage(
  savedLanguage
);


/* ==========================================================
   HANDLE LANGUAGE CHANGES
========================================================== */

i18n.on(
  "languageChanged",
  applyDocumentLanguage
);


/* ==========================================================
   EXPORT
========================================================== */

export default i18n;