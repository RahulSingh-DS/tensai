import { UserPlus, FileEdit, Users, LineChart } from "lucide-react";

export const howItWorks = [
  {
    title: "Personalized Onboarding",
    description: "Provide your industry details and career goals to receive tailored career advice.",
    icon: <UserPlus className="w-8 h-8 text-primary" />,
  },
  {
    title: "Smart Document Creation",
    description: "Generate ATS-optimized resumes and customized cover letters with AI assistance.",
    icon: <FileEdit className="w-8 h-8 text-primary" />,
  },
  {
    title: "AI-Interview Practice",
    description: "Practice role-specific mock interviews and receive AI-powered feedback for improvement.",
    icon: <Users className="w-8 h-8 text-primary" />,
  },
  {
    title: "Track Your Career Growth",
    description: "Monitor your progress with analytics, track your interview performance and get actionable feedback.",
    icon: <LineChart className="w-8 h-8 text-primary" />,
  },
];
