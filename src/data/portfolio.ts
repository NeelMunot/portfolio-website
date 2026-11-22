import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  LeadershipItem,
  ProjectItem,
  ResearchPaper,
} from './types';

export const profile = {
  name: 'Neel Sachin Munot',
  shortName: 'Neel Munot',
  handle: 'neel.munot',
  role: 'Information Security Engineer @ TCS',
  headline: 'Securing Web APIs, Cloud Infrastructure, and Agentic AI Systems',
  objective:
    'Information Security Engineer conducting VAPT across Web APIs, enterprise networks, and generative AI interfaces—combining offensive AI security with cloud architecture and peer-reviewed AI research toward secure-by-design agentic systems.',
  email: 'neel1.munot@gmail.com',
  linkedin: 'https://www.linkedin.com/in/neel-munot/',
  github: 'https://github.com/NeelMunot',
  location: 'India',
  metrics: [
    { value: 'Top 50', label: 'TCS Hackquest S9 (National)' },
    { value: '1,200+', label: 'Rural Students Onboarded (NGO App)' },
    { value: '3 Papers', label: 'Springer LNNS (Top 20%), IEEE & Sentinel-2' },
    { value: '8 Certs', label: 'GCP PCA, CEH v12, Anthropic, AWS & Azure' },
  ],
} as const;

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-tcs',
    role: 'Information Security Engineer',
    organization: 'Tata Consultancy Services (TCS)',
    kind: 'Full-Time',
    duration: 'Nov 2025 – Present',
    location: 'Pune, India',
    summary:
      'Lead offensive security engagements across FinTech Web APIs, enterprise networks, and LLM/Chatbot surfaces while building GenAI-augmented VAPT workflows.',
    highlights: [
      {
        label: 'VAPT & Offensive AI Security',
        detail:
          'Lead VAPT across FinTech Web APIs, internal/external networks, cloud infrastructure, and generative AI interfaces (LLMs & Chatbots) using Burp Suite, Nessus, Nmap, Nuclei, SQLmap, Ffuf, Dirbuster, and Wireshark against OWASP WSTG and Web/API/LLM Top 10 benchmarks.',
      },
      {
        label: 'GenAI Offensive Automation',
        detail:
          'Integrate generative AI models (Gemini Enterprise) into offensive security workflows to automate test case generation, analyze attack outputs, and build custom Google Sheets execution scripts that accelerate factual VAPT reporting.',
      },
      {
        label: 'Vulnerability Management Lifecycle',
        detail:
          'Serve as security consultant across threat modeling, automated scanning (Nessus), manual exploitation, business impact quantification, and remediation roadmapping.',
      },
      {
        label: 'Stakeholder & Executive Debriefs',
        detail:
          'Conduct structured technical debrief calls with client engineering and executive teams to communicate exploit impact and validate fixes through retesting.',
      },
      {
        label: 'Framework Standardization',
        detail:
          'Engineered a standardized SFTP server security testing checklist and methodology currently being incorporated into company-wide TCS testing guidelines.',
      },
    ],
    skills: [
      'VAPT (Web, API, LLM)',
      'AI Red-Teaming',
      'GenAI Test Case Automation',
      'Threat Modeling',
      'OWASP WSTG',
      'OWASP Web/API/LLM Top 10',
      'CIS Benchmark',
      'Burp Suite',
      'Nessus',
      'Nmap',
      'Metasploit',
      'Nuclei',
      'Postman',
      'Wireshark',
      'SQLmap',
      'Ffuf & Dirbuster',
      'Python',
      'Bash/Shell Scripting',
    ],
  },
  {
    id: 'exp-automaton',
    role: 'Machine Learning Intern',
    organization: 'Automaton AI',
    kind: 'Internship',
    duration: 'Jul 2025 – Sep 2025',
    secondaryDuration: 'Early Foundation Internship: Sep – Dec 2021',
    location: 'Pune, India',
    summary:
      'Implemented core machine learning models, studied Generative Adversarial Networks (GANs), and benchmarked algorithmic pipelines on real-world datasets.',
    highlights: [
      {
        label: 'Core ML & Generative Architectures',
        detail:
          'Implemented core machine learning models in Python, analyzed theoretical foundations of Generative Adversarial Networks (GANs), and benchmarked end-to-end algorithmic pipelines.',
      },
    ],
    skills: ['Python', 'PyTorch', 'Machine Learning & GANs'],
  },
  {
    id: 'exp-darknone',
    role: 'Security Researcher Intern',
    organization: 'Darknone Global Private Limited',
    kind: 'Internship',
    duration: 'Dec 2023 – Feb 2024',
    location: 'Pune, India',
    summary:
      'Performed live commercial FinTech web application penetration testing, uncovering high-severity access control and PII exposure vulnerabilities.',
    highlights: [
      {
        label: 'Critical FinTech PII Disclosure',
        detail:
          'Discovered and responsibly reported a critical vulnerability in a FinTech company exposing sensitive PII of over 15,000 users, directly strengthening the client security posture.',
      },
      {
        label: 'OWASP Top 10 Web App VAPT',
        detail:
          'Audited commercial FinTech endpoints against OWASP Top 10 vulnerabilities to uncover authentication bypasses, broken access control, and injection vectors.',
      },
      {
        label: 'Security Tooling & Reporting',
        detail:
          'Executed offensive testing workflows using Burp Suite, Nmap, and Recon-ng and prepared severity-ranked remediation reports.',
      },
    ],
    skills: [
      'VAPT (Web, API, LLM)',
      'RBAC & Access Control',
      'OWASP WSTG',
      'OWASP Web/API/LLM Top 10',
      'Burp Suite',
      'Nmap',
      'Recon-ng',
    ],
  },
  {
    id: 'exp-vss',
    role: 'Backend Developer & Cloud Architecture Lead',
    organization: 'Vidhyarthi Sahayyak Samiti (NGO)',
    kind: 'Leadership & Engineering',
    duration: 'May 2023 – Sep 2023',
    location: 'Pune, India',
    summary:
      'Architected a production mobile backend on Firebase for a subsidized rural student hostel NGO, onboarding 1,200+ students at zero infrastructure cost.',
    highlights: [
      {
        label: 'Security & Granular RBAC',
        detail:
          'Architected user authentication and Firestore Security Rules establishing granular Role-Based Access Control (RBAC) to protect sensitive student socio-economic records.',
      },
      {
        label: 'Zero-Cost Cloud Firestore Architecture',
        detail:
          'Designed NoSQL Cloud Firestore schemas and Firebase Storage buckets handling profiles, daily attendance, and document uploads within free-tier quotas.',
      },
      {
        label: 'Production Delivery (1,200+ Students)',
        detail:
          'Collaborated in a 7-member engineering team to replace paper administration with a Google Play Store Flutter app optimized for low-latency sync on budget Android devices.',
      },
    ],
    skills: ['GCP Firebase', 'RBAC & Access Control', 'Threat Modeling'],
  },
];

