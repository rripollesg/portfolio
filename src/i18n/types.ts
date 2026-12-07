export type Locale = 'es' | 'en';

export type ResumeItem = {
  title: string;
  period: string;
  place: string;
  file?: string;
  featured?: boolean;
};

export type Job = {
  title: string;
  period: string;
  place: string;
  bullets: string[];
  skills: string[];
};

export type PortfolioProject = {
  filter: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  cover: string;
  gallery: string[];
  demo?: string;
  /** External site / live web URL (kept separate from video demos) */
  web?: string;
  /** phone = mobile screenshot framing; web = full-bleed cover */
  layout?: 'phone' | 'web';
};

export type SkillIcon = {
  href?: string;
  iconClass?: string;
  /** Ruta relativa en public/ para logos SVG/PNG (p. ej. assets/img/skills/cursor.svg) */
  img?: string;
  label?: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    keywords: string;
    lang: string;
    ogImage?: string;
    ogImageAlt?: string;
  };
  profile: {
    name: string;
    shortName: string;
    role: string;
    imageAlt: string;
    /** available = verde; busy = rojo (cuando tenga trabajo) */
    availability: 'available' | 'busy';
    availableLabel: string;
    busyLabel: string;
  };
  social: {
    phone: string;
    email: string;
    linkedin: string;
    teams: string;
    github: string;
    vcard: string;
    vcardQr: string;
  };
  contactCard: {
    openQr: string;
    title: string;
    hint: string;
    download: string;
    close: string;
  };
  nav: {
    home: string;
    about: string;
    resume: string;
    portfolio: string;
    skills: string;
    downloadCv: string;
    cvFile: string;
    switchLangLabel: string;
    switchLangFlag: string;
    switchLangHref: string;
  };
  hero: {
    typedItems: string;
    tagline: string;
    ctaExperience: string;
  };
  about: {
    title: string;
    headline: string;
    experienceLabel: string;
    experienceValue: string;
    locationLabel: string;
    locationValue: string;
    extraLabel: string;
    extras: string[];
    summary: string;
  };
  faq: {
    title: string;
    intro: string;
    items: { question: string; answer: string }[];
  };
  resume: {
    title: string;
    intro: string;
    educationTab: string;
    experienceTab: string;
    educationTitle: string;
    certificatesTitle: string;
    experienceTitle: string;
    viewCertificate: string;
    microsoftGroup: string;
    moreCertificates: string;
    education: ResumeItem[];
    certificates: ResumeItem[];
    microsoft: ResumeItem[];
    jobs: Job[];
  };
  portfolio: {
    title: string;
    filterAll: string;
    filterWeb: string;
    filterApps: string;
    openGallery: string;
    demo: string;
    web: string;
    closeGallery: string;
    projects: PortfolioProject[];
  };
  skills: {
    title: string;
    tabs: { id: string; label: string }[];
    groups: Record<string, SkillIcon[]>;
    languagesTitle: string;
    languages: string[];
  };
  footer: {
    copyright: string;
  };
};
