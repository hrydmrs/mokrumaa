import Image from "next/image";
import { FeaturedCard } from "../cards/featured-card";

export default function FeaturedSection() {
  return (
    <section>
      <div className="bg-white py-10">
        <div className="mx-[110px] flex flex-col gap-10">
          <h1 className="font-sonsieone desktop:text-5xl ipad:text-4xl text-3xl text-maroon font-semibold text-center">
            Our Best-Sellers
          </h1>

          <div className="grid desktop:grid-cols-3 ipad:grid-cols-2 grid-cols-2 desktop:gap-10 ipad:gap-8 gap-6">
            <FeaturedCard
              src="/images/croissant.svg"
              alt="Croissant"
              width={255}
              height={255}
              title="Croissant"
              price="Rp30,000"
            />

            <FeaturedCard
              src="/images/apple_turnover.svg"
              alt="Apple Turnover"
              width={255}
              height={255}
              title="Apple Turnover"
              price="Rp30,000"
            />

            <FeaturedCard
              src="/images/chocolate_lava_cake.svg"
              alt="Chocolate Lava Cake"
              width={255}
              height={255}
              title="Chocolate Lava Cake"
              price="Rp30,000"
            />

            <FeaturedCard
              src="/images/cheesecake.svg"
              alt="Cheesecake"
              width={200}
              height={200}
              title="Cheesecake"
              price="Rp30,000"
            />

            <FeaturedCard
              src="/images/oreo_cookie.svg"
              alt="Oreo Cookie"
              width={255}
              height={255}
              title="Oreo Cookie"
              price="Rp30,000"
            />

            <FeaturedCard
              src="/images/red_velvet_cookie.svg"
              alt="Red Velvet Cookie"
              width={255}
              height={255}
              title="Red Velvet Cookie"
              price="Rp30,000"
            />
          </div>

          <div className="flex flex-col items-center  cursor-pointer">
            <div>
              <Image
                src="/icons/see_more_icon.svg"
                alt="See More Button"
                width={80}
                height={40}
                className="desktop:w-[80px] ipad:w-[70px] w-[60px] h-auto"
              />
              <p className="text-black desktop:text-[18px] ipad:text-[16px] text-[14px] hover:text-maroon">
                See More
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
