"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { generateAIInsights } from "./dashboard";

// Small helper to sanitize enums properly
function sanitizeDemandLevel(level) {
  const allowed = ["LOW", "MEDIUM", "HIGH"];
  return allowed.includes(level?.toUpperCase()) ? level.toUpperCase() : "MEDIUM";
}

function sanitizeMarketOutlook(outlook) {
  const allowed = ["POSITIVE", "NEUTRAL", "NEGATIVE"];
  return allowed.includes(outlook?.toUpperCase()) ? outlook.toUpperCase() : "NEUTRAL";
}

// Update User Data
export async function updateUser(data) {
  const { userId } = await auth();
  if (!userId) throw new Error("🛑 Hold up! You ain't logged in, fam. Login first, then we talk 😤");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });
  if (!user) throw new Error("🤨 Who dis? Can't find you in the system. You ghostin' us?");

  try {
    const result = await db.$transaction(async (tx) => {
      let industryInsight = await tx.industryInsight.findUnique({
        where: { industry: data.industry },
      });

      if (!industryInsight) {
        const insights = await generateAIInsights(data.industry);

        const demandLevel = sanitizeDemandLevel(insights.demandLevel);
        const marketOutlook = sanitizeMarketOutlook(insights.marketOutlook);

        console.log("Creating new industry insight...");
        console.log("Demand Level:", demandLevel);
        console.log("Market Outlook:", marketOutlook);

        industryInsight = await tx.industryInsight.create({
          data: {
            industry: data.industry,
            salaryRanges: insights.salaryRanges,
            growthRate: insights.growthRate,
            demandLevel,
            topSkills: insights.topSkills,
            marketOutlook,
            keyTrends: insights.keyTrends,
            recommendedSkills: insights.recommendedSkills,
            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days later
          },
        });
      } 
      // Optional: if you want to update existing insight too
      // else if (data.updateInsights) {
      //   const updatedInsights = await generateAIInsights(data.industry);
      //   await tx.industryInsight.update({
      //     where: { id: industryInsight.id },
      //     data: {
      //       salaryRanges: updatedInsights.salaryRanges,
      //       growthRate: updatedInsights.growthRate,
      //       demandLevel: sanitizeDemandLevel(updatedInsights.demandLevel),
      //       topSkills: updatedInsights.topSkills,
      //       marketOutlook: sanitizeMarketOutlook(updatedInsights.marketOutlook),
      //       keyTrends: updatedInsights.keyTrends,
      //       recommendedSkills: updatedInsights.recommendedSkills,
      //       lastUpdated: new Date(),
      //       nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      //     },
      //   });
      // }

      const updateUser = await tx.user.update({
        where: { id: user.id },
        data: {
          industry: data.industry,
          experience: data.experience,
          bio: data.bio,
          skills: data.skills,
        },
      });

      return { updateUser, industryInsight };
    }, { timeout: 10000 });

    return { success: true, ...result };
  } catch (error) {
    console.error("🚨 Backend meltdown alert 😭:", error.message);
    throw new Error("💔 Oof, something went wrong. Try again in a sec, fam.");
  }
}

// 🆕 Get User Onboarding Status
export async function getUserOnboardingStatus() {
  const { userId } = await auth();
  if (!userId) throw new Error("🚫 You must be signed in!");

  try {
    let user = await db.user.findUnique({
      where: { clerkUserId: userId },
      select: { industry: true },
    });

    if (!user) {
      const clerkUser = await currentUser();

      if (!clerkUser) {
        throw new Error("❌ Clerk user not found");
      }

      user = await db.user.create({
        data: {
          clerkUserId: userId,
          email: clerkUser.emailAddresses[0].emailAddress,
          name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim(),
          imageUrl: clerkUser.imageUrl,
        },
        select: { industry: true },
      });
    }

    return {
      isOnboarded: !!user.industry,
      industry: user.industry,
    };
  } catch (error) {
    console.error("🔍 Error inside getUserOnboardingStatus:", error);
    throw new Error("💥 Error checking onboarding. Try again later!");
  }
}
