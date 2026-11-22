import type { SkillCategory, SkillItem } from './types';

export const skillCategories: SkillCategory[] = [
  'Cybersecurity',
  'AI & LLMs',
  'Cloud & Infrastructure',
  'Security Frameworks',
  'Tools',
  'Programming',
];

export const skills: SkillItem[] = [
  // Cybersecurity
  {
    name: 'VAPT (Web, API, LLM)',
    category: 'Cybersecurity',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Information Security Engineer',
        context:
          'Lead VAPT across FinTech Web APIs, internal/external network infrastructure, and generative AI interfaces (LLMs & Chatbots).',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'Security Researcher Intern',
        context:
          'Conducted commercial Web App VAPT for FinTech clients, discovering a critical vulnerability exposing PII of 15,000+ users.',
      },
      {
        targetId: 'ach-hackquest',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'TCS Hackquest Season 9',
        subtitle: 'Top 50 Nationally',
        context:
          'Applied hands-on offensive exploitation and vulnerability analysis under competitive national CTF-style assessment conditions.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Formalized penetration testing methodology across reconnaissance, enumeration, web exploitation, and post-exploitation.',
      },
    ],
  },
  {
    name: 'AI Red-Teaming',
    category: 'Cybersecurity',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Offensive AI Security',
        context:
          'Perform prompt injection, guardrail bypass, and adversarial testing across production LLMs and enterprise chatbot interfaces.',
      },
      {
        targetId: 'cert-ccao',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Associate Foundations',
        subtitle: 'Anthropic (CCAO-F)',
        context:
          'Grounded understanding of LLM capabilities, failure modes, alignment boundaries, and safe model deployment.',
      },
      {
        targetId: 'cert-ccdv',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Developer Foundations',
        subtitle: 'Anthropic (CCDV-F)',
        context:
          'Applied prompt engineering, tool-use security boundaries, and structured evaluation of agentic LLM behavior.',
      },
    ],
  },
  {
    name: 'Threat Modeling',
    category: 'Cybersecurity',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Vulnerability Management Lifecycle',
        context:
          'Execute threat modeling prior to automated/manual testing to prioritize high-impact attack paths and business risk.',
      },
      {
        targetId: 'exp-vss',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Vidhyarthi Sahayyak Samiti (NGO)',
        subtitle: 'Backend & Cloud Architecture Lead',
        context:
          'Modeled data access threats for sensitive student socio-economic records before designing Firestore RBAC Security Rules.',
      },
      {
        targetId: 'cert-google-cyber',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cybersecurity Professional Certificate',
        subtitle: 'Google',
        context:
          'Trained in asset risk identification, attack surface analysis, and defensive security controls.',
      },
    ],
  },
  {
    name: 'GenAI Test Case Automation',
    category: 'Cybersecurity',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Offensive Workflow Automation',
        context:
          'Integrate generative AI models to synthesize targeted VAPT test cases, triage attack outputs, and automate reporting scripts.',
      },
      {
        targetId: 'cert-ccdv',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Developer Foundations',
        subtitle: 'Anthropic (CCDV-F)',
        context:
          'Applied structured LLM prompting and tool-calling patterns for reliable workflow automation.',
      },
    ],
  },
  {
    name: 'RBAC & Access Control',
    category: 'Cybersecurity',
    evidence: [
      {
        targetId: 'exp-vss',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Vidhyarthi Sahayyak Samiti (NGO)',
        subtitle: 'Firestore Security Rules',
        context:
          'Engineered authentication and granular Firestore RBAC rules safeguarding records for 1,200+ rural students.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'Broken Access Control Audits',
        context:
          'Tested FinTech applications for authorization flaws, authentication bypasses, and horizontal/vertical privilege escalation.',
      },
      {
        targetId: 'cert-gcp-pca',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Professional Cloud Architect',
        subtitle: 'Google Cloud (GCP PCA)',
        context:
          'Validated enterprise IAM design, least-privilege service accounts, and multi-project security boundaries.',
      },
    ],
  },

  // AI & LLMs
  {
    name: 'RAG',
    category: 'AI & LLMs',
    evidence: [
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'FAISS Dual-Ingestion Pipeline',
        context:
          'Integrated FAISS vector databases with dual PDF parsing and dynamic web scraping pipelines for grounded retrieval.',
      },
      {
        targetId: 'proj-rag',
        sectionId: 'projects',
        kind: 'project',
        label: 'RAG-Based Intelligent Chatbot',
        subtitle: 'LlamaIndex + Google Gemini',
        context:
          'Built a modular vector store and Retrieval-Augmented Generation architecture deployed with React.js and Python APIs.',
      },
      {
        targetId: 'cert-ccdv',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Developer Foundations',
        subtitle: 'Anthropic (CCDV-F)',
        context:
          'Validated retrieval grounding, context management, and hallucination-mitigation patterns.',
      },
    ],
  },
  {
    name: 'LLM/VLM Fine-Tuning (QLoRA)',
    category: 'AI & LLMs',
    evidence: [
      {
        targetId: 'pub-vlm',
        sectionId: 'research',
        kind: 'research',
        label: '2025 IEEE InC4 VLM Research Paper',
        subtitle: 'Published in IEEE Xplore',
        context:
          'Fine-tuned Qwen2-VL, Florence-2, and PaliGemma-2 using QLoRA/LoRA on chart datasets and evaluated with ROUGE, BLEU, and BERT scores.',
      },
      {
        targetId: 'cert-aws-aif',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'AWS Certified AI Practitioner',
        subtitle: 'Amazon Web Services (AIF)',
        context:
          'Validated foundation model adaptation trade-offs, fine-tuning vs. RAG selection, and evaluation metrics.',
      },
    ],
  },
  {
    name: 'Multi-Agent Workflows (AutoGen)',
    category: 'AI & LLMs',
    evidence: [
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'Autonomous Containerization & AKS',
        context:
          'Orchestrated AutoGen + Gemini 1.5 Flash agents to dynamically synthesize Dockerfiles and deploy model weights to AKS (<10 min, 87% success).',
      },
      {
        targetId: 'cert-ccdv',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Developer Foundations',
        subtitle: 'Anthropic (CCDV-F)',
        context:
          'Designed multi-step agentic tool loops and deterministic state handoffs.',
      },
    ],
  },
  {
    name: 'PyTorch',
    category: 'AI & LLMs',
    evidence: [
      {
        targetId: 'pub-deepglobe',
        sectionId: 'research',
        kind: 'research',
        label: 'ICAIN 2026 Springer LNNS Paper',
        subtitle: 'Accepted — Top 20% (with ISRO)',
        context:
          'Trained U-Net, Residual U-Net, and Attention U-Net with a custom 4-part composite loss (0.976 accuracy, 0.654 IoU).',
      },
      {
        targetId: 'pub-vlm',
        sectionId: 'research',
        kind: 'research',
        label: '2025 IEEE InC4 VLM Research Paper',
        subtitle: 'Published in IEEE Xplore',
        context:
          'Executed QLoRA/LoRA fine-tuning and evaluation pipelines across multimodal Vision-Language Models.',
      },
      {
        targetId: 'exp-automaton',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Automaton AI',
        subtitle: 'Machine Learning Intern',
        context:
          'Implemented and benchmarked deep learning pipelines and GAN architectures on real-world datasets.',
      },
    ],
  },
  {
    name: 'Machine Learning & GANs',
    category: 'AI & LLMs',
    evidence: [
      {
        targetId: 'exp-automaton',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Automaton AI',
        subtitle: 'Machine Learning Intern',
        context:
          'Analyzed theoretical foundations of Generative Adversarial Networks (GANs) and implemented core ML pipelines.',
      },
      {
        targetId: 'pub-overture',
        sectionId: 'research',
        kind: 'research',
        label: 'Sentinel-2 Super-Resolution Dataset',
        subtitle: 'Manuscript in Preparation',
        context:
          'Curated a 120+ GB, 10-band super-resolved (1m) Sentinel-2 dataset paired with Overture Maps vector road masks.',
      },
      {
        targetId: 'cert-aws-aif',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'AWS Certified AI Practitioner',
        subtitle: 'Amazon Web Services (AIF)',
        context:
          'Certified across supervised/unsupervised ML fundamentals, generative AI, and responsible AI practices.',
      },
    ],
  },

  // Cloud & Infrastructure
  {
    name: 'GCP',
    category: 'Cloud & Infrastructure',
    evidence: [
      {
        targetId: 'cert-gcp-pca',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Professional Cloud Architect',
        subtitle: 'Google Cloud (GCP PCA)',
        context:
          'Designed secure, scalable, and compliant cloud architectures across GCP compute, networking, and IAM.',
      },
      {
        targetId: 'cert-gcp-ace',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Associate Cloud Engineer',
        subtitle: 'Google Cloud (GCP ACE)',
        context:
          'Verified hands-on deployment, monitoring, and access management on Google Cloud Platform.',
      },
      {
        targetId: 'proj-utilities',
        sectionId: 'projects',
        kind: 'project',
        label: 'Python & Cloud Security Labs',
        subtitle: 'Credly Cloud Security Fundamentals',
        context:
          'Completed practical GCP network hardening, compute load balancing, and cloud security labs.',
      },
    ],
  },
  {
    name: 'GCP Firebase',
    category: 'Cloud & Infrastructure',
    evidence: [
      {
        targetId: 'exp-vss',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Vidhyarthi Sahayyak Samiti (NGO)',
        subtitle: '1,200+ Users · Zero Infra Spend',
        context:
          'Designed Cloud Firestore schemas, Firebase Storage buckets, Auth, and RBAC Security Rules for production NGO operations.',
      },
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'Resilient Subscription Fallback',
        context:
          'Integrated Firestore as the durable fallback persistence layer alongside Redis token/subscription caching.',
      },
    ],
  },
  {
    name: 'Azure',
    category: 'Cloud & Infrastructure',
    evidence: [
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'Azure Kubernetes Service (AKS)',
        context:
          'Automated containerization and deployment of model microservices directly to Azure Kubernetes Service.',
      },
      {
        targetId: 'pub-vlm',
        sectionId: 'research',
        kind: 'research',
        label: '2025 IEEE InC4 VLM Research Paper',
        subtitle: 'Published in IEEE Xplore',
        context:
          'Trained and evaluated fine-tuned Vision-Language Models using Azure GPU compute infrastructure.',
      },
      {
        targetId: 'cert-az900',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Microsoft Certified: Azure Fundamentals',
        subtitle: 'Microsoft (AZ-900)',
        context:
          'Validated Azure compute, networking, identity, and cloud security governance concepts.',
      },
    ],
  },
  {
    name: 'Docker',
    category: 'Cloud & Infrastructure',
    evidence: [
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'Dynamic Dockerfile Synthesis',
        context:
          'Built agentic pipelines that generate Dockerfiles dynamically, containerize uploaded ML weights, and handle HA container failover.',
      },
      {
        targetId: 'cert-gcp-ace',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Associate Cloud Engineer',
        subtitle: 'Google Cloud (GCP ACE)',
        context:
          'Validated container packaging, Artifact Registry workflows, and containerized workload deployment.',
      },
    ],
  },
  {
    name: 'Kubernetes',
    category: 'Cloud & Infrastructure',
    evidence: [
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'Azure Kubernetes Service (AKS)',
        context:
          'Orchestrated automated microservice rollouts and emergency cloud-credit failover across AKS clusters.',
      },
      {
        targetId: 'cert-gcp-pca',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Professional Cloud Architect',
        subtitle: 'Google Cloud (GCP PCA)',
        context:
          'Architected resilient container orchestration topologies, autoscaling policies, and cluster security controls.',
      },
    ],
  },
  {
    name: 'CI/CD',
    category: 'Cloud & Infrastructure',
    evidence: [
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'Automated Build & Rollout',
        context:
          'Streamlined automated container builds, SSE deployment telemetry, and webhook-driven release workflows.',
      },
      {
        targetId: 'proj-rag',
        sectionId: 'projects',
        kind: 'project',
        label: 'RAG-Based Intelligent Chatbot',
        subtitle: 'GitHub Actions & Netlify',
        context:
          'Automated build, validation, and production deployment pipelines via GitHub Actions.',
      },
      {
        targetId: 'cert-gcp-pca',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Professional Cloud Architect',
        subtitle: 'Google Cloud (GCP PCA)',
        context:
          'Applied DevSecOps CI/CD pipeline design, artifact verification, and zero-downtime rollout patterns.',
      },
    ],
  },

  // Security Frameworks
  {
    name: 'OWASP WSTG',
    category: 'Security Frameworks',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Enterprise Web & API VAPT',
        context:
          'Execute structured web application assessments adhering strictly to OWASP Web Security Testing Guide controls.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'FinTech Application Audits',
        context:
          'Followed systematic WSTG checklists for session management, authentication, and authorization testing.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Reinforced structured web vulnerability verification and standardized reporting workflows.',
      },
    ],
  },
  {
    name: 'OWASP Web/API/LLM Top 10',
    category: 'Security Frameworks',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Web, API & LLM Security Testing',
        context:
          'Test FinTech APIs and GenAI chatbots against OWASP Web, API Security, and LLM Top 10 risk categories.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'Security Researcher Intern',
        context:
          'Identified broken access control and sensitive PII exposure across live commercial FinTech endpoints.',
      },
      {
        targetId: 'cert-google-cyber',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cybersecurity Professional Certificate',
        subtitle: 'Google',
        context:
          'Established foundational vulnerability classification and OWASP mitigation patterns.',
      },
    ],
  },
  {
    name: 'CIS Benchmark',
    category: 'Security Frameworks',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Infrastructure Hardening',
        context:
          'Assess internal/external network and server configurations against CIS hardening benchmarks.',
      },
      {
        targetId: 'ach-sftp',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'Enterprise SFTP Security Methodology',
        subtitle: 'TCS Standard Guidelines Review',
        context:
          'Engineered a standardized SFTP server security checklist aligned with industry configuration baselines.',
      },
      {
        targetId: 'cert-gcp-pca',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Professional Cloud Architect',
        subtitle: 'Google Cloud (GCP PCA)',
        context:
          'Applied CIS Foundation Benchmarks for cloud IAM, logging, VPC networking, and workload isolation.',
      },
    ],
  },

  // Tools
  {
    name: 'Burp Suite',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Manual API & Web Exploitation',
        context:
          'Intercept, fuzz, and manually exploit Web API, session, and LLM gateway vulnerabilities.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'FinTech PII Discovery',
        context:
          'Used Burp Suite Repeater/Intruder to uncover broken access controls exposing 15,000+ user PII records.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Completed practical proxy interception, parameter tampering, and web vulnerability labs.',
      },
    ],
  },
  {
    name: 'Nessus',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Vulnerability Management',
        context:
          'Run credentialed/uncredentialed Nessus scans across enterprise infrastructure, validating findings manually.',
      },
      {
        targetId: 'ach-sftp',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'Enterprise SFTP Security Methodology',
        subtitle: 'Standardized Testing',
        context:
          'Combined automated scanner baselines with manual SFTP cipher, auth, and chroot verification.',
      },
    ],
  },
  {
    name: 'Nmap',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Network Enumeration',
        context:
          'Perform host discovery, service fingerprinting, and NSE script enumeration on internal and external networks.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'Attack Surface Mapping',
        context:
          'Mapped exposed FinTech ports and service versions during reconnaissance.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Mastered stealth scanning, firewall evasion flags, and NSE vulnerability scripts.',
      },
    ],
  },
  {
    name: 'Metasploit',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Exploit Validation',
        context:
          'Validate exploitability and business impact of network and service vulnerabilities during manual VAPT.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Trained in exploit module selection, payload delivery, and controlled post-exploitation.',
      },
    ],
  },
  {
    name: 'Nuclei',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Template-Driven Testing',
        context:
          'Execute fast CVE, misconfiguration, and exposed-endpoint sweeps across large web and API attack surfaces.',
      },
      {
        targetId: 'ach-hackquest',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'TCS Hackquest Season 9',
        subtitle: 'Top 50 Nationally',
        context:
          'Accelerated rapid endpoint triage and misconfiguration discovery during timed security competitions.',
      },
    ],
  },
  {
    name: 'Recon-ng',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'OSINT & Reconnaissance',
        context:
          'Automated passive reconnaissance, subdomain discovery, and exposed asset correlation for FinTech audits.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Applied modular OSINT reconnaissance workflows prior to active engagement.',
      },
    ],
  },
  {
    name: 'Postman',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'API Security Testing',
        context:
          'Inspect REST/GraphQL collections, replay auth tokens, and probe business-logic & IDOR flaws in FinTech APIs.',
      },
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'FastAPI & Fastify Testing',
        context:
          'Validated high-throughput FastAPI ingestion routes, Fastify API gateway endpoints, and SSE event flows.',
      },
    ],
  },
  {
    name: 'Wireshark',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Enterprise Traffic Inspection',
        context:
          'Inspect network packets and protocol exchanges during internal/external infrastructure VAPT to validate complex security flaws.',
      },
      {
        targetId: 'cert-google-cyber',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cybersecurity Professional Certificate',
        subtitle: 'Google',
        context:
          'Analyzed packet captures, TLS/HTTP anomalies, and suspicious network flows during incident response labs.',
      },
      {
        targetId: 'edu-be',
        sectionId: 'achievements',
        kind: 'education',
        label: 'B.E. Computer Engineering',
        subtitle: 'AISSMS IOIT (SPPU)',
        context:
          'Used packet inspection to debug TCP/IP, DNS, and application-layer protocol behavior in Computer Networks.',
      },
    ],
  },
  {
    name: 'SQLmap',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Injection Testing',
        context:
          'Validate and exploit SQL injection vectors across enterprise web applications and FinTech API parameters.',
      },
    ],
  },
  {
    name: 'Ffuf & Dirbuster',
    category: 'Tools',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Fuzzing & Content Discovery',
        context:
          'Execute directory brute-forcing, endpoint discovery, and parameter fuzzing across web and API targets.',
      },
    ],
  },

  // Programming
  {
    name: 'Python',
    category: 'Programming',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Automated VAPT & GenAI Scripting',
        context:
          'Built Python automation scripts for GenAI test-case generation, exploit output parsing, and VAPT reporting.',
      },
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'FastAPI, FAISS & AutoGen',
        context:
          'Developed high-throughput FastAPI ingestion services, FAISS retrieval, and AutoGen orchestration in Python.',
      },
      {
        targetId: 'pub-deepglobe',
        sectionId: 'research',
        kind: 'research',
        label: 'ICAIN 2026 Springer LNNS Paper',
        subtitle: 'Accepted — Top 20% (with ISRO)',
        context:
          'Engineered PyTorch training pipelines and custom composite loss functions for satellite road segmentation.',
      },
      {
        targetId: 'exp-automaton',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Automaton AI',
        subtitle: 'Machine Learning Intern',
        context:
          'Implemented core machine learning algorithms and GAN evaluation pipelines in Python.',
      },
      {
        targetId: 'proj-rag',
        sectionId: 'projects',
        kind: 'project',
        label: 'RAG-Based Intelligent Chatbot',
        subtitle: 'LlamaIndex REST Backend',
        context:
          'Built Python REST APIs powering vector indexing and Gemini-backed retrieval.',
      },
      {
        targetId: 'proj-utilities',
        sectionId: 'projects',
        kind: 'project',
        label: 'Python Utilities & Cloud Security Labs',
        subtitle: 'Open-Source Utilities',
        context:
          'Published standalone Python automation utilities on GitHub.',
      },
    ],
  },
  {
    name: 'Bash/Shell Scripting',
    category: 'Programming',
    evidence: [
      {
        targetId: 'exp-tcs',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Tata Consultancy Services (TCS)',
        subtitle: 'Recon & Scanner Chaining',
        context:
          'Automated CLI security tool pipelines, log triage, and network enumeration tasks in Linux shells.',
      },
      {
        targetId: 'ach-sftp',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'Enterprise SFTP Security Methodology',
        subtitle: 'Server Verification Scripts',
        context:
          'Scripted reproducible SSH/SFTP cipher, permission, and hardening checks.',
      },
      {
        targetId: 'edu-be',
        sectionId: 'achievements',
        kind: 'education',
        label: 'B.E. Computer Engineering',
        subtitle: 'AISSMS IOIT (SPPU)',
        context:
          'Developed Linux systems administration and shell automation skills across OS and Systems lab coursework.',
      },
    ],
  },
  {
    name: 'Java',
    category: 'Programming',
    evidence: [
      {
        targetId: 'edu-be',
        sectionId: 'achievements',
        kind: 'education',
        label: 'B.E. Computer Engineering',
        subtitle: 'AISSMS IOIT (SPPU · CGPA 8.40)',
        context:
          'Applied object-oriented architecture, concurrency, and data structures in core engineering coursework.',
      },
    ],
  },
  {
    name: 'C++',
    category: 'Programming',
    evidence: [
      {
        targetId: 'edu-be',
        sectionId: 'achievements',
        kind: 'education',
        label: 'B.E. Computer Engineering',
        subtitle: 'AISSMS IOIT (SPPU · CGPA 8.40)',
        context:
          'Implemented low-level algorithms, memory management, and competitive problem solving in C++.',
      },
    ],
  },
];

export const skillMap = new Map<string, SkillItem>(skills.map((s) => [s.name, s]));

