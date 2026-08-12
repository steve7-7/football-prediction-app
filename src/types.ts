export type Plan = "free" | "premium";

export interface User {
  name: string;
  email: string;
  plan: Plan;
  joinedAt: string;
  telegramHandle?: string;
  phone?: string;
  emailAlerts?: boolean;
  valueBetAlerts?: boolean;
}

export type Tip = "1" | "X" | "2" | "Over 2.5" | "Under 2.5" | "BTTS Yes" | "BTTS No";

export interface Prediction {
  id: string;
  league: string;
  leagueFlag: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  kickoff: string; // ISO date
  tip: Tip;
  confidence: number; // 0-100
  odds: number;
  analysis: string;
  premium: boolean;
  homeProb: number;
  drawProb: number;
  awayProb: number;
  status: "upcoming" | "won" | "lost";
  score?: string; // Final score for past results
  scoreProb?: string; // Correct score AI estimate
}

export interface SlideItem {
  id: string;
  tag: string;
  title: string;
  match: string;
  odds: number;
  tip: Tip;
  confidence: number;
  bgGradient: string;
  description: string;
  premiumOnly?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
