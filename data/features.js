import { BrainCircuit, Briefcase, LineChart, ScrollText } from "lucide-react";

export const features = [
  {
    icon: <BrainCircuit className="w-10 h-10 mb-4 text-primary" />,
    title: "AI-Powered Interview Simulations",
    description:
      "Practice with AI-generated, role-specific interview questions and receive real-time, personalized feedback.",
  },
  {
    icon: <Briefcase className="w-10 h-10 mb-4 text-primary" />,
    title: "Job-Specific Insights",
    description:
      "Access detailed insights for your desired job roles, including key interview questions and in-demand skills in your industry.",
  },
  {
    icon: <LineChart className="w-10 h-10 mb-4 text-primary" />,
    title: "Progress Tracking & Analytics",
    description:
      "Track your interview performance over time, with detailed analytics and improvement suggestions tailored to your needs.",
  },
  {
    icon: <ScrollText className="w-10 h-10 mb-4 text-primary" />,
    title: "Smart Resume Creation",
    description:
      "Generate ATS-optimized resumes with AI assistance",
  },
];
