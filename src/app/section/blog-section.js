import Image from "next/image";
import { BlogCard } from "@/app/cards/blog-card";

export default function BlogSection() {
  return (
    <section>
      <div className="mx-[110px] py-[40px]">
        <div className="flex flex-col gap-10">
          <h1 className="font-sonsieone desktop:text-5xl ipad:text-4xl text-3xl text-maroon font-semibold text-center">
            Quick Reads
          </h1>

          <BlogCard
            src="/images/mokruma_blog_1.svg"
            alt="Pastry in the making"
            date="September 1, 2025"
            title="All You Need to Know About Mokruma"
            paragraph1="The name Mokruma carries two layers of meaning. First, it is a playful combination of “crumb” and “aroma” — two words that perfectly represent what we do: fresh cookies and handcrafted coffee."
            paragraph2="But there is a second, more personal layer. Mokruma also sounds like the Indonesian phrase “mau ke rumah”, which means “go home....."
          />
        </div>
      </div>
    </section>
  );
}
