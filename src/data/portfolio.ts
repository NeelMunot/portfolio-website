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
  headline: 'Security engineering, cloud architecture, and AI research.',
  objective:
    'I work as an Information Security Engineer at TCS, testing web applications, APIs, networks, and generative AI interfaces for real-world flaws. Alongside security engineering, I publish applied AI research and am preparing for a Master’s in Computer Science focused on architectural and model-level defenses for agentic AI.',
  email: 'neel1.munot@gmail.com',
  linkedin: 'https://www.linkedin.com/in/neel-munot/',
  github: 'https://github.com/NeelMunot',
  location: 'Pune, India',
  metrics: [
    { value: 'Top 50', label: 'TCS Hackquest Season 9' },
    { value: '1,200+', label: 'Students on VSS Hostel App' },
    { value: '3 Papers', label: 'Springer LNNS, IEEE & 1 In Prep' },
    { value: '8 Certs', label: 'Cloud, Security & AI' },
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
      'I lead penetration testing across FinTech web applications, APIs, networks, and LLM-based chatbots, while building GenAI tools that speed up our testing and reporting.',
    highlights: [
      {
        label: 'Web, API, Network & AI Testing',
        detail:
          'Lead vulnerability assessments and penetration testing across web applications, APIs, internal and external infrastructure, and generative AI interfaces.',
      },
      {
        label: 'GenAI-Assisted Workflows',
        detail:
          'Use Gemini Enterprise to generate targeted test cases, track test coverage, analyze attack outputs, and write Google Sheets scripts that streamline factual reporting.',
      },
      {
        label: 'End-to-End Vulnerability Management',
        detail:
          'Support engagements from threat modeling and Nessus scanning through manual exploitation, impact assessment, and practical remediation planning.',
      },
      {
        label: 'Client Debriefs & Retesting',
        detail:
          'Walk client engineering and leadership teams through findings on structured debrief calls and verify fixes through follow-up retesting.',
      },
      {
        label: 'SFTP Testing Standard',
        detail:
          'Created a standardized security testing checklist and methodology for SFTP servers that is under review for company-wide adoption across TCS.',
      },
    ],
    skills: [
      'VAPT (Web, API, LLM)',
      'AI Red-Teaming',
      'GenAI Test Case Automation',
      'Threat Modeling',
      'Burp Suite',
      'Nessus',
      'Python',
    ],
  },
  {
    id: 'exp-automaton',
    role: 'Machine Learning Intern',
    organization: 'Automaton AI',
    kind: 'Internship',
    duration: 'Jul 2025 – Sep 2025',
    location: 'Pune, India',
    summary:
      'Focused on PyTorch training and inference in Python, wrapping sample vision models behind FastAPI services and Docker containers for reliable local runs.',
    highlights: [
      {
        label: 'PyTorch Workflows',
        detail:
          'Built and ran core PyTorch training and inference pipelines in Python across sample vision tasks.',
      },
      {
        label: 'Containerized Model Serving',
        detail:
          'Wrapped vision models behind FastAPI endpoints and packaged them with Docker so local runs stayed reproducible.',
      },
    ],
    skills: ['Python', 'PyTorch', 'Docker'],
  },
  {
    id: 'exp-darknone',
    role: 'Security Researcher Intern',
    organization: 'Darknone Global Private Limited',
    kind: 'Internship',
    duration: 'Dec 2023 – Feb 2024',
    location: 'Pune, India',
    summary:
      'Tested live commercial FinTech web applications against OWASP Top 10 risks during a three-month security research internship.',
    highlights: [
      {
        label: 'Critical FinTech PII Disclosure',
        detail:
          'Found and responsibly reported a critical flaw in a FinTech client application exposing sensitive personal data of over 15,000 users.',
      },
      {
        label: 'OWASP Top 10 Audits',
        detail:
          'Probed live endpoints for authentication bypasses, broken access control, and injection flaws using Burp Suite, Nmap, and Recon-ng.',
      },
      {
        label: 'Reporting',
        detail:
          'Documented reproducible exploit paths and clear remediation steps in client-facing security reports.',
      },
    ],
    skills: [
      'VAPT (Web, API, LLM)',
      'OWASP Web/API/LLM Top 10',
      'Burp Suite',
      'Nmap',
      'Recon-ng',
    ],
    documentUrl: '/documents/Completion Certificate Xcoode.pdf',
    documentLabel: 'Completion Certificate',
  },
  {
    id: 'exp-vss',
    role: 'Backend Developer & Cloud Architecture Lead',
    organization: 'Vidhyarthi Sahayyak Samiti (NGO)',
    kind: 'Leadership & Engineering',
    duration: 'May 2023 – Sep 2023',
    location: 'Pune, India',
    summary:
      'Led a 7-member team to move a student hostel NGO off paper records onto a production mobile app on Google Play, serving over 1,200 rural students at zero hosting cost.',
    highlights: [
      {
        label: 'Team & Product Delivery',
        detail:
          'Coordinated engineering across a 7-person team to ship the production app to Google Play and onboard more than 1,200 underprivileged rural students.',
      },
      {
        label: 'Zero-Cost Data Design',
        detail:
          'Structured Cloud Firestore schemas and Firebase Storage buckets for student profiles, daily attendance, and documents while staying within free-tier quotas.',
      },
      {
        label: 'Access Control & Sync',
        detail:
          'Built user authentication with role-based Firestore Security Rules to safeguard sensitive student records, and tuned Flutter sync payloads for budget Android phones.',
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
      'Satellite road maps contain far more background pixels than roads. Working alongside researchers from ISRO, we designed a four-part composite loss (combining BCE, Dice, Tversky, and Focal Loss) and benchmarked U-Net, Residual U-Net, and Attention U-Net across varied terrain.',
    metrics: ['0.976 Accuracy', '0.654 IoU', 'Co-authored with ISRO'],
    skills: ['PyTorch', 'Python'],
    documentUrl: '/documents/ISRO Paper 1 Certficate.pdf',
    documentLabel: 'Presentation Certificate',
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
      'We fine-tuned three open vision-language models—Qwen2-VL, Florence-2, and PaliGemma-2—using QLoRA and LoRA on annotated chart datasets, then compared how well they interpret visual data using ROUGE, BLEU, and BERT scores.',
    metrics: ['Qwen2-VL · Florence-2 · PaliGemma-2', 'QLoRA / LoRA', 'Published in IEEE Xplore'],
    skills: ['LLM/VLM Fine-Tuning (QLoRA)', 'PyTorch', 'Azure'],
  },
  {
    id: 'pub-manuscript',
    title: 'Manuscript in Preparation',
    venue: 'Details withheld pending publication',
    status: 'Manuscript in Preparation',
    authors: ['Neel Sachin Munot'],
    summary:
      'Research manuscript currently in preparation. Specific topic, methodology, and results will be shared once published.',
    metrics: [],
    skills: [],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'proj-aiaas',
    title: 'AI-as-a-Service Platform (AIaaS)',
    subtitle: 'Automated Model Packaging & Kubernetes Deployment Pipeline',
    badge: 'Final Year Project',
    summary:
      'My final-year capstone project: a cloud platform that takes an uploaded ML model, writes its Dockerfile via AutoGen agents, and deploys it to Azure Kubernetes Service in under 10 minutes.',
    architectureHighlights: [
      {
        heading: 'Dual Ingestion Backend (Individual Contribution)',
        detail:
          'Built the FastAPI ingestion endpoints and paired them with FAISS vector storage so the platform could retrieve grounded context from both PDFs and web URLs.',
      },
      {
        heading: 'Agentic Packaging & AKS Rollout',
        detail:
          'Used AutoGen multi-agent workflows to generate Dockerfiles dynamically, containerize uploaded model weights, and ship them to Azure Kubernetes Service in under 10 minutes (87% deployment success rate).',
      },
      {
        heading: 'API Routing & Live Progress',
        detail:
          'Implemented Fastify API routing alongside Server-Sent Events (SSE) and webhooks so users could follow deployment progress in real time.',
      },
      {
        heading: 'Usage Billing',
        detail:
          'Integrated Cashfree Sandbox to meter and bill token consumption across deployed models.',
      },
    ],
    technologies: [
      'FastAPI',
      'FAISS',
      'AutoGen',
      'Docker',
      'Azure AKS',
      'Fastify',
      'SSE',
      'Cashfree Sandbox',
    ],
    skills: [
      'Multi-Agent Workflows (AutoGen)',
      'RAG',
      'Docker',
      'Kubernetes',
      'Azure',
      'Python',
    ],
    links: [],
  },
  {
    id: 'proj-rag',
    title: 'RAG-Based Intelligent Chatbot',
    subtitle: 'Modular Question-Answering Pipeline with LlamaIndex & Gemini',
    badge: 'Live Demo',
    summary:
      'A modular question-answering chatbot built with LlamaIndex, Google Gemini, Python REST APIs, and React so new domain documents can be indexed and queried cleanly.',
    architectureHighlights: [
      {
        heading: 'Vector Indexing & Retrieval',
        detail:
          'Built a modular ingestion and vectorization pipeline in LlamaIndex so domain-specific knowledge bases can be swapped without rewriting the app.',
      },
      {
        heading: 'Frontend & Automated Delivery',
        detail:
          'Connected a React interface to Python REST endpoints and automated builds and deployments through GitHub Actions and Netlify.',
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
      'Early open-source Python automation scripts on GitHub paired with hands-on Google Cloud security lab credentials.',
    architectureHighlights: [
      {
        heading: 'Python Automation Utilities',
        detail:
          'Published standalone Python utilities on GitHub, including a battery-alert desktop script and foundational algorithmic projects.',
      },
      {
        heading: 'GCP Cloud Security Fundamentals',
        detail:
          'Completed practical Google Cloud Security Fundamentals labs verified via Credly.',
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
    skills: ['LLM/VLM Fine-Tuning (QLoRA)', 'RAG'],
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
      'Finished in the top 50 nationwide in the final round of TCS’s annual cybersecurity contest.',
  },
  {
    id: 'ach-sftp',
    title: 'Company-Wide SFTP Security Methodology',
    metric: 'TCS Guideline Review',
    detail:
      'Authored a dedicated SFTP security testing methodology currently under review for inclusion in TCS standard testing guidelines.',
  },
  {
    id: 'ach-decodex',
    title: 'DecodeX 24-Hour Hackathon Finalist',
    metric: 'Feb 2025 · Mumbai',
    detail:
      'Reached the finals and built a working product in 24 hours at N. L. Dalmia Institute of Management Studies and Research.',
  },
  {
    id: 'ach-sih',
    title: '3-Time Smart India Hackathon College Finalist',
    metric: '3 Consecutive Years',
    detail:
      'Selected three years in a row (2nd through 4th year) to represent AISSMS IOIT at India’s national hackathon.',
  },
  {
    id: 'ach-vss',
    title: 'Zero-Cost NGO Rollout',
    metric: '1,200+ Rural Students',
    detail:
      'Transitioned Vidhyarthi Sahayyak Samiti from paper administration to a live Google Play Store app with zero infrastructure spend.',
  },
];

export const leadership: LeadershipItem[] = [
  {
    id: 'lead-ilp',
    role: 'Batch / Group Representative & Cohort Communication Lead',
    organization: 'TCS Initial Learning Program (ILP)',
    period: 'Nov 2025 – Feb 2026',
    detail:
      'Represented my batch and coordinated cohort communications during the four-month Initial Learning Program in Trivandrum.',
  },
  {
    id: 'lead-ieee',
    role: 'Secretary (IEEE Student Branch) & Student Member',
    organization: 'IEEE Student Branch, AISSMS IOIT',
    period: '2024 – 2025',
    detail:
      'Coordinated departmental student branch events, technical seminars, and peer placement mentorship sessions.',
  },
  {
    id: 'lead-cesa',
    role: 'Technical Executive',
    organization: 'CESA (Computer Engineering Student Association), AISSMS IOIT',
    period: '2022 – 2025',
    detail:
      'Helped run technical symposiums, hackathon logistics, and student project allocations across three academic years.',
  },
];

export const education: EducationItem[] = [
  {
    id: 'edu-be',
    degree: 'Bachelor of Engineering (B.E.) in Computer Engineering',
    institution: 'AISSMS Institute of Information Technology (Savitribai Phule Pune University)',
    score: 'CGPA: 8.40 / 10.0',
    period: '2021 – 2025',
    notes: 'Core coursework in Operating Systems, Computer Networks, Databases, Java, and C++.',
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
