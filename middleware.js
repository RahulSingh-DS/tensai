import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Define protected routes that need user authentication
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",       // Dashboard and all its nested routes
  "/resume(.*)",          // Resume and all its nested routes
  "/interview(.*)",       // Interview and all its nested routes
  "/ai-cover-letter(.*)", // AI cover letter and all its nested routes
  "/onboarding(.*)",      // Onboarding route
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();

  // Check if the user is authenticated (has userId)
  if (!userId && isProtectedRoute(req)) {
    // Redirect to sign-in if not authenticated and trying to access a protected route
    const { redirectToSignIn } = await auth();
    return redirectToSignIn();
  }

  // Allow the request to continue if it's authenticated or not protected
  return NextResponse.next();
});

// Configuration to match routes
export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes and dynamic routes
    '/(api|trpc)(.*)',
  ],
};
