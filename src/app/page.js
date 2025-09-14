import { NavBar } from "./navbar";
import HeroSection from "./section/hero-section";
import FeaturedSection from "./section/featured-section";
import BlogSection from "./section/blog-section";
import TestimonialSection from "./section/testimonial-section";
import GiftSection from "./section/gift-section";
import FooterSection from "./section/footer";

export default function Home() {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <FeaturedSection />
      <GiftSection />
      <TestimonialSection />
      <BlogSection />
      <FooterSection />
    </main>
  );
}