export const researchPapers: ResearchPaper[] = [
  {
    id: 'pub-deepglobe',
    title:
      'Performance Evaluation of Semantic Segmentation Techniques for Road Extraction using DeepGlobe',
    venue: 'Proceedings of ICAIN 2026 — Springer LNNS Series (Scopus, DBLP, zbMATH)',
    status: 'Accepted — Top 20%',
    authors: [
      'Mohit Kulkarni',
      'Shilpa P. Pimpalkar',
      'Shreya Naik',
      'Piyanshu Mohite',
      'Neel Munot',
      'P. Manjusree (ISRO)',
      'Subrat K. Acharya (ISRO)',
    ],
    summary:
      'Co-engineered a 4-part composite loss function (BCE, Dice, Tversky, and Focal Loss) to address severe class imbalance in satellite imagery; evaluated U-Net, Residual U-Net, and Attention U-Net across diverse terrains.',
    metrics: ['0.976 Accuracy', '0.654 IoU', 'Co-authored with ISRO Scientists'],
    skills: ['PyTorch', 'Python'],
  },
  {
    id: 'pub-vlm',
    title: 'Enhancing Data Visualization Interpretation through Fine-Tuned VLMs: A Comparative Analysis',
    venue: '2025 IEEE International Conference on Contemporary Computing and Communications (InC4)',
    status: 'Published — IEEE Xplore',
    url: 'https://ieeexplore.ieee.org/abstract/document/11256197',
    authors: [
      'Mohit Kulkarni',
      'Neel Sachin Munot',
      'Piyanshu Mohite',
      'Yogesh Magar',
      'Dr. Kishor Wagh',
    ],
    summary:
      'Fine-tuned state-of-the-art Vision-Language Models (Qwen2-VL, Florence-2, PaliGemma-2) using QLoRA/LoRA on annotated chart datasets and evaluated multimodal reasoning with ROUGE, BLEU, and BERT scores on Kaggle and Azure infrastructure.',
    metrics: ['Qwen2-VL · Florence-2 · PaliGemma-2', 'QLoRA / LoRA', 'Azure & Kaggle'],
    skills: ['LLM/VLM Fine-Tuning (QLoRA)', 'PyTorch', 'Azure'],
  },
  {
    id: 'pub-overture',
    title:
      'Overture Maps Road Masks Paired with Super-Resolved Sentinel-2 Imagery Across 32 Indian Cities',
    venue: 'Target: Data in Brief / Remote Sensing',
    status: 'Manuscript in Preparation',
    authors: ['Neel Sachin Munot & Research Collaborators'],
    summary:
      'Architected an automated data discovery and extraction pipeline generating an open-access 120+ GB, 10-band multispectral dataset (4,306 super-resolved patches at 1m resolution) harmonized with Overture Maps and OpenStreetMap vector masks.',
    metrics: ['120+ GB Dataset', '4,306 Patches @ 1m', '10-Band Multispectral'],
    skills: ['Python', 'Machine Learning & GANs'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'proj-aiaas',
    title: 'AI-as-a-Service Platform (AIaaS)',
    subtitle: 'Enterprise Cloud Marketplace & Autonomous Agentic Deployment Pipeline',
    badge: 'Final Year Capstone',
    summary:
      'Architected a multi-service cloud marketplace where uploaded ML models are ingested, containerized autonomously via AutoGen + Gemini 1.5 Flash agents, and deployed to Azure Kubernetes Service (AKS) in under 10 minutes.',
    architectureHighlights: [
      {
        heading: 'Core Backend & Dual Ingestion (Individual Contribution)',
        detail:
          'Built high-throughput FastAPI RESTful endpoints for model ingestion, integrated FAISS Vector Databases, and implemented dual-ingestion pipelines (PDF parsing + dynamic web scraping) for grounded contextual retrieval.',
      },
      {
        heading: 'Agentic Orchestration & AKS Deployment',
        detail:
          'Integrated AutoGen multi-agent workflows enhanced with Gemini 1.5 Flash to dynamically synthesize Dockerfiles, containerize model weights, and orchestrate AKS deployments in <10 minutes (87% success rate).',
      },
      {
        heading: 'API Gateway & Event-Driven Streaming',
        detail:
          'Implemented secure API routing with Fastify, Redis-backed token/subscription caching with Firestore fallback, and real-time task progress streaming via Server-Sent Events (SSE) and webhooks.',
      },
      {
        heading: 'Monetization & Fault Tolerance',
        detail:
          'Integrated Cashfree Sandbox token billing and demonstrated high-availability container failovers under emergency cloud-credit exhaustion during evaluations.',
      },
    ],
    technologies: [
      'FastAPI',
      'AutoGen',
      'Gemini 1.5 Flash',
      'FAISS',
      'Docker',
      'Azure AKS',
      'Fastify',
      'Redis',
      'Firestore',
      'SSE',
    ],
    skills: [
      'Multi-Agent Workflows (AutoGen)',
      'RAG',
      'Docker',
      'Kubernetes',
      'Azure',
      'GCP Firebase',
      'CI/CD',
      'Postman',
      'Python',
    ],
    links: [],
  },
  {
    id: 'proj-rag',
    title: 'RAG-Based Intelligent Chatbot',
    subtitle: 'Modular Context-Aware Retrieval Pipeline with LlamaIndex & Gemini',
    badge: 'Production Demo',
    summary:
      'Built a Retrieval-Augmented Generation (RAG) chatbot leveraging LlamaIndex and Google Gemini over a custom vector store built from scraped domain data, paired with a React.js interface and automated CI/CD.',
    architectureHighlights: [
      {
        heading: 'Vector Indexing & Grounded Retrieval',
        detail:
          'Constructed a modular document ingestion and text vectorization pipeline with LlamaIndex so domain-specific knowledge bases can be swapped or expanded cleanly.',
      },
      {
        heading: 'Full-Stack Delivery & CI/CD',
        detail:
          'Connected a React.js frontend to Python REST APIs and automated deployment workflows via GitHub Actions and Netlify.',
      },
    ],
    technologies: ['React.js', 'Python', 'REST APIs', 'LlamaIndex', 'Google Gemini', 'GitHub Actions'],
    skills: ['RAG', 'Python', 'CI/CD'],
    links: [
      {
        label: 'Live Deployment',
        url: 'https://ikshana-007.netlify.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'proj-utilities',
    title: 'Python Utilities & Cloud Security Labs',
    subtitle: 'Open-Source Python Scripts & Verified Google Cloud Badges',
    badge: 'Code & Cloud Labs',
    summary:
      'Foundational automation utilities in Python alongside hands-on Google Cloud security lab credentials covering cloud network hardening and IAM posture.',
    architectureHighlights: [
      {
        heading: 'Python Automation Utilities',
        detail:
          'Published standalone Python utilities including Battery Full Alert and algorithmic mini-projects on GitHub.',
      },
      {
        heading: 'GCP Cloud Security Fundamentals',
        detail:
          'Completed hands-on Google Cloud Security Fundamentals labs verified through Credly.',
      },
    ],
    technologies: ['Python', 'Google Cloud Platform', 'IAM & Cloud Security'],
    skills: ['Python', 'GCP'],
    links: [
      {
        label: 'Python Projects Repo',
        url: 'https://github.com/NeelMunot/Projects/tree/main/Python%20Projects',
        kind: 'github',
      },
      {
        label: 'Battery Full Alert',
        url: 'https://github.com/NeelMunot/Battery-Full-Alert',
        kind: 'github',
      },
      {
        label: 'Cloud Security Badge',
        url: 'https://www.credly.com/badges/9f4cd039-8532-454b-a067-08fe1a6bf66e/public_url',
        kind: 'badge',
      },
    ],
    subItems: [
      {
        category: 'Python Repositories',
        items: [
          {
            name: 'Python Projects Collection',
            url: 'https://github.com/NeelMunot/Projects/tree/main/Python%20Projects',
          },
          {
            name: 'Battery Full Alert',
            url: 'https://github.com/NeelMunot/Battery-Full-Alert',
          },
        ],
      },
      {
        category: 'Verified Cloud Badges',
        items: [
          {
            name: 'Cloud Security Fundamentals (Credly)',
            url: 'https://www.credly.com/badges/9f4cd039-8532-454b-a067-08fe1a6bf66e/public_url',
          },
        ],
      },
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'cert-gcp-pca',
    name: 'Google Cloud Certified Professional Cloud Architect',
    shortCode: 'GCP PCA',
    issuer: 'Google Cloud',
    category: 'Cloud',
    dateLabel: 'Sep 2026 – Sep 2028',
    pdfUrl: '/certificates/GCP PCA (Professional Cloud Architect) Certificate.pdf',
    credentialId: 'd5c1c264e9414b779b0403cc923373b9',
    verifyUrl: 'https://www.credly.com/badges/55dc10ef-b85d-41be-b34b-1516323d759b/public_url',
    verifyLabel: 'Verify on Credly',
    skills: ['GCP', 'Kubernetes', 'CI/CD', 'RBAC & Access Control', 'CIS Benchmark'],
  },
  {
    id: 'cert-ceh',
    name: 'Certified Ethical Hacker (CEH) v12',
    shortCode: 'CEH v12',
    issuer: 'EC-Council',
    category: 'Security',
    dateLabel: 'Jan 2025 – Feb 2026',
    pdfUrl: '/certificates/ECC-CEH-Certificate.pdf',
    credentialId: 'ECC4708165932',
    skills: ['VAPT (Web, API, LLM)', 'OWASP WSTG', 'Burp Suite', 'Nmap', 'Metasploit', 'Recon-ng'],
  },
  {
    id: 'cert-gcp-ace',
    name: 'Google Cloud Certified Associate Cloud Engineer',
    shortCode: 'GCP ACE',
    issuer: 'Google Cloud',
    category: 'Cloud',
    dateLabel: 'Sep 2024 – Sep 2027',
    pdfUrl: '/certificates/GCP ACE (Associate Cloud Engineer) Certificate.pdf',
    credentialId: '3d04f3c21caf42f79ce57f3cc6e55ce3',
    verifyUrl: 'https://www.credly.com/badges/fdc870a2-34e5-4d3b-862f-492466bbeb5f/public_url',
    verifyLabel: 'Verify on Credly',
    skills: ['GCP', 'Docker'],
  },
  {
    id: 'cert-ccao',
    name: 'Anthropic Claude Certified Associate Foundations',
    shortCode: 'CCAO-F',
    issuer: 'Anthropic',
    category: 'AI',
    dateLabel: 'Sep 2026 – Sep 2027',
    pdfUrl: '/certificates/CCA-F (Claude Certified Associate Foundations) Certificate.pdf',
    verifyUrl: 'https://www.credly.com/badges/cf2e8833-c79b-45ee-83b7-bbdeb4e43f8e',
    verifyLabel: 'Verify on Credly',
    skills: ['AI Red-Teaming'],
  },
  {
    id: 'cert-ccdv',
    name: 'Anthropic Claude Certified Developer Foundations',
    shortCode: 'CCDV-F',
    issuer: 'Anthropic',
    category: 'AI',
    dateLabel: 'Sep 2026 – Sep 2027',
    pdfUrl: '/certificates/CCD-F (Claude Certified Developer Foundations) Certificate.pdf',
    verifyUrl: 'https://www.credly.com/badges/7ce51d2c-1b8d-48fa-aa86-1ae3673d7db9',
    verifyLabel: 'Verify on Credly',
    skills: ['AI Red-Teaming', 'GenAI Test Case Automation', 'RAG', 'Multi-Agent Workflows (AutoGen)'],
  },
  {
    id: 'cert-aws-aif',
    name: 'AWS Certified AI Practitioner',
    shortCode: 'AWS AIF',
    issuer: 'Amazon Web Services',
    category: 'AI',
    dateLabel: 'Sep 2026 – Sep 2029',
    pdfUrl: '/certificates/AIF (AWS Certified AI Practitioner Foundations) certificate.pdf',
    credentialId: 'c090feb1fc9c47c1b5408a2093d53a96',
    verifyUrl: 'https://aws.amazon.com/verification',
    verifyLabel: 'Verify on AWS',
    skills: ['LLM/VLM Fine-Tuning (QLoRA)', 'Machine Learning & GANs'],
  },
  {
    id: 'cert-az900',
    name: 'Microsoft Certified: Azure Fundamentals',
    shortCode: 'AZ-900',
    issuer: 'Microsoft',
    category: 'Cloud',
    dateLabel: 'May 2026',
    pdfUrl: '/certificates/AZ-900 Certificate.pdf',
    credentialId: 'B5A10E53676244EC',
    verifyUrl:
      'https://learn.microsoft.com/en-us/users/neelmunot-5162/credentials/certification/azure-fundamentals?tab=credentials-tab',
    verifyLabel: 'Verify on Microsoft Learn',
    skills: ['Azure'],
  },
  {
    id: 'cert-google-cyber',
    name: 'Google Cybersecurity Professional Certificate',
    shortCode: 'Google Cyber',
    issuer: 'Google',
    category: 'Security',
    dateLabel: 'Mar 2024',
    pdfUrl: '/certificates/Google Cybersecurity Professional Certificate V2_Badge.pdf',
    verifyUrl: 'https://www.credly.com/go/X214bfza',
    verifyLabel: 'Verify on Credly',
    skills: ['Threat Modeling', 'OWASP Web/API/LLM Top 10', 'Wireshark'],
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 'ach-hackquest',
    title: 'TCS Hackquest Season 9',
    metric: 'Top 50 Nationally',
    detail:
      'Ranked within the Top 50 nationally in the final round of the flagship Cybersecurity Contest organized by TCS.',
  },
  {
    id: 'ach-sftp',
    title: 'Enterprise Security Standardization',
    metric: 'TCS Guideline Review',
    detail:
      'Developed proprietary SFTP security testing methodology currently under review for integration into TCS company-wide standard testing guidelines.',
  },
  {
    id: 'ach-decodex',
    title: 'DecodeX 24-Hour Hackathon Finalist',
    metric: 'Feb 2025 · Mumbai',
    detail:
      'Competed and completed the 24-hour development hackathon at N. L. Dalmia Institute of Management Studies and Research.',
  },
  {
    id: 'ach-sih',
    title: '3-Time Smart India Hackathon (SIH) College Finalist',
    metric: '3 Consecutive Years',
    detail:
      'Selected three consecutive years (2nd through 4th year) to represent AISSMS IOIT in India’s premier national hackathon.',
  },
  {
    id: 'ach-vss',
    title: 'Scaled Community Impact',
    metric: '1,200+ Rural Students',
    detail:
      'Led digital transformation for Vidhyarthi Sahayyak Samiti, shipping a Google Play Store mobile platform with zero infrastructure spend.',
  },
];

export const leadership: LeadershipItem[] = [
  {
    id: 'lead-ilp',
    role: 'Batch / Group Representative & Cohort Communication Lead',
    organization: 'TCS Initial Learning Program (ILP)',
    period: 'Nov 2025 – Feb 2026',
    detail: 'Served as Batch/Group Representative and cohort communication lead during the 4-month Initial Learning Program in Trivandrum.',
  },
  {
    id: 'lead-ieee',
    role: 'Secretary (IEEE Student Branch) & Student Member',
    organization: 'IEEE Student Branch, AISSMS IOIT',
    period: '2024 – 2025',
    detail:
      'Directed departmental student branch activities, organized technical seminars, and led peer placement mentorship initiatives.',
  },
  {
    id: 'lead-cesa',
    role: 'Technical Executive',
    organization: 'CESA (Computer Engineering Student Association), AISSMS IOIT',
    period: '2022 – 2025',
    detail:
      'Managed departmental technical symposiums, hackathon logistics, and student project allocations across 3 consecutive academic years.',
  },
];

export const education: EducationItem[] = [
  {
    id: 'edu-be',
    degree: 'Bachelor of Engineering (B.E.) in Computer Engineering',
    institution: 'AISSMS Institute of Information Technology (Savitribai Phule Pune University)',
    score: 'CGPA: 8.40 / 10.0',
    period: '2021 – 2025',
    notes: 'Core coursework in Operating Systems, Computer Networks, Databases, Java, C++, and Systems Security.',
  },
  {
    id: 'edu-hsc',
    degree: 'Higher Secondary Certificate (HSC — 12th Grade)',
    institution: 'Maharashtra State Board',
    score: '91.33%',
    period: '2021',
  },
  {
    id: 'edu-ssc',
    degree: 'Secondary School Certificate (SSC — 10th Grade)',
    institution: 'Maharashtra State Board',
    score: '92.20%',
    period: '2019',
  },
];

