
export const TENANTS = [
  { id: "t1", name: "RESUL Academy", logo: "R", color: "#0955ff", learners: 2840, plan: "Enterprise" },
  { id: "t2", name: "Apex Financial Group", logo: "A", color: "#26ade0", learners: 1205, plan: "Business" },
  { id: "t3", name: "NovaTech Industries", logo: "N", color: "#9b5faa", learners: 4100, plan: "Enterprise" },
];

export const USERS = {
  admin: { name: "Sneha Subramanian", avatar: "SS", email: "sneha@resulticks.com", role: "Admin" },
  learner: { name: "Arjun Singh", avatar: "AS", email: "arjun@company.com", role: "Learner" },
};

export const COURSES = [
  { id:"c1", title:"Company & Brand — Our Story", instructor:"HR/L&D Team", category:"Intro", type:"emp", enrolled:87, rating:4.8, duration:"3h", modules:6, thumbnail:"🏢", status:"published", desc:"Company overview, mission, product vision, ecosystem, and brand standards. Everyone completes this first." },
  { id:"c2", title:"Platform Basics — What is RESUL?", instructor:"Product Lead", category:"Product", type:"emp", enrolled:87, rating:4.9, duration:"2h 45m", modules:5, thumbnail:"🚀", status:"published", desc:"Complete platform overview: CDP, campaigns, analytics, omnichannel. Hands-on navigation, user setup, and roles." },
  { id:"c3", title:"CDP & Data Fundamentals", instructor:"Product Lead", category:"Data", type:"emp", enrolled:64, rating:4.7, duration:"3h 30m", modules:7, thumbnail:"🗄️", status:"published", desc:"Why CDP? Profile structure, data exchange, segments, lists. Understand data before channels." },
  { id:"c4", title:"Communication Setup", instructor:"Product Lead", category:"Channels", type:"emp", enrolled:58, rating:4.6, duration:"4h", modules:8, thumbnail:"📡", status:"published", desc:"SMTP, SMS, WhatsApp, Push, Social & VMS configuration. Set up all channels end-to-end." },
  { id:"c5", title:"Email & Deliverability", instructor:"Product Lead", category:"Channels", type:"emp", enrolled:72, rating:4.8, duration:"3h", modules:6, thumbnail:"📧", status:"published", desc:"SMTP, IP warmup, deliverability, templates, and best practices. Most-used channel — learn thoroughly." },
  { id:"c6", title:"Campaign Fundamentals", instructor:"Campaign Ops", category:"Campaigns", type:"emp", enrolled:65, rating:4.9, duration:"5h", modules:10, thumbnail:"🎯", status:"published", desc:"SDC, MDC, triggers, journeys & scheduling. Core campaign types everyone needs." },
  { id:"c7", title:"Advanced Campaigns & A/B Testing", instructor:"Campaign Ops", category:"Campaigns", type:"emp", enrolled:42, rating:4.7, duration:"4h", modules:8, thumbnail:"🧪", status:"published", desc:"A/B testing, segmentation, journey builder, frequency capping. For power users and campaign team." },
  { id:"c8", title:"Analytics & Dashboards", instructor:"Product Lead", category:"Analytics", type:"emp", enrolled:56, rating:4.6, duration:"2h 30m", modules:5, thumbnail:"📊", status:"published", desc:"Dashboard, campaign analytics, channel performance. Everyone needs basic analytics." },
  { id:"c9", title:"Client Product Onboarding", instructor:"Account Mgmt", category:"Product", type:"cli", enrolled:28, rating:4.8, duration:"1h 45m", modules:4, thumbnail:"🎓", status:"published", desc:"Introduction to RESUL for new clients: what is RESUL, navigation, key features, and getting started." },
  { id:"c10", title:"Partner Certification Program", instructor:"Sales Lead", category:"Certification", type:"par", enrolled:16, rating:4.9, duration:"8h", modules:12, thumbnail:"🌐", status:"published", desc:"Comprehensive certification covering platform, campaigns, analytics, and support for channel partners." },
  { id:"c11", title:"Support & Monitoring Training", instructor:"L2 Leads", category:"Support", type:"emp", enrolled:18, rating:4.5, duration:"6h", modules:9, thumbnail:"🛠️", status:"published", desc:"Product knowledge deep-dive, L1/L2 support, platform monitoring, incident management." },
  { id:"c12", title:"ETL & Data Processing Framework", instructor:"Engineering", category:"Technical", type:"emp", enrolled:12, rating:4.7, duration:"10h", modules:13, thumbnail:"⚙️", status:"draft", desc:"Complete data processing pipeline training. Python-based ETL, validation rules, scheduling." },
  { id:"c13", title:"AI/ML with Python", instructor:"Engineering", category:"Technical", type:"emp", enrolled:8, rating:4.8, duration:"12 weeks", modules:4, thumbnail:"🤖", status:"draft", desc:"Python for data science, machine learning fundamentals, deep learning, production AI applications." },
  { id:"c14", title:"Generative AI — LLMs & RAG", instructor:"Engineering", category:"Technical", type:"emp", enrolled:10, rating:4.9, duration:"10 weeks", modules:4, thumbnail:"✨", status:"draft", desc:"LLM fundamentals, transformer architecture, RAG systems, vector databases, AI agents, production deployment." },
];

