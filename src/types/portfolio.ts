export interface NavLinkItem {
  id: string;
  label: string;
}

export interface SocialLinkItem {
  platform: string;
  label: string;
  url: string;
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'AI & Technology';
  description: string;
  accent?: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  description: string;
  developmentInfo: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  featured?: boolean;
  status: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  image?: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  iconName: 'globe' | 'brain' | 'cpu' | 'code' | 'layers';
}

export interface LegalSection {
  id: 'privacy' | 'security' | 'terms';
  title: string;
  lastUpdated: string;
  paragraphs: string[];
}

export interface PortfolioData {
  personal: {
    fullName: string;
    brandName: string;
    roleHeadline: string;
    greeting: string;
    heroDescription: string;
    education: string;
    institution: string;
    experienceStatus: string;
    profileImage: string;
    profileImageAlt: string;
    availabilityLabel: string;
  };
  navigation: NavLinkItem[];
  about: {
    eyebrow: string;
    heading: string;
    summaryParagraphs: string[];
    highlights: Array<{
      label: string;
      value: string;
    }>;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    categories: Array<'Frontend' | 'Backend' | 'AI & Technology'>;
    items: SkillItem[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: ProjectItem[];
  };
  certificates: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: CertificateItem[];
    upcomingTracks: Array<{
      id: string;
      trackLabel: string;
      title: string;
      description: string;
    }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  industries: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: IndustryItem[];
  };
  educationAndExperience: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    education: {
      status: string;
      degree: string;
      institution: string;
      description: string;
    };
    experience: {
      status: string;
      headline: string;
      description: string;
    };
  };
  resume: {
    eyebrow: string;
    heading: string;
    description: string;
    filePath: string;
    fileName: string;
    highlights: string[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    brandName: string;
    email: string;
    phone: string;
    locationNote: string;
    socialLinks: SocialLinkItem[];
  };
  footer: {
    tagline: string;
    copyrightOwner: string;
    legal: LegalSection[];
  };
}
