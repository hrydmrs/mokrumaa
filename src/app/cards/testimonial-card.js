import Image from "next/image";

export function TestimonialCard(props) {
  return (
    <div className="bg-white desktop:w-[500px] desktop:h-[280px] ipad:w-[400px] ipad:h-[250px] w-[300px] h-auto flex flex-col gap-4 px-6 py-6 rounded-[10px]">
      <div className="flex flex-row gap-2.5 items-center">
        <Image
          src="icons/star.svg"
          alt="Star Icon"
          width={24}
          height={24}
          className="desktop:w-[24px] desktop:h-[24px] ipad:w-[20px] ipad:h-[20px] w-[16px] h-[16px]"
        />
        <p className="desktop:text-base ipad:text-sm text-xs font-extrabold">
          {props.rating} Star Rating
        </p>
      </div>

      <p className="desktop:text-base ipad:text-sm text-xs break-words">
        "{props.review}"
      </p>

      <p className="mt-auto desktop:text-base ipad:text-sm text-xs break-words">
        {props.name}
      </p>
    </div>
  );
}
