export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: 'ML' | 'Web' | 'Research' | 'Healthcare';
  technologies: string[];
  links: {
    github?: string;
    live?: string;
    paper?: string;
  };
  image?: string;
  metrics?: {
    label: string;
    value: string;
  }[];
  fullDescription?: string;
  steps?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string[];
  type: 'internship' | 'fulltime' | 'freelance';
}

export interface Publication {
  id: string;
  title: string;
  description: string;
  link?: string;
  date?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Hackathon {
  id: string;
  name: string;
  organizer: string;
  year: string;
  place?: string;
  achievement: string;
  description: string;
  technologies?: string[];
  links?: {
    project?: string;
    linkedin?: string;
  };
}
