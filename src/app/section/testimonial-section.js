import Image from "next/image";
import { TestimonialCard } from "../cards/testimonial-card";

export default function TestimonialSection() {
  return (
    <section className="relative bg-maroon overflow-hidden pb-[40px]">
      <div className="relative z-10">
        <div className="max-w-screen overflow-x-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none]">
          <div className="flex flex-row gap-5 w-max">
            <TestimonialCard
              rating="5.0"
              review="I recently discovered this brand and I'm officially hooked! The cookies are next level. Crisp on the edges, soft and gooey in the center."
              name="Reviena A."
            />

            <TestimonialCard
              rating="5.0"
              review="Mokruma has been my go-to dessert order every time I'm having my sweet tooth moment for the last year. That's impressive."
              name="Hafid F."
            />

            <TestimonialCard
              rating="4.8"
              review="I sent the pastry git bundle to a friend. They were thrilled. The quality was outstanding! But I wish it included a bit more, especially for the price."
              name="Davin Z."
            />

            <TestimonialCard
              rating="4.5"
              review="Please add more in the menu. I'd love to see more flavors or more seasonal varieties. I personally enjoy the cakes and coffee."
              name="Vivian A."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
