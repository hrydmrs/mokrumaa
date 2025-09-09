import Image from "next/image";

export default function BlogSection() {
  return (
    <section>
      <div className="max-w-[1060px] mx-[110px] h-screen flex flex-col gap-5">
        <h1 className="text-4xl">Quick Reads</h1>
        {/* Container for Left and Right Side */}
        <div className="flex flex-row gap-5">
          {/* Left Side */}
          <div className="w-[573px] flex flex-col gap-2.5">
            <div>
              <Image
                className="rounded-[10px]"
                src="/images/mokruma_blog_1.svg"
                alt="Pastries"
                width={573}
                height={470}
              />
            </div>
            <p>September 1, 2025</p>
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl hover:text-maroon cursor-pointer">
                All You Need to Know Abour Mokruma
              </h1>
              <p>
                absdnsjd sndsndasj ansdjnscjasn enfaoscsdjfne jhihi hihib b
                fenfdjskmcksnc fanfjksanc fjnjdnjsanmca ajdmnask.
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-row gap-5">
              <div>
                <Image
                  className="rounded-[10px]"
                  src="/images/mokruma_blog_2.svg"
                  alt="Cookie Dough"
                  width={231}
                  height={191}
                />
              </div>
              <div>
                <p>September 2, 2025</p>
                <h1 className="text-2xl hover:text-maroon cursor-pointer">
                  Mokruma Cookies in the Making
                </h1>
              </div>
            </div>

            <div className="flex flex-row gap-5">
              <div>
                <Image
                  className="rounded-[10px]"
                  src="/images/mokruma_blog_3.svg"
                  alt="Cookie Dough"
                  width={231}
                  height={191}
                />
              </div>
              <div>
                <p>September 2, 2025</p>
                <h1 className="text-2xl hover:text-maroon cursor-pointer">
                  The Sweetest Box to Gift
                </h1>
              </div>
            </div>

            <div className="flex flex-row gap-5">
              <div>
                <Image
                  className="rounded-[10px]"
                  src="/images/mokruma_blog_4.svg"
                  alt="Cookie Dough"
                  width={231}
                  height={191}
                />
              </div>
              <div>
                <p>September 2, 2025</p>
                <h1 className="text-2xl hover:text-maroon cursor-pointer">
                  Brewing Tips for You to Follow
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
