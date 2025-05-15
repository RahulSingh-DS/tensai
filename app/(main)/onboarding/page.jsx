import { getUserOnboardingStatus } from "@/actions/user";
import { industries } from "@/data/industries";
import { redirect } from "next/navigation";  // ✅ Correct import for Next.js 13+
import OnboardingForm from "./_components/onboarding-form";

const OnboardingPage = async () => {
  // Check if user is already onboarded
  const { isOnboarded } = await getUserOnboardingStatus();

  if (isOnboarded) {
    redirect("/dashboard"); // ✅ Correct redirect usage with a single argument (URL)
  }

  return <main><OnboardingForm industries={industries} /></main>;
};

export default OnboardingPage;
