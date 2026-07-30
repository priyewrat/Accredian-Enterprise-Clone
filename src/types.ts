export interface Program {
  id: string;
  title: string;
  category: 'genai' | 'data' | 'cloud' | 'leadership';
  badge: string;
  duration: string;
  format: string;
  level: string;
  targetAudience: string;
  description: string;
  outcomes: string[];
  modules: string[];
  skills: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  companyLogo?: string;
  content: string;
  impactMetric: string;
  programTaken: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  teamSize: string;
  challenge: string;
  solution: string;
  results: {
    stat: string;
    label: string;
  }[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface LeadFormData {
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  teamSize: string;
  programInterest: string;
  phone: string;
  message: string;
}

export interface SubmittedLead extends LeadFormData {
  id: string;
  createdAt: string;
}
