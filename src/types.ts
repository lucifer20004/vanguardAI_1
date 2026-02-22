export interface User {
  id: number;
  name: string;
  email: string;
  resume_text?: string;
  skills?: string; // JSON string
  durability_report?: string; // JSON string
  roadmap?: string; // JSON string
  job_alignment?: string; // JSON string
  interview_prep?: string; // JSON string
}

export interface SkillDurability {
  skill: string;
  demandScore: number;
  automationRisk: number;
  trend: string;
  durabilityScore: number;
  category: string;
}

export interface SunriseSunset {
  sunset: { skill: string; explanation: string }[];
  sunrise: { skill: string; explanation: string }[];
}

export interface Roadmap {
  day30: string;
  day60: string;
  day90: string;
}

export interface JobAlignment {
  role: string;
  matchPercentage: number;
  missingSkills: string[];
  suggestedUpgrades: string[];
}

export interface InterviewPrep {
  technical: string[];
  scenario: string[];
  behavioral: string[];
  weakAreaSuggestions: string[];
}

export interface CareerProfile {
  skills: string[];
  experienceLevel: string;
  domain: string;
  weakAreas: string[];
}
