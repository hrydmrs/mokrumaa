import Image from "next/image";
import { NavBar } from "./navbar";
import HeroSection from "./components/section/hero-section";
import FeaturedSection from "./components/section/featured-section";
import BlogSection from "./components/section/blog-section";
import TestimonialSection from "./components/section/testimonial-section";

export default function Home() {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <FeaturedSection />
      <BlogSection />
      <TestimonialSection />
    </main>
  );
}
