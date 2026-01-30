"use client";
import Carousel from "./carousel";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { FiArrowRight } from "react-icons/fi";

const ChooseSpecialty = () => {
  const slides = [
    { title: "APPLIED SPECIALTY", content: "The Professional License System is a higher education system designed to qualify students to obtain a specialized academic degree The Professional License System is a higher education system designed to qualify students to.", content2: "The Professional License System is a higher education system designed to qualify students to obtain a specialized academic degree The Professional License System is a higher education system designed to qualify students to." },
    { title: "+6 MONTHS STAGE", content: "Gain professional experience during a six-month internship." },
    { title: "+5 SKILLS", content: "Develop over five essential skills for your career." },
    { title: "PROFESSIONAL TEACHERS", content: "Learn from experienced and professional teachers." },
    { title: "MAKE TEAM", content: "Collaborate with peers to build strong teams." },
  ];

  const [curr, setCurr] = useState(0);

  const prev = () => setCurr((curr) => (curr === 0 ? slides.length - 1 : curr - 1));
  const next = () => setCurr((curr) => (curr === slides.length - 1 ? 0 : curr + 1));

  return (
    <section>
      <div className="container mx-auto">
        <div className="pt-12 md:pt-32 max-w-md mx-auto sm:max-w-xl md:max-w-7xl lg:px-12 lg:max-w-full xl:mr-0 2xl:col-span-2">
          <div>
            <h2 className="text-[#FFFFFF] text-[46px] md:text-[55px] font-[700] leading-[55.66px] md:leading-[66.55px]">
              Why do I choose this specialty <br className="hidden md:block" />
              in<br className="md:hidden block" /> <span className="text-[#BEAEFF]">Boumerdes University </span>?
            </h2>
          </div>

          <div className="flex flex-col-reverse  md:flex-row gap-x-10">
            <div className="flex py-8  md:pt-0 items-center gap-2">
              <Button
                onClick={prev}
                className="bg-[#1E1E1EBA] hover:bg-[#1E1E1EBA] hover:border-[#858585] transition-all duration-500 ease-in-out border-2 border-solid border-[#464646] text-white rounded-full w-12 h-12 flex items-center justify-center cursor-pointer"
              >
                {/* text-[#858585] */}
                <IoIosArrowBack className="  text-[#4A4A4A]   hover:text-[#858585] border-[#858585]" />

              </Button>
              <Button
                onClick={next}
                className="bg-[#1E1E1EBA] hover:bg-[#1E1E1EBA] hover:border-[#858585] transition-all duration-500 ease-in-out border-2 border-solid border-[#464646] text-white rounded-full w-12 h-12 flex items-center justify-center cursor-pointer"
              >
                <IoIosArrowBack className="rotate-180 text-2xl  text-[#4A4A4A]   hover:text-[#858585] border-[#858585]  " />
              </Button>
            </div>
            <div className="py-8 pt-12 md:py-12 flex items-center gap-4">
              <Button className="bg-[#7D61F2] hover:bg-[#7D61F2]/50 transition-all duration-500 ease-in-out rounded-[50px] gap-x-10 pl-4 pr-2 py-6 flex items-center">
                <span className="text-md font-[700] tracking-[2%]">
                  SHOW OUR SPECIALTY
                </span>
                <div className="bg-white rounded-full w-[2.5rem] h-[2.5rem] flex items-center justify-center">
                  <FiArrowRight className="text-[#7D61F2] text-7xl" />
                </div>
              </Button>
            </div>
          </div>

        </div>

      </div>

      <div className="relative h-screen">
            <div className="max-w-full">
              <Carousel slides={slides} curr={curr} setCurr={setCurr} />
            </div>
          </div>
    </section>
  );
};

export default ChooseSpecialty;
