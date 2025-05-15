import React from 'react';
import { redirect } from 'next/navigation';
import { getUserOnboardingStatus } from "@/actions/user";
import { getIndustryInsights } from '@/actions/dashboard';
import DashboardView from "./_components/dashboard-view";

const IndustryInsightsPage = async () => {
  const { isOnboarded, industry } = await getUserOnboardingStatus(); // Make sure `industry` is fetched here
  if (!isOnboarded) {
    redirect("/onboarding");
  }

  if (!industry) {
    // Handle the case where industry data is missing, maybe show a message or redirect
    return <div>Industry data is missing. Please update your profile.</div>;
  }

  const insights = await getIndustryInsights(industry); // Pass the industry to get insights

  return (
    <div className='container mx-auto'>
      <DashboardView insights={insights} />
    </div>
  );
};

export default IndustryInsightsPage;
