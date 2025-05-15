import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';
import { Button } from './ui/button';
import {
  Sparkles,
  ChevronDown,
  LayoutDashboard,
  FileText,
  PenBox,
  GraduationCap,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { checkUser } from '@/lib/checkUser';


const Header = async () => {
  await checkUser();

  return (
    <header className="flex items-center justify-between top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 px-4 py-2 supports-[backdrop-filter]:bg-background/60">
      {/* Logo */}
      <Link href="/" passHref>
        <Image
          src="/logo.png"
          alt="Tensai Logo"
          width={380}
          height={120}
          className="h-24 w-auto object-contain"
          priority
        />
      </Link>

      {/* Right Section */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Dashboard button shown only when signed in */}
        <SignedIn>
          <Link href="/dashboard">
            <Button variant="outline" size="sm">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              <span className="hidden md:block">Industry Insights</span>
            </Button>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Sparkles className="h-4 w-4 mr-2" />
                <span className="hidden md:block">Growth Tools</span>
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Tools</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Link href="/resume" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span>Build Resume</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/ai-cover-letter" className="flex items-center gap-2">
                  <PenBox className="h-4 w-4" />
                  <span>Cover Letter</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/interview" className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  <span>Interview Prep</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SignedIn>

        {/* Sign In shown only when signed out */}
        <SignedOut>
          <SignInButton>
            <Button variant="outline" size="sm">Sign In</Button>
          </SignInButton>
        </SignedOut>

        {/* Single UserButton */}
        <SignedIn>
          <UserButton
            appearance={{
              elements: {
                avatarBox: "w-10 h-10",
                userButtonPopoverCard: "shadow-xl",
                userPreviewMainIdentifier: "font-semibold",
              },
            }}
            afterSignOutUrl="/"
          />
        </SignedIn>
      </div>
    </header>
  );
};

export default Header;