export const LEARNERS = [
  { id:"l1", name:"Arjun Singh", email:"arjun@resulticks.com", avatar:"AS", type:"emp", tags:["Sales","TCS"], progress:88, status:"On track", color:"#00006e", courses:[
    {name:"Company & Brand",lessons:"6/6",progress:100,status:"Complete"},
    {name:"Platform Basics",lessons:"5/5",progress:100,status:"Complete"},
    {name:"CDP & Data Fundamentals",lessons:"5/7",progress:71,status:"In progress"},
  ], scores:[
    {module:"Company & Brand",type:"Module quiz",score:92,result:"Pass",date:"10 Mar"},
    {module:"Platform Basics",type:"Final exam",score:88,result:"Pass",date:"14 Mar"},
  ], certs:[
    {name:"Company & Brand — Our Story",date:"10 Mar 2026",status:"Delivered"},
    {name:"Platform Basics",date:"14 Mar 2026",status:"Delivered"},
  ]},
  { id:"l2", name:"Meera Nair", email:"meera@resulticks.com", avatar:"MN", type:"emp", tags:["HR"], progress:55, status:"At risk", color:"#00006e",
    courses:[{name:"Company & Brand",lessons:"6/6",progress:100,status:"Complete"},{name:"Platform Basics",lessons:"2/5",progress:40,status:"In progress"}],
    scores:[{module:"Company & Brand",type:"Quiz",score:60,result:"Pass",date:"12 Mar"}],
    certs:[{name:"Company & Brand",date:"12 Mar 2026",status:"Delivered"}]},
  { id:"l3", name:"Vikram Rao", email:"vikram@tcs-client.com", avatar:"VR", type:"cli", tags:["TCS"], progress:80, status:"On track", color:"#00006e",
    courses:[{name:"Intro to RESUL",lessons:"4/4",progress:100,status:"Complete"},{name:"Platform Basics",lessons:"3/5",progress:60,status:"In progress"}],
    scores:[{module:"Intro to RESUL",type:"Module exam",score:81,result:"Pass",date:"14 Mar"}],
    certs:[{name:"Intro to RESUL",date:"14 Mar 2026",status:"Delivered"}]},
  { id:"l4", name:"Ravi Kumar", email:"ravi@resulticks.com", avatar:"RK", type:"emp", tags:["Ops"], progress:12, status:"Behind", color:"#00006e",
    courses:[{name:"Company & Brand",lessons:"1/6",progress:17,status:"In progress"}],
    scores:[], certs:[]},
  { id:"l5", name:"Priya Mehta", email:"priya@resulticks.com", avatar:"PM", type:"emp", tags:["Campaign Ops"], progress:92, status:"On track", color:"#00006e",
    courses:[{name:"Company & Brand",lessons:"6/6",progress:100,status:"Complete"},{name:"Platform Basics",lessons:"5/5",progress:100,status:"Complete"},{name:"Campaign Fundamentals",lessons:"8/10",progress:80,status:"In progress"}],
    scores:[{module:"Company & Brand",type:"Quiz",score:95,result:"Pass",date:"5 Mar"},{module:"Platform Basics",type:"Exam",score:90,result:"Pass",date:"10 Mar"}],
    certs:[{name:"Company & Brand",date:"5 Mar 2026",status:"Delivered"},{name:"Platform Basics",date:"10 Mar 2026",status:"Delivered"}]},
];

