import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative bg-kindayellow desktop:h-[670px] ipad:h-[500px] h-[300px] overflow-hidden">
      <div className="mx-[110px] pt-10 flex flex-col place-content-center">
        <div className="absolute inset-0 z-0 flex place-content-center">
          <Image
            src="/images/croissant_hero.svg"
            alt="Plate of Croissant"
            width={1060}
            height={1060}
          />
        </div>

        <h1 className="font-sonsieone text-white relative z-10 text-center desktop:text-8xl ipad:text-6xl text-4xl">
          Where Crumb Meets Aroma
        </h1>
      </div>
    </section>
  );
}
