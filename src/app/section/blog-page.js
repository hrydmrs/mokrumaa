import Image from "next/image";

export default function BlogPage() {
  return (
    <section>
      <div className="mx-[110px] pt-10 pb-20 flex flex-col gap-20">
        <h1 className="font-sonsieone desktop:text-5xl ipad:text-4xl text-3xl text-maroon font-semibold text-center">
          All You Need to Know About Mokruma
        </h1>
        <div className="flex flex-col gap-5">
          <h1 className="text-2xl font-bold desktop:text-2xl ipad:text-[18px] text-[16px]">
            Mokruma — A Small Business With a Big Heart
          </h1>
          <div className="flex flex-col gap-2.5 desktop:text-[18px] ipad:text-[16px] text-[14px]">
            <p>
              At first glance, Mokruma might just look like another small coffee
              and cookie brand — but our story did not start in a café or a cozy
              kitchen. It started in the streets of Kota Wisata, Cibubur, under
              the sun, between food markets and mall corridors, with trays in
              our hands and testers in our pockets.
            </p>
            <p>
              Every day, we packed up freshly brewed coffee and handmade cookies
              and brought them directly to people. We walked. We talked. We
              smiled. We offered samples, listened to feedback, and slowly
              earned the trust (and taste buds) of strangers turned regulars.
            </p>
            <p>
              Was it tiring? Absolutely. But those early days taught us
              something valuable: people do not just buy coffee or cookies —
              they respond to warmth, presence, and real stories.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <h1 className="text-2xl font-bold desktop:text-2xl ipad:text-[18px] text-[16px]">
            Why “Mokruma”?
          </h1>
          <div className="flex flex-col gap-2.5 desktop:text-[18px] ipad:text-[16px] text-[14px]">
            <p>
              The name Mokruma carries two layers of meaning. First, it is a
              playful combination of “crumb” and “aroma” — two words that
              perfectly represent what we do: fresh cookies and handcrafted
              coffee.
            </p>
            <p>
              But there is a second, more personal layer. Mokruma also sounds
              like the Indonesian phrase “mau ke rumah”, which means “go home.”
              It is something we would casually say here to our close ones —
              “Kruma yuk?” or “Mau Kruma ga?” — a gentle, familiar invitation to
              come over, hang out, and enjoy something warm together.
            </p>
            <p>
              That is what MoKruma is about: Not just snacks or drinks, but the
              feeling of home — whether you're sharing cookies with family and
              friends, sipping coffee with your partner, or just taking a quiet
              moment for yourself.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <h1 className="text-2xl font-bold desktop:text-2xl ipad:text-[18px] text-[16px]">
            More Than a Snack?
          </h1>
          <div className="flex flex-col gap-2.5 desktop:text-[18px] ipad:text-[16px] text-[14px]">
            <p>
              Mokruma is what you bring to your friend’s place. It is what you
              enjoy while working late or watching your favorite show. It is
              what you gift when you want to say “thank you” or “I miss you.” It
              is flavor that feels familiar — even if you have never had it
              before.
            </p>
            <p>
              But there is a second, more personal layer. Mokruma also sounds
              like the Indonesian phrase “mau ke rumah”, which means “go home.”
              It is something we would casually say here to our close ones —
              “Kruma yuk?” or “Mau Kruma ga?” — a gentle, familiar invitation to
              come over, hang out, and enjoy something warm together.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