export const LEARNING_PATHS = [
  { id:"p1", name:"Employee Onboarding Path", type:"emp", typeLabel:"Employee", color:"#9b5faa", steps:[
    {name:"Company & Brand — Our Story",lessons:6,status:"done"},
    {name:"Platform Basics — What is RESUL?",lessons:5,status:"done"},
    {name:"CDP & Data Fundamentals",lessons:7,status:"active",due:"24 Mar"},
    {name:"Communication Setup",lessons:8,status:"locked"},
    {name:"Email & Deliverability",lessons:6,status:"locked"},
    {name:"Campaign Fundamentals",lessons:10,status:"locked"},
    {name:"Analytics & Dashboards",lessons:5,status:"locked"},
  ]},
  { id:"p2", name:"Client Enablement Path", type:"cli", typeLabel:"Client", color:"#26ade0", steps:[
    {name:"Intro to RESUL — What & Why",lessons:4,status:"done"},
    {name:"Platform Basics & Navigation",lessons:5,status:"active"},
    {name:"Campaign Setup & Channels",lessons:8,status:"locked"},
    {name:"Analytics & Reporting",lessons:5,status:"locked"},
  ]},
  { id:"p3", name:"Partner Certification Path", type:"par", typeLabel:"Partner", color:"#5ba529", steps:[
    {name:"Platform & Product Overview",lessons:6,status:"done"},
    {name:"Campaigns & Channels",lessons:10,status:"active"},
    {name:"Advanced Analytics & Attribution",lessons:6,status:"locked"},
    {name:"Certification Exam",lessons:2,status:"locked"},
  ]},
  { id:"p4", name:"Campaign Operations Track", type:"emp", typeLabel:"Employee", color:"#0955ff", steps:[
    {name:"Campaign Configuration & Lifecycle",lessons:8,status:"done"},
    {name:"Use Case Library (BFSI, Retail, Health)",lessons:6,status:"active"},
    {name:"Segmentation & Audience Targeting",lessons:5,status:"locked"},
    {name:"Journey Builder & Automation",lessons:8,status:"locked"},
    {name:"Campaign Analytics & Reporting",lessons:5,status:"locked"},
  ]},
  { id:"p5", name:"Developer & Engineering Track", type:"emp", typeLabel:"Employee", color:"#e05252", steps:[
    {name:"AI/ML with Python (12 weeks)",lessons:4,status:"active"},
    {name:"Generative AI — LLMs & RAG",lessons:4,status:"locked"},
    {name:"Python DSA",lessons:3,status:"locked"},
    {name:"Redis, Kafka & API Gateway",lessons:3,status:"locked"},
  ]},
];

