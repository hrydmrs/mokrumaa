import Image from "next/image";

export default function FooterSection() {
  return (
    <footer className="bg-white py-10 border-t-2 border-lightgray2">
      <div className="mx-[110px] flex desktop:flex-row flex-col justify-between gap-10">
        <div className="flex flex-col gap-4 desktop:w-[400px]">
          <div className="font-bold text-2xl italic">"Mokruma gak?"</div>
          <p className="desktop:text-[16px] ipad:text-[14px] text-[12px]">
            Delight friends, family, and yourself with our pastries, baked
            goods, and coffee.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="font-semibold desktop:text-[18px] ipad:text-[16px] text-[14px] mb-2">
            Navigation
          </h2>
          <div className="flex flex-row gap-10">
            <a
              href="/"
              className="hover:text-maroon desktop:text-[16px] ipad:text-[14px] text-[12px]"
            >
              Home
            </a>
            <a
              href="/shop"
              className="hover:text-maroon desktop:text-[16px] ipad:text-[14px] text-[12px]"
            >
              Shop
            </a>
            <a
              href="/blog"
              className="hover:text-maroon desktop:text-[16px] ipad:text-[14px] text-[12px]"
            >
              Blog
            </a>
            <a
              href="/contact"
              className="hover:text-maroon desktop:text-[16px] ipad:text-[14px] text-[12px]"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
