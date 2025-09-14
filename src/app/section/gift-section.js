import Image from "next/image";

export default function GiftSection() {
  return (
    <section className="relative bg-maroon text-white overflow-hidden flex place-content-center">
      <div className="mx-[110px] py-[40px]">
        <div className="absolute top-0 left-0 z-0 w-[1440px] h-[700px]">
          <Image
            src="/images/background_gift_section.svg"
            alt="Background motif"
            width={1440}
            height={700}
            className="object-cover"
          />
        </div>
        <div className="relative z-10">
          <div className="flex desktop:flex-row ipad:flex-row flex-col desktop:gap-10 ipad:gap-10 gap-5 items-center">
            <div className="flex flex-col gap-5 desktop:w-[600px] ipad:w-[420px] w-full desktop:text-left ipad:text-left text-center desktop:items-start ipad:items-start items-center">
              <h1 className="font-sonsieone desktop:text-5xl ipad:text-3xl text-2xl font-medium desktop:w-[560px] ipad:w-[380px] w-full">
                Share the Love with Mokruma Gifts!
              </h1>
              <p className="desktop:text-[18px] ipad:text-base text-sm">
                From birthdays to corporate events, our curated gift boxes bring
                joy and delight with every bite. Thoughtfully packed, always
                fresh.
              </p>
              <button className="border-1 border-white rounded-full desktop:px-6 desktop:py-3 ipad:px-5 ipad:py-2 px-4 py-1 desktop:text-[18px] ipad:text-[16px] text-[14px] bg-maroon text-white hover:bg-red-800 cursor-pointer">
                Send a Gift
              </button>
            </div>

            <div>
              <Image
                src="/images/gift_croissant.svg"
                alt="Gift Croissant"
                width={472}
                height={620}
                className="desktop:w-[472px] desktop:h-[620px] ipad:w-[300px] ipad:h-[400px] w-[200px] h-[280px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