export const QUIZ_QUESTIONS = [
  { id:"q1", question:"What is the primary purpose of a Root Cause Analysis (RCA) in workplace safety?", options:["To assign blame for errors","To identify underlying system failures that contribute to incidents","To determine financial liability","To satisfy regulatory requirements only"], correct:1 },
  { id:"q2", question:"Which of the following is NOT a component of a Just Culture?", options:["Distinguishing between human error and at-risk behavior","Zero tolerance for all mistakes","Supporting open reporting of safety concerns","Accountability for reckless behavior"], correct:1 },
  { id:"q3", question:"The Swiss Cheese Model of accident causation was developed by:", options:["W. Edwards Deming","James Reason","Florence Nightingale","Peter Drucker"], correct:1 },
  { id:"q4", question:"What does SBAR stand for in healthcare communication?", options:["Safety, Barriers, Action, Review","Situation, Background, Assessment, Recommendation","Standard, Baseline, Analysis, Report","System, Behavior, Accountability, Response"], correct:1 },
  { id:"q5", question:"Which agency maintains the National Patient Safety Goals?", options:["FDA","CDC","The Joint Commission","OSHA"], correct:2 },
];

export const CERTIFICATES = [
  { id:"cert1", course:"Welcome & Culture", learner:"Arjun Singh", date:"2026-03-10", score:92, credentialId:"MHS-WC-2026-0342" },
  { id:"cert2", course:"Workplace Safety", learner:"Divya Patel", date:"2026-03-15", score:88, credentialId:"MHS-WS-2026-0156" },
  { id:"cert3", course:"Partner Orientation", learner:"Pradeep Lal", date:"2026-02-20", score:94, credentialId:"MHS-PO-2026-0089" },
];

export const ENROLLMENT_DATA = [
  { month:"Oct", enrollments:245, completions:180 },
  { month:"Nov", enrollments:312, completions:220 },
  { month:"Dec", enrollments:198, completions:165 },
  { month:"Jan", enrollments:420, completions:310 },
  { month:"Feb", enrollments:385, completions:290 },
  { month:"Mar", enrollments:510, completions:380 },
];

export const TYPE_COLORS = { emp:"#666666", cli:"#0955ff", par:"#005534" };
export const TYPE_LABELS = { emp:"Employee", cli:"Client", par:"Partner" };
export const STATUS_COLORS = { "On track":"#5ba529", "At risk":"#e05252", "Behind":"#e05252", "Complete":"#5ba529" };

export const ALERTS = [
  { text:"Ravi Kumar inactive 4 days — Module 2 pending", dot:"#e05252", time:"2h" },
  { text:"Meera Nair scored 55% on Module 3", dot:"#0955ff", time:"5h" },
  { text:"Arjun Singh completed Module 2 — cert ready", dot:"#5ba529", time:"Yday" },
  { text:"TCS Cohort A session — Today 10 AM", dot:"#26ade0", time:"Yday" },
];

export const CALENDAR_EVENTS = [
  { day:4, title:"Module 3 Catch-up Quiz", desc:"5-question quiz after Lesson 3.3" },
  { day:10, title:"Certificate Issued", desc:"Workplace Safety certificate — score 88%" },
  { day:21, title:"Live Session — Today", desc:"Module 3 Q&A with Priya Mehta, 10 AM Zoom" },
  { day:24, title:"Module 3 Final Exam", desc:"20 questions, 45 min. Pass 70% to unlock Module 4." },
  { day:28, title:"Certificate Ceremony", desc:"Group ceremony for Module 3 completions" },
];

