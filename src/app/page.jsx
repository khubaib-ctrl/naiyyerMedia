"use client";

import { useRef } from "react";
import Image from "next/image";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { Outfit } from "next/font/google";
import ScrollingText from "@/components/ScrollingTestimonials";
import Pitch from "@/components/Pitch";
import VideoSlider from '@/components/VideoSlider';
import HeroSection from '@/components/HeroSection';

// Initialize Outfit font
const outfit = Outfit({
  subsets: ["latin"],
  weight: "700",
});

const defaultVideos = [
  {
    src: "/videos/video3.mp4",
    logo: "",
    title: "Professor Dr Javed Iqbal",
  },
  {
    src: "/videos/video1.mp4",
    logo: "/client logos/logo8.png", 
    title: "Imtiaz Rastgar",
  },
  {
    src: "/videos/video2.mp4",
    logo: "/client logos/logo11.png",
    title: "Value Engineering",
  },
];

// Intrinsic pixel dimensions so next/image can preserve aspect ratio (avoids the
// "width or height modified, but not the other" console warning). Display size is
// controlled purely via CSS (w-[100px] h-auto).
const clientLogos = [
  { src: "/client logos/logo1.png", width: 500, height: 574 },
  { src: "/client logos/logo2.png", width: 2084, height: 1251 },
  { src: "/client logos/logo3.png", width: 540, height: 543 },
  { src: "/client logos/logo4.png", width: 1218, height: 576 },
  { src: "/client logos/logo5.png", width: 687, height: 695 },
  { src: "/client logos/logo6.png", width: 1920, height: 1080 },
  { src: "/client logos/logo7.png", width: 730, height: 727 },
  { src: "/client logos/logo8.png", width: 500, height: 500 },
  { src: "/client logos/logo9.png", width: 4501, height: 4501 },
  { src: "/client logos/logo10.png", width: 1312, height: 1012 },
  { src: "/client logos/logo11.png", width: 1159, height: 267 },
];

export default function Home() {
  const sectionRefs = useRef([
    useRef(null), // First section (hero)
    useRef(null), // Second section (testimonials)
    useRef(null), // Third section (video gallery)
  ]);

  const scrollToNextSection = () => {
    if (sectionRefs.current[1] && sectionRefs.current[1].current) {
      sectionRefs.current[1].current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Hero Section with Grid Background */}
      <HeroSection 
        scrollToNextSection={scrollToNextSection} 
        forwardedRef={sectionRefs.current[0]} 
      />

      {/* Testimonials Section */}
      <section ref={sectionRefs.current[1]}>
        <ScrollingText text="TESTIMONIALS" />
      </section>

      {/* Video Slider Section */}
      <VideoSlider videos={defaultVideos} autoSlide={true} />

      {/* Philosophy Section */}
      <section>
        <ScrollingText text="PHILOSOPHY" />
      </section>

      {/* Pitch */}
      <section>
        <Pitch />
      </section>

      {/* Logos Section */}
      <section className="w-full bg-black py-10 flex justify-center items-center overflow-hidden">
        <div className="overflow-hidden w-11/12 max-w-screen-xl relative">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...clientLogos, ...clientLogos].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-5 flex items-center justify-center"
              >
                <Image
                  src={logo.src}
                  alt={`Client logo ${(index % clientLogos.length) + 1}`}
                  width={logo.width}
                  height={logo.height}
                  className="w-[100px] h-auto object-contain"
                  decoding="async"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .animate-marquee {
            display: flex;
            animation: marquee 30s linear infinite;
            width: max-content;
          }
        `}</style>
      </section>
      <section>
        <YouTubeEmbed />
      </section>
    </div>
  );
}
