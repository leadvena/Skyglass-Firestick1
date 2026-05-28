export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatarSeed: string;
  date: string;
}

export interface AppLogo {
  name: string;
  color: string;
  borderColor: string;
}

export interface ShowcaseFeature {
  title: string;
  description: string;
  icon: string;
}