export const PLAYER_LESSONS = [
  {
    moduleId:1, moduleName:"Platform Overview",
    lessons:[
      {
        id:1, title:"Welcome to RESUL", type:"video", duration:"8:30", completed:true,
        videoUrl:"https://example.com/video1", videoDuration:"8:30", transcript:"Welcome to the RESUL Learning Management System. This comprehensive course will guide you through all the essential features and functionalities you need to become proficient with our platform.",
        description:"Introduction to the RESUL platform and its core capabilities.",
        resources:[{name:"Getting Started Guide", type:"pdf"},{name:"Quick Reference", type:"pdf"}],
      },
      {
        id:2, title:"Platform Architecture", type:"text", duration:"12m", completed:true,
        textContent:"The RESUL platform is built on a modern, scalable architecture designed to support enterprise-level learning needs. Our system consists of several interconnected components:\n\n1. Learning Management Engine - Handles course delivery and progress tracking\n2. Content Repository - Stores all course materials securely\n3. Analytics Dashboard - Provides real-time insights into learner engagement\n4. Integration Layer - Connects with your existing systems via APIs",
        readingTime:"12 minutes", description:"Understanding the technical foundation of RESUL.",
        takeaways:["RESUL uses a microservices architecture for scalability","All data is encrypted and stored securely","The platform supports SSO and SAML authentication","Integration with HR systems is seamless"]
      },
      {
        id:3, title:"Navigation & User Roles", type:"video", duration:"12:15", completed:false,
        videoUrl:"https://example.com/video2", videoDuration:"12:15", transcript:"Navigation is intuitive and role-based. Depending on your role—learner, instructor, or administrator—you'll see customized menus and access to specific features.",
        description:"Learn how to navigate RESUL based on your user role and permissions.",
        resources:[{name:"Role Permissions Matrix", type:"xls"}]
      },
    ]
  },
  {
    moduleId:2, moduleName:"Getting Started",
    lessons:[
      {
        id:4, title:"Setting Up Your Account", type:"video", duration:"15:40", completed:false,
        videoUrl:"https://example.com/video3", videoDuration:"15:40", transcript:"Setting up your account is straightforward. First, log in with your credentials, then navigate to your profile settings to customize your learning preferences.",
        description:"Step-by-step guide to setting up your RESUL account.",
        resources:[{name:"Account Setup Checklist", type:"pdf"},{name:"Privacy Settings Guide", type:"pdf"}]
      },
      {
        id:5, title:"Key Concepts & Terminology", type:"text", duration:"18m", completed:false,
        textContent:"Before diving deeper into RESUL, let's establish a shared vocabulary:\n\nCourse - A structured learning program with defined modules and lessons\nModule - A collection of related lessons focused on a specific topic\nLesson - Individual learning units (video, text, quiz, or SCORM packages)\nPath - A curated sequence of courses designed for a specific learner group\nCertificate - Credential awarded upon course completion\nBadge - Recognition for achieving specific milestones",
        readingTime:"18 minutes", description:"Essential terminology for working in RESUL.",
        takeaways:["Paths enable personalized learning journeys","Certificates are awarded based on pass criteria","Badges recognize milestone achievements","Courses can be reused across multiple paths"]
      },
      {
        id:6, title:"Knowledge Check", type:"quiz", duration:"8m", completed:false,
        description:"Quiz to verify understanding of Module 2 concepts."
      },
    ]
  }
];

export const DYNAMIC_FIELDS = [
  { key: "learner_name", label: "Learner Name", sample: "John Doe" },
  { key: "course_name", label: "Course Name", sample: "Workplace Safety Fundamentals" },
  { key: "issue_date", label: "Issue Date", sample: "April 2, 2026" },
  { key: "expiry_date", label: "Expiry Date", sample: "April 2, 2027" },
  { key: "score", label: "Score", sample: "95%" },
  { key: "credential_id", label: "Credential ID", sample: "RESUL-12345" }
];

export const CERT_TEMPLATES = [
  { 
    id: "tpl1", 
    name: "Standard Completion", 
    status: "active", 
    courses: ["Workplace Safety Fundamentals", "Company & Brand — Our Story"], 
    fields: [
      { id: "f1", key: "learner_name", label: "Learner Name", x: 50, y: 45, fontSize: 32, color: "#00006e", fontWeight: 700 },
      { id: "f2", key: "course_name", label: "Course Name", x: 50, y: 55, fontSize: 20, color: "#666666", fontWeight: 600 },
      { id: "f3", key: "issue_date", label: "Issue Date", x: 30, y: 75, fontSize: 14, color: "#666666", fontWeight: 500 },
      { id: "f4", key: "credential_id", label: "Credential ID", x: 70, y: 75, fontSize: 14, color: "#666666", fontWeight: 500 }
    ], 
    uploadDate: "10 Mar 2026",
    autoIssue: true,
    minScore: 80
  }
];