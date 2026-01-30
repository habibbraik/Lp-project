"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import image9 from "/public/images/60b60c49a0c1b96139e498eeedf91b5e.jpg";

const Page = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Update state once the component mounts
  }, []);

  if(!isClient){
    return <div className="bg-[#141414] h-screen">

    </div>
  }
  return (
    <>
    <div className="relative h-screen">
      {/* Apply client-only styles only after the component mounts */}

        <>
          <div
            style={{
              background: "#141414",
              backdropFilter: "blur(137.7px)"
            }}
            className="absolute inset opacity-[39%] w-full h-full"
          ></div>
          <div
            style={{
              background: "linear-gradient(360deg, #141414 0%, rgba(20, 20, 20, 0) 100%)"
            }}
            className="absolute inset z-40 w-full h-full"
          ></div>
        </>

      <Image
        src={image9}
        alt="Background image"
        className="opacity-[10%]"
        layout="fill"
        objectFit="cover"
      />
      <div className="pt-[3.8rem] md:pt-[3.8rem] lg:pt-[0rem] container lg:px-0">
        <div className="flex flex-col md:flex-row p-4   md:py-24 max-w-md lg:py-8 md:px-12 sm:max-w-xl md:max-w-7xl lg:px-12 lg:pt-24 lg:max-w-full 2xl:col-span-2">
          <h1 className="font-[600] leading-[63.84px] pb-12 md:leading-[170.24px] text-[48px] md:text-[128px] text-[#D8D8D8] relative z-50">
            What is
            <br />
            <h3 className="text-[48px] md:text-[128px] leading-[63.84px]  md:leading-[50.24px] font-[600px] text-[#868686] relative z-50">
              a Licence
            </h3>
            <h3 className="text-[48px] md:text-[128px] leading-[63.84px] md:leading-[200.24px] font-[600px] text-[#D8D8D8] relative z-50">
              Professionnelle
            </h3>
          </h1>
          <div className=" hidden md:block md:border-l-[3px] md:border-l-[#F3CE1E] pt-4 absolute z-50 pl-8 right-[10rem] top-[8rem]">
            <p className="text-[#A0A0A0] font-[400] text-[18px] tracking-[2%] max-w-xl leading-[23.94px]">
              The Licence Professionnelle (French for "Professional License") is a higher education
              degree awarded after three years of university studies, focusing on preparing students
              directly for the job market.
            </p>
            <p className="text-[#A0A0A0] hidden md:block   font-[400] text-[18px] tracking-[2%] max-w-xl mt-12 leading-[23.94px]">
              The Licence Professionnelle (French for "Professional License") is a higher education
              degree awarded after three years of university studies, focusing on preparing students
              directly for the job market.
            </p>
          </div>
          <div className="  md:hidden flex flex-col  ">
            <p className="text-[#A0A0A0] font-[400]  relative z-50 text-[18px] tracking-[2%] max-w-xl leading-[23.94px]">
              The Licence Professionnelle (French for "Professional License") is a higher education
              degree awarded after three years of university studies, focusing on preparing students
              directly for the job market.
            </p>
            <p className="text-[#A0A0A0]  relative z-50  font-[400] text-[18px] tracking-[2%] max-w-xl mt-4 leading-[23.94px]">
              The Licence Professionnelle (French for "Professional License") is a higher education
              degree awarded after three years of university studies, focusing on preparing students
              directly for the job market.
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className=" py-24 px-4 md:py-24 max-w-md lg:py-8 md:px-12 sm:max-w-xl md:max-w-7xl lg:px-12 lg:pt-24 lg:max-w-full 2xl:col-span-2">
      <div>
        <h2 className="text-[32px] leading-[42.56px] md:text-[68px] md:leading-[85px] tracking-[2%] text-[#D8D8D8] font-[800] ">
        Comparison Between LP and<br className="hidden md:block"/> Traditional Academic Programs
        </h2>
      </div>
      <div className="py-24 hidden md:block ">
            <div className="flex  text-white w-full gap-x-48">
              <div className="flex flex-col py-7 gap-y-20 ">
                <h2 className="text-[21px] font-[500] text-[#E0E0E0]">Aspect</h2>
                <h2 className="text-[21px] font-[700] text-[#ACACAC]">Objective</h2>
                <h2 className="text-[21px] font-[700] text-[#ACACAC]">Curriculum</h2>
                <h2 className="text-[21px] font-[700] text-[#ACACAC]">Target Audience</h2>
                <h2 className="text-[21px] font-[700] text-[#ACACAC]">Partnerships</h2>
                <h2 className="text-[21px] font-[700] text-[#ACACAC]">Evaluation</h2>


              </div>
              <div className="flex">
              <div className="flex flex-col ">
                <div >
                <h3 className="text-[25px] p-6 font-[500] text-[#E0E0E0]">Traditional Academic Programs</h3>
                <div className=" border-top  rounded-tl-[10px] bg-[#1E1E1E]">
                <p
                 style={{
                  boxShadow: '5px 4px 14.7px 0px rgba(0, 0, 0, 0.27)',
                }}
                className="font-[700] p-8  text-[17px] max-w-[406px] leading-[26.6px] text-[#606060]">
                Building theoretical knowledge for research or advanced studies.
                </p>
                </div>
                </div>
                <div className="  bg-[#212121] w-full">
                <p
                      style={{
                        boxShadow: '5px 4px 14.7px 0px rgba(0, 0, 0, 0.27)',
                      }}

                className="font-[700] shadow-lg text-[17px] leading-[26.6px]  text-[#606060] p-8 border-left border-l-[4px] border-l-[#F3CE1E] ">
                Mostly theoretical courses with limited <br/> practical application.
                </p>
                </div>
                <div className=" border-top   bg-[#1E1E1E]">
                <p className="font-[700] p-8  text-[17px] leading-[26.6px] text-[#606060]">
                Students planning to pursue advanced  <br/> studies (Master’s, PhD).
                </p>
                </div>
                <div className="  bg-[#212121] w-full">
                <p
                      style={{
                        boxShadow: '5px 4px 14.7px 0px rgba(0, 0, 0, 0.27)',
                      }}

                className="font-[700] shadow-lg text-[17px] leading-[26.6px]  text-[#606060] p-8 border-left border-l-[4px] border-l-[#F3CE1E] ">
                Partnerships mainly with research<br/> institutions and universities.
                </p>
                </div>
                <div className=" rounded-bl-[10px]    bg-[#1E1E1E]">
                <p
                 style={{
                  boxShadow: '5px 4px 14.7px 0px rgba(0, 0, 0, 0.27)',
                }}
                className="font-[700] p-8  text-[17px] leading-[26.6px] text-[#606060]">
                Written exams, research projects, and <br/> dissertations.
                </p>
                </div>

            </div>
            <div>
            <h3 className="text-[25px] font-[500] text-[#E0E0E0] p-6">Licence Professionnelle</h3>
            <div className="  bg-[#212121] w-full rounded-tr-[10px]">
                <p
                      style={{
                        boxShadow: '5px 4px 14.7px 0px rgba(0, 0, 0, 0.27)',
                      }}

                className="font-[700] shadow-lg text-[17px] leading-[26.6px]  text-[#606060] p-8 border-left border-l-[4px] border-l-[#F3CE1E] ">
                Direct professional training for the job <br/>market.
                </p>
                </div>
                <div className=" border-top   bg-[#1E1E1E]">
                <p className="font-[700] p-8  text-[17px] leading-[26.6px] text-[#606060]">
                Practical projects, workshops, internships,<br/> and industry exposure.
                </p>
                </div>

                <div className="  bg-[#212121] w-full">
                <p
                      style={{
                        boxShadow: '5px 4px 14.7px 0px rgba(0, 0, 0, 0.27)',
                      }}

                className="font-[700] shadow-lg text-[17px] leading-[26.6px]  text-[#606060] p-8 py-[2.8rem] border-left border-l-[4px] border-l-[#F3CE1E] ">
                Students aiming for rapid workforce entry.
                </p>
                </div>

                <div className="   bg-[#1E1E1E]">
                <p className="font-[700] p-8  text-[17px] leading-[26.6px] text-[#606060]">
                Strong collaboration with industries to align <br/> training with demand.
                </p>
                </div>
                <div className=" bg-[#212121] w-full rounded-br-[10px] ">
                <p
                      style={{
                        boxShadow: '5px 4px 14.7px 0px rgba(0, 0, 0, 0.27)',
                      }}

                className="font-[700] shadow-lg text-[17px]  rounded-br-[10px] leading-[26.6px]  text-[#606060] p-8 border-left border-l-[4px] border-l-[#F3CE1E] ">
              Practical assessments, project work, and<br/> internship evaluations.
                </p>
                </div>
            </div>
            </div>

            </div>
      </div>
      </div>


      <div className=" p-4 pb-24 md:py-24  lg:py-8 md:px-12 sm:max-w-xl md:max-w-7xl lg:px-12 lg:pt-24 xl:pb-64 lg:max-w-full 2xl:col-span-2">
      <div className="py-4">
        <h2 className="text-[36px] md:text-[80px] leading-[47.88px] md:leading-[85px] tracking-[2%] text-[#D8D8D8] font-[700] ">
        Advantages of Licence<br/> Professionnelle
        </h2>
      </div>
      <div className="flex py-4  pb-0">
        <div className="flex items-center gap-x-8">
        <h2
        className="text-[64px] md:text-[128px] text-[#F3CE1E] font-[800] ">
  {/* // className="text-[128px] font-bold w-fit text-transparent bg-clip-text [background:linear-gradient(180deg,#141414_23.33%,#F3CE1E_100%)]" */}

  01
</h2>

          <div className="px-8  h-[5rem] md:h-[8rem] border-left border-l-[4px] border-l-[#F3CE1E]">
            <h3 className="font-[700] text-[13px] md:text-[32px] tracking-[2%]  text-[#D8D8D8]">Strong Connection to the Job Market</h3>
            <p className="font-[600] text-[#949494] text-[11px] md:text-xl tracking-[2%] leading-[26.6px] mt-2">The LP focuses on teaching skills that are directly aligned with market demands, making graduates <br/>highly employable.</p>
          </div>
        </div>

      </div>


      <div className="flex py-0  my-4 md:my-0">
        <div className="flex items-center gap-x-8">
        <h2
        className="text-[64px] md:text-[128px]  text-[#F3CE1E] font-[800] ">
  {/* // className="text-[128px] font-bold w-fit text-transparent bg-clip-text [background:linear-gradient(180deg,#141414_23.33%,#F3CE1E_100%)]" */}

  02
</h2>

          <div className="px-8 h-[5rem] md:h-[8rem] border-left border-l-[4px] border-l-[#F3CE1E]">
            <h3 className="font-[700] text-[13px] md:text-[32px] tracking-[2%]  text-[#D8D8D8]">High Employment Prospects</h3>
            <div className="flex flex-col gap-y-0 my-4 md:my-0 md:flex-row md:flex-y-0 md:gap-x-4">
            <p className="font-[600] text-[#949494] text-[11px] md:text-xl tracking-[2%] leading-[14.63px] md:leading-[26.6px] md:mt-2"><span className="font-[600] text-[11px]  md:text-xl tracking-[2%] text-[#D8D8D8]">Statistics:</span> Most LP graduates find employment in their field within a few months.</p>
            <p className="font-[600] text-[#949494] text-[11px] md:text-xl tracking-[2%] leading-[14.63px] md:leading-[26.6px] md:mt-2"><span className="font-[600] text-[11px] md:text-xl tracking-[2%] text-[#D8D8D8]">Career Opportunities :</span> Graduates often secure roles in technical, managerial, or creative positions.</p>
            </div>
          </div>
        </div>

      </div>




      <div className="flex   ">
        <div className="flex items-center gap-x-8">
        <h2
        className="text-[#F3CE1E] text-[64px] md:text-[128px]  font-[800] ">
  {/* // className="text-[128px] font-bold w-fit text-transparent bg-clip-text [background:linear-gradient(180deg,#141414_23.33%,#F3CE1E_100%)]" */}

  03
</h2>

          <div className="px-8 h-[5rem] md:h-[8rem] border-left border-l-[4px] border-l-[#F3CE1E]">
            <h3 className="font-[700] text-[13px] md:text-[32px] tracking-[2%]  text-[#D8D8D8]">Strong Connection to the Job Market</h3>
            <div className="flex flex-col gap-y-0 md:flex-row md:flex-y-0 md:gap-x-4">
            <p className="font-[600] text-[#949494] text-[11px] md:text-xl tracking-[2%] leading-[26.6px] md:mt-2"> Students acquire technical, managerial, and communication skills..</p>
            <p className="font-[600] text-[#949494] text-[11px] md:text-xl tracking-[2%] leading-[26.6px] md:mt-2">They are trained in project management and problem-solving.</p>
            </div>
          </div>
        </div>

      </div>

      </div>

    </>
  );
};

export default Page;
