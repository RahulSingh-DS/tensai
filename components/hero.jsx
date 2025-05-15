"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button"; // Adjust this import according to your project

export default function HeroSection() {
  const imageRef = useRef(null);
  const [scrollY, setScrollY] = useState(0); // Track the scroll position

  useEffect(() => {
    const imageEl = imageRef.current;

    // Mouse move effect
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { width, height, left, top } = imageEl.getBoundingClientRect();
      
      // Calculate the tilt direction based on cursor position
      const tiltX = ((clientX - left) / width - 0.5) * 20; // Range of -10 to 10
      const tiltY = ((clientY - top) / height - 0.5) * -20; // Range of -10 to 10

      // Apply the tilt to the image
      imageEl.style.transform = `rotateX(${tiltY}deg) rotateY(${tiltX}deg)`;
    };

    // Scroll effect to reset tilt when scrolling past the image
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    // Listen for mousemove and scroll events
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    // Clean up event listeners on component unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="w-full pt-36 md:pt-48 pb-10">
      <div className="space-y-6 text-center">
        <div className="space-y-6 mx-auto">
          <h1 className="text-5xl font-bold md:text-6xl lg:text-7xl xl:text-8xl gradient-title">
            Your AI Career Coach <br />
            For Every Interview Battle
          </h1>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
            AI-generated mock interviews, instant feedback, and job-winning
            insights — all in one place.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-4">
          <Link href="/dashboard">
            <Button size="lg" className="px-8">
              Get Started
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" className="px-8" variant="outline">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Image Section */}
        <div className="hero-image-wrapper mt-5 md:mt-0">
          <div ref={imageRef} className="hero-image">
            <Image
              src="/banner.png"
              width={1280}
              height={720}
              alt="Banner Tensai"
              className="rounded-lg shadow-2xl border mx-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
