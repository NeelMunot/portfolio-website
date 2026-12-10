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
          'Lead penetration tests across FinTech web apps, APIs, networks, and LLM-backed chatbots.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'Security Researcher Intern',
        context:
          'Tested commercial FinTech web apps and reported a critical vulnerability exposing sensitive PII of 15,000+ users.',
      },
      {
        targetId: 'ach-hackquest',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'TCS Hackquest Season 9',
        subtitle: 'Top 50 Nationally',
        context:
          'Ranked in the national top 50 during hands-on offensive exploitation and security challenges.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Covers structured penetration testing from reconnaissance and enumeration through exploitation and reporting.',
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
          'Test enterprise LLM and chatbot deployments for prompt injection, guardrail bypasses, and unsafe tool behavior.',
      },
      {
        targetId: 'cert-ccao',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Associate Foundations',
        subtitle: 'Anthropic (CCAO-F)',
        context:
          'Covers LLM capabilities, failure modes, and alignment boundaries in production deployments.',
      },
      {
        targetId: 'cert-ccdv',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Developer Foundations',
        subtitle: 'Anthropic (CCDV-F)',
        context:
          'Covers prompt structure, tool-use boundaries, and evaluating agentic LLM behavior safely.',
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
        subtitle: 'Vulnerability Management',
        context:
          'Map trust boundaries and likely attack paths before running automated scans and manual testing.',
      },
      {
        targetId: 'exp-vss',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Vidhyarthi Sahayyak Samiti (NGO)',
        subtitle: 'Backend & Cloud Architecture Lead',
        context:
          'Evaluated access risks around sensitive student records before writing Firestore RBAC rules.',
      },
      {
        targetId: 'cert-google-cyber',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cybersecurity Professional Certificate',
        subtitle: 'Google',
        context:
          'Trained in asset risk identification, attack surface mapping, and defensive controls.',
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
        subtitle: 'Gemini Enterprise & Reporting',
        context:
          'Use Gemini Enterprise to generate custom test cases, track test coverage, interpret outputs, and build reporting scripts.',
      },
      {
        targetId: 'cert-ccdv',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Developer Foundations',
        subtitle: 'Anthropic (CCDV-F)',
        context:
          'Applies structured prompting and tool calling for reliable automation.',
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
          'Built role-based authentication and Firestore Security Rules protecting records for 1,200+ students.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'Access Control Testing',
        context:
          'Audited FinTech endpoints for broken access control, privilege escalation, and authentication bypasses.',
      },
      {
        targetId: 'cert-gcp-pca',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Professional Cloud Architect',
        subtitle: 'Google Cloud (GCP PCA)',
        context:
          'Covers enterprise IAM design, least-privilege service accounts, and project-level security boundaries.',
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
        subtitle: 'FAISS Dual Ingestion',
        context:
          'Built FAISS-backed retrieval pipelines ingesting both PDFs and web URLs for grounded context.',
      },
      {
        targetId: 'proj-rag',
        sectionId: 'projects',
        kind: 'project',
        label: 'RAG-Based Intelligent Chatbot',
        subtitle: 'LlamaIndex + Gemini',
        context:
          'Built a modular vector store and document retrieval flow powering a React and Python chatbot.',
      },
      {
        targetId: 'cert-ccdv',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Developer Foundations',
        subtitle: 'Anthropic (CCDV-F)',
        context:
          'Covers retrieval grounding, context management, and reducing hallucinations.',
      },
      {
        targetId: 'cert-aws-aif',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'AWS Certified AI Practitioner',
        subtitle: 'Amazon Web Services (AIF)',
        context:
          'Covers choosing between RAG and fine-tuning alongside foundation model evaluation.',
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
          'Fine-tuned Qwen2-VL, Florence-2, and PaliGemma-2 with QLoRA and LoRA on chart interpretation benchmarks.',
      },
      {
        targetId: 'cert-aws-aif',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'AWS Certified AI Practitioner',
        subtitle: 'Amazon Web Services (AIF)',
        context:
          'Covers parameter-efficient model adaptation trade-offs and evaluation metrics.',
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
        subtitle: 'Autonomous AKS Deployment',
        context:
          'Built an AutoGen workflow that writes Dockerfiles, packages uploaded model weights, and deploys to AKS in under 10 minutes (87% success).',
      },
      {
        targetId: 'cert-ccdv',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Claude Certified Developer Foundations',
        subtitle: 'Anthropic (CCDV-F)',
        context:
          'Covers multi-step agent loops and reliable tool handoffs.',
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
          'Trained U-Net, Residual U-Net, and Attention U-Net with a four-part composite loss (0.976 accuracy, 0.654 IoU).',
      },
      {
        targetId: 'pub-vlm',
        sectionId: 'research',
        kind: 'research',
        label: '2025 IEEE InC4 VLM Research Paper',
        subtitle: 'Published in IEEE Xplore',
        context:
          'Ran QLoRA fine-tuning and evaluation pipelines across multimodal vision-language models.',
      },
      {
        targetId: 'exp-automaton',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Automaton AI',
        subtitle: 'Machine Learning Intern',
        context:
          'Worked with core PyTorch training and inference loops on sample vision models before serving them via FastAPI.',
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
          'Covers designing secure, scalable architectures across GCP compute, networking, and IAM.',
      },
      {
        targetId: 'cert-gcp-ace',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Associate Cloud Engineer',
        subtitle: 'Google Cloud (GCP ACE)',
        context:
          'Covers deploying, monitoring, and managing access for workloads on Google Cloud.',
      },
      {
        targetId: 'proj-utilities',
        sectionId: 'projects',
        kind: 'project',
        label: 'Python & Cloud Security Labs',
        subtitle: 'Credly Cloud Security Fundamentals',
        context:
          'Completed hands-on labs in GCP network hardening and IAM posture.',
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
        subtitle: '1,200+ Students · Free Tier',
        context:
          'Designed Firestore collections, Storage buckets, authentication, and RBAC rules for a production hostel app.',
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
          'Automated container builds and deployments of ML microservices to Azure Kubernetes Service.',
      },
      {
        targetId: 'pub-vlm',
        sectionId: 'research',
        kind: 'research',
        label: '2025 IEEE InC4 VLM Research Paper',
        subtitle: 'Published in IEEE Xplore',
        context:
          'Trained and evaluated fine-tuned vision-language models using Azure compute alongside Kaggle.',
      },
      {
        targetId: 'cert-az900',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Microsoft Certified: Azure Fundamentals',
        subtitle: 'Microsoft (AZ-900)',
        context:
          'Covers core Azure compute, networking, identity, and governance services.',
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
          'Automated Dockerfile generation and containerization of uploaded ML model weights before AKS deployment.',
      },
      {
        targetId: 'exp-automaton',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Automaton AI',
        subtitle: 'Machine Learning Intern',
        context:
          'Containerized FastAPI-wrapped vision models with Docker for reproducible local inference runs.',
      },
      {
        targetId: 'cert-gcp-ace',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Associate Cloud Engineer',
        subtitle: 'Google Cloud (GCP ACE)',
        context:
          'Covers container packaging, registry workflows, and running containerized workloads.',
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
          'Orchestrated automated microservice deployments onto Azure Kubernetes Service clusters.',
      },
      {
        targetId: 'cert-gcp-pca',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Professional Cloud Architect',
        subtitle: 'Google Cloud (GCP PCA)',
        context:
          'Covers cluster architecture, autoscaling policies, and Kubernetes workload isolation.',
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
          'Automated container builds and streamed deployment progress via SSE and webhooks.',
      },
      {
        targetId: 'proj-rag',
        sectionId: 'projects',
        kind: 'project',
        label: 'RAG-Based Intelligent Chatbot',
        subtitle: 'GitHub Actions & Netlify',
        context:
          'Automated build checks and production deployments through GitHub Actions.',
      },
      {
        targetId: 'cert-gcp-pca',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Professional Cloud Architect',
        subtitle: 'Google Cloud (GCP PCA)',
        context:
          'Covers CI/CD pipeline security, artifact verification, and staged rollouts.',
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
        subtitle: 'Web & API VAPT',
        context:
          'Follow OWASP Web Security Testing Guide controls across enterprise web and API assessments.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'FinTech Audits',
        context:
          'Used structured testing checklists for authentication, session handling, and authorization flaws.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Reinforced repeatable web vulnerability testing and reporting standards.',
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
        subtitle: 'Web, API & LLM Testing',
        context:
          'Assess web apps, APIs, and chatbot interfaces against OWASP Web, API, and LLM Top 10 risks.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'Security Researcher Intern',
        context:
          'Uncovered broken access control and sensitive PII exposure across live FinTech endpoints.',
      },
      {
        targetId: 'cert-google-cyber',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cybersecurity Professional Certificate',
        subtitle: 'Google',
        context:
          'Covers common vulnerability classes and practical remediation controls.',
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
          'Review network and server configurations against CIS hardening baselines.',
      },
      {
        targetId: 'ach-sftp',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'Company-Wide SFTP Security Methodology',
        subtitle: 'TCS Guideline Review',
        context:
          'Built a standardized SFTP server security checklist aligned with configuration baselines.',
      },
      {
        targetId: 'cert-gcp-pca',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cloud Professional Cloud Architect',
        subtitle: 'Google Cloud (GCP PCA)',
        context:
          'Applies CIS cloud benchmarks for IAM, logging, VPC networking, and workload isolation.',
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
        subtitle: 'Manual Web & API Testing',
        context:
          'Intercept, fuzz, and manually exploit web application, API, and LLM endpoint vulnerabilities.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'FinTech PII Discovery',
        context:
          'Used Burp Suite to identify broken access controls exposing sensitive PII of 15,000+ users.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Practiced proxy interception, parameter manipulation, and web exploitation labs.',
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
        subtitle: 'Vulnerability Scanning',
        context:
          'Run automated Nessus scans across infrastructure and manually verify reported findings to filter false positives.',
      },
      {
        targetId: 'ach-sftp',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'Company-Wide SFTP Security Methodology',
        subtitle: 'Standardized Testing',
        context:
          'Paired automated scanner checks with manual SFTP cipher, auth, and chroot verification.',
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
          'Map exposed hosts, services, and NSE findings during internal and external network assessments.',
      },
      {
        targetId: 'exp-darknone',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Darknone Global Private Limited',
        subtitle: 'Attack Surface Mapping',
        context:
          'Enumerated open FinTech ports and service versions during reconnaissance.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Covers port scanning techniques, service fingerprinting, and NSE scripts.',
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
          'Confirm whether discovered network and service weaknesses are genuinely exploitable.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Covers exploit module usage, payload handling, and controlled post-exploitation.',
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
        subtitle: 'Template Scanning',
        context:
          'Run fast CVE and misconfiguration sweeps across large web and API surfaces.',
      },
      {
        targetId: 'ach-hackquest',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'TCS Hackquest Season 9',
        subtitle: 'Top 50 Nationally',
        context:
          'Used for quick endpoint triage during timed security challenges.',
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
          'Mapped subdomains and publicly exposed assets prior to active testing.',
      },
      {
        targetId: 'cert-ceh',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Certified Ethical Hacker (CEH) v12',
        subtitle: 'EC-Council',
        context:
          'Covers modular passive reconnaissance workflows.',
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
          'Inspect API collections, replay auth tokens, and probe business-logic and IDOR flaws.',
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
        subtitle: 'Traffic Inspection',
        context:
          'Inspect packet captures during network assessments to verify protocol-level flaws.',
      },
      {
        targetId: 'cert-google-cyber',
        sectionId: 'certifications',
        kind: 'certification',
        label: 'Google Cybersecurity Professional Certificate',
        subtitle: 'Google',
        context:
          'Analyzed packet captures and anomalous network traffic during security labs.',
      },
      {
        targetId: 'edu-be',
        sectionId: 'achievements',
        kind: 'education',
        label: 'B.E. Computer Engineering',
        subtitle: 'AISSMS IOIT (SPPU)',
        context:
          'Used packet inspection to study TCP/IP, DNS, and application-layer protocols.',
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
          'Confirm and safely demonstrate SQL injection impact across web and API parameters.',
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
        subtitle: 'Fuzzing & Discovery',
        context:
          'Discover hidden directories, endpoints, and parameter anomalies during web assessments.',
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
        subtitle: 'VAPT & Reporting Scripts',
        context:
          'Write automation scripts for GenAI test generation, output parsing, and VAPT reporting.',
      },
      {
        targetId: 'proj-aiaas',
        sectionId: 'projects',
        kind: 'project',
        label: 'AI-as-a-Service Platform (AIaaS)',
        subtitle: 'FastAPI, FAISS & AutoGen',
        context:
          'Built the FastAPI ingestion backend, FAISS retrieval pipeline, and AutoGen orchestration.',
      },
      {
        targetId: 'pub-deepglobe',
        sectionId: 'research',
        kind: 'research',
        label: 'ICAIN 2026 Springer LNNS Paper',
        subtitle: 'Accepted — Top 20% (with ISRO)',
        context:
          'Built PyTorch training pipelines and the four-part composite loss for road segmentation.',
      },
      {
        targetId: 'exp-automaton',
        sectionId: 'experience',
        kind: 'experience',
        label: 'Automaton AI',
        subtitle: 'Machine Learning Intern',
        context:
          'Ran PyTorch training/inference workflows and exposed sample vision models via FastAPI.',
      },
      {
        targetId: 'proj-rag',
        sectionId: 'projects',
        kind: 'project',
        label: 'RAG-Based Intelligent Chatbot',
        subtitle: 'LlamaIndex REST Backend',
        context:
          'Built Python REST endpoints powering document indexing and Gemini-backed answers.',
      },
      {
        targetId: 'proj-utilities',
        sectionId: 'projects',
        kind: 'project',
        label: 'Python Utilities & Cloud Security Labs',
        subtitle: 'Open-Source Utilities',
        context:
          'Published standalone Python automation scripts on GitHub.',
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
        subtitle: 'Tool Chaining',
        context:
          'Chain CLI security scanners, parse logs, and automate Linux enumeration steps.',
      },
      {
        targetId: 'ach-sftp',
        sectionId: 'achievements',
        kind: 'achievement',
        label: 'Company-Wide SFTP Security Methodology',
        subtitle: 'Verification Scripts',
        context:
          'Scripted repeatable SSH/SFTP cipher, permission, and configuration checks.',
      },
      {
        targetId: 'edu-be',
        sectionId: 'achievements',
        kind: 'education',
        label: 'B.E. Computer Engineering',
        subtitle: 'AISSMS IOIT (SPPU)',
        context:
          'Built shell scripting and Linux administration fundamentals in OS coursework.',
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
          'Applied object-oriented design and data structures throughout engineering coursework.',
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
          'Practiced core algorithms, memory management, and problem solving in C++.',
      },
    ],
  },
];

export const skillMap = new Map<string, SkillItem>(skills.map((s) => [s.name, s]));
