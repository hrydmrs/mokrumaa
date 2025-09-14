import Image from "next/image";

export function FeaturedCard(props) {
  return (
    <div className="flex flex-col items-center gap-2.5 pb-5 border-2 border-lightgray2 rounded-[10px]">
      <div className="bg-kindayellow w-full desktop:h-[300px] ipad:h-[250px] h-[200px] flex items-center justify-center rounded-t-[10px]">
        <Image
          src={props.src}
          alt={props.alt}
          width={props.width}
          height={props.height}
          className="max-h-full object-contain"
        />
      </div>
      <h1 className="desktop:text-2xl ipad:text-base text-sm">{props.title}</h1>
      <p>{props.price}</p>
      <button className="desktop:px-6 desktop:py-3 ipad:px-5 ipad:py-2 px-4 py-1 rounded-full desktop:text-[18px] ipad:text-[16px] text-[14px] bg-maroon text-white hover:bg-red-800 cursor-pointer">
        See Details
      </button>
    </div>
  );
}
