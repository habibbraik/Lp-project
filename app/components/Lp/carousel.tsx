"use client";
import { useEffect } from "react";
import { FiArrowRight } from "react-icons/fi";

export default function Carousel({
  slides,
  curr,
  setCurr,
}: {
  slides: { title: string; content: string }[];
  curr: number;
  setCurr: React.Dispatch<React.SetStateAction<number>>;
}) {
  const prev = () => setCurr((curr) => (curr === 0 ? slides.length - 1 : curr - 1));
  const next = () => setCurr((curr) => (curr === slides.length - 1 ? 0 : curr + 1));

  useEffect(() => {
    const slideInterval = setInterval(next, 3000);
    return () => clearInterval(slideInterval);
  }, [next]);

  return (
    <div className="relative w-full   bg-[#141414]  border-t border-[#464646]">
      <ul className="flex gap-x-8 md:gap-x-0 justify-around overflow-x-scroll scroll-box px-4  md:px-0 py-4 mx-auto container  text-black">
        {slides.map((slide, index) => (
          <li
            key={index}
            className={`cursor-pointer text-xl flex shrink-0 font-[500] ${
              curr === index ? "text-[#F0CC1D]" : "text-[#8C8C8C]"
            }`}
            onClick={() => setCurr(index)} // Update current slide on title click
          >
            {slide.title}
          </li>
        ))}
      </ul>

      <div className="relative">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ${
              curr === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className="flex  py-6 md:py-16 px-4 md:px-24 h-[60vh]  md:h-[50vh] bg-[#1E1E1E]  ">
              <div className="mx-auto container ">
                <h2 className=" text-[36px] md:text-[40px] font-[700] text-[#E4E4E4] mb-4">{slide.title}</h2>
                <div className="flex flex-col md:flex-row gap-y-8 md:gap-y-0 md:gap-x-20">
                <p className="text-md leading-[21.28px] tracking-[2%] text-[#7B7B7B] max-w-md">{slide.content}</p>
                <p className="text-md leading-[21.28px] tracking-[2%] text-[#7B7B7B] max-w-md">{slide.content2}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
