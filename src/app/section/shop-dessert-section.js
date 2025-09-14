import Image from "next/image";
import { FeaturedCard } from "../cards/featured-card";

export default function ShopDessertSectionSection() {
  return (
    <section>
      <div className="bg-white py-10">
        <div className="mx-[110px] flex flex-col gap-10">
          <h1 className="font-sonsieone desktop:text-5xl ipad:text-4xl text-3xl text-maroon font-semibold text-center">
            All Products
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
              src="/images/pain_aux_raisins.svg"
              alt="Pain aux Raisins"
              width={255}
              height={255}
              title="Pain aux Raisins"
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
              src="/images/sponge_cake.svg"
              alt="Sponge Cake"
              width={255}
              height={255}
              title="Sponge Cake"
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

            <FeaturedCard
              src="/images/cookie_monster_cookie.svg"
              alt="Cookie Monster Blue"
              width={255}
              height={255}
              title="Cookie Monster"
              price="Rp30,000"
            />

            <FeaturedCard
              src="/images/classic_cold_brew_latte.svg"
              alt="Classic Cold Brew Latte"
              width={255}
              height={255}
              title="Classic Cold Brew Latte"
              price="Rp30,000"
            />

            <FeaturedCard
              src="/images/vanilla_cold_brew_latte.svg"
              alt="Vanilla Cold Brew Latte"
              width={255}
              height={255}
              title="Vanilla Cold Brew Latte"
              price="Rp30,000"
            />

            <FeaturedCard
              src="/images/special_cold_brew_latte.svg"
              alt="Special Cold Brew Latte"
              width={255}
              height={255}
              title="Special Cold Brew Latte"
              price="Rp30,000"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
