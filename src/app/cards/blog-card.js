import Image from "next/image";

export function BlogCard(props) {
  return (
    <div className="border-lightgray2 border-2 rounded-[10px] flex desktop:flex-row ipad:flex-row flex-col gap-10 px-5 py-5">
      <div className="desktop:w-[573px] desktop:h-[470px] ipad:w-[450px] ipad:h-[370px] w-full h-auto">
        <Image
          src={props.src}
          alt={props.alt}
          width={573}
          height={470}
          className="w-full h-full object-cover rounded-[10px]"
        />
      </div>

      <div className="flex flex-col justify-between">
        <div className="flex flex-col gap-5">
          <p>{props.date}</p>
          <h1 className="text-2xl font-medium">{props.title}</h1>
          <div className="flex flex-col desktop:w-[500px] ipad:w-full desktop:text-[18px] ipad:text-[16px] text-[14px] gap-2.5">
            <p>{props.paragraph1}</p>
            <p>{props.paragraph2}</p>
          </div>
        </div>

        <div className="flex justify-end mt-5">
          <button className="bg-maroon text-white px-6 py-3 rounded-full my-auto self-end hover:bg-red-800 cursor-pointer">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}
