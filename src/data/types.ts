export type EvidenceKind =
  | 'experience'
  | 'research'
  | 'project'
  | 'certification'
  | 'education'
  | 'achievement';

export interface EvidenceLink {
  targetId: string;
  sectionId: string;
  kind: EvidenceKind;
  label: string;
  subtitle: string;
  context: string;
}

export type SkillCategory =
  | 'Cybersecurity'
  | 'AI & LLMs'
  | 'Cloud & Infrastructure'
  | 'Security Frameworks'
  | 'Tools'
  | 'Programming';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  evidence: EvidenceLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  kind: 'Full-Time' | 'Internship' | 'Leadership & Engineering';
  duration: string;
  secondaryDuration?: string;
  location: string;
  summary: string;
  highlights: {
    label: string;
    detail: string;
  }[];
  skills: string[];
  documentUrl?: string;
  documentLabel?: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  venue: string;
  status: 'Accepted — Top 20%' | 'Published — IEEE Xplore' | 'Manuscript in Preparation';
  url?: string;
  documentUrl?: string;
  documentLabel?: string;
  authors: string[];
  summary: string;
  metrics: string[];
  skills: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'github' | 'badge';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  architectureHighlights: {
    heading: string;
    detail: string;
  }[];
  technologies: string[];
  skills: string[];
  links: ProjectLink[];
  subItems?: {
    category: string;
    items: { name: string; url: string }[];
  }[];
}

export interface CertificationItem {
  id: string;
  name: string;
  shortCode: string;
  issuer: string;
  category: 'Security' | 'Cloud' | 'AI';
  dateLabel?: string;
  pdfUrl?: string;
  verifyUrl?: string;
  verifyLabel?: string;
  credentialId?: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  metric: string;
  detail: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  score: string;
  period: string;
  notes?: string;
}

