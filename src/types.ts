export interface ServiceItem {
  id: string;
  title: string;
  category: 'academic' | 'technical' | 'analysis';
  description: string;
  iconName: string;
  turnaround: string;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  university: string;
  major: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'confidentiality' | 'pricing' | 'quality';
}

export interface UniversityOption {
  id: string;
  nameAr: string;
  city: string;
}

export interface OrderFormState {
  serviceId: string;
  university: string;
  academicLevel: 'bachelor' | 'master' | 'phd' | 'diploma';
  fieldOfStudy: string;
  projectDetails: string;
  deadlineDays: number;
  studentName: string;
  studentPhone: string;
}

export interface AiResearchResponse {
  suggestedTitles?: string[];
  outline?: { title: string; points: string[] }[];
  methodologyRecommendation?: string;
  citationsFormatHint?: string;
  keyKeywords?: string[];
  error?: string;
}
