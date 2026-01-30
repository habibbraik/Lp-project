import Image from "next/image";
import image9 from "/public/images/60b60c49a0c1b96139e498eeedf91b5e.jpg";
import { HiArrowLongDown } from "react-icons/hi2";
import { FaUserGroup } from "react-icons/fa6";

const page = () => {
  const text = "     s c r o l l a n d s h o w o u r p r o j e c t s";
  const radius = 40; // Adjust the radius as needed
  const letters = text.split("");
  return (
<>
    <div className="relative h-screen ">
    {/* Apply client-only styles only after the component mounts */}

      <>
        <div
          style={{
            background: "#141414",
            backdropFilter: "blur(137.7px)"
          }}
          className="absolute inset opacity-[39%] w-full h-screen"
        ></div>
        <div
          style={{
            background: "linear-gradient(360deg, #141414 0%, rgba(20, 20, 20, 0) 100%)"
          }}
          className="absolute inset z-40 w-full h-screen"
        ></div>
      </>

    <Image
      src={image9}
      alt="Background image"
      className="opacity-[7%]"
      layout="fill"
      objectFit="cover"
    />
    <div className="pt-[3.8rem] md:pt-[3.5rem]  lg:px-0">
      <div className="flex px-4 py-4 md:py-24  lg:py-4 md:px-12  md:max-w-7xl lg:px-12 lg:pt-0 lg:max-w-full 2xl:col-span-2">
      <h2 className="text-[#D8D8D8] text-[36px]   md:text-[64px] leading-[47.88px] md:leading-[85.12px] relative z-50 text-center font-[800]">
      Professional License Programs in Web Development and Infographie in <br/>Boumerdes
      </h2>

      </div>
      <div className="relative  mx-auto flex justify-center items-center rotate-[150deg] z-50 py-24">
        <HiArrowLongDown  className="text-[#F3CE1E] text-4xl rotate-[210deg] " />
      {letters.map((letter, index) => {
        const angle = (360 / letters.length) * index;
        const x = radius * Math.cos((angle * Math.PI) / 180);
        const y = radius * Math.sin((angle * Math.PI) / 180);

        return (
          <span
            key={index}
            className="absolute text-white font-[500] text-xs   tracking-wide"
            style={{
              transform: `translate(${x}px, ${y}px) rotate(${160}deg)`,
              transformOrigin: "center",
            }}
          >
            {letter}
          </span>
        );
      })}
    </div>
    </div>
  </div>
  <div className="py-12 md:py-24 ">
  <div className="py-4 px-4 md:py-24 max-w-md lg:py-4 md:px-12 sm:max-w-xl md:max-w-7xl lg:px-12 lg:pt-12 lg:pb-[24rem]  lg:max-w-full 2xl:col-span-2">
   <h2 className="py-12 text-[#D8D8D8] font-[800] text-[32px] md:text-[64px]">Overview </h2>
   <div className="flex gap-y-8 md:gap-y-0 flex-col md:flex-row justify-between">
   <p
   className="font-[400] max-w-xl text-md md:text-[22px]  tracking-[2%] text-[#A0A0A0]">The Professional License (LP) program in Web Development and Infography in Boumerdes prepares students for two key fields in the digital age: web application development and creative content production. The program includes training in front-end and back-end development using modern frameworks such as React, Angular, and Laravel, as well as database management and API integration.</p>
   <p className="font-[400] max-w-xl text-md md:text-[22px] tracking-[2%] text-[#A0A0A0]">In the field of Infography, the focus is on graphic design, digital art production, and advanced skills in 3D modeling and animation using professional tools like Adobe Suite and Blender. The program also features practical workshops, internships with leading companies, and final applied projects to ensure graduates are well-equipped to face the challenges of the job market.</p>

   </div>

      </div>
{/*  */}

<div>

      <section className="ipad-section relative">
        <div
         style={{
            background: "linear-gradient(360deg, #141414 0%, rgba(20, 20, 20, 0) 100%)"
        }}
        className="absolute inset-0 z-50 w-full h-full"></div>
        <div className="absolute inset-0 bg-black z-50 opacity-40 w-full h-full"></div>
        <div className="svg-container">
          <svg
            viewBox="0 0 1400 700"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M817.502 79.4996C817.502 79.4996 471.288 64.9987 508.395 94.9995C545.503 125 591.503 107 759.003 136.5C1250.34 223.034 668.039 234.994 416.503 192C135.711 167.202 650.004 358.498 1035 268C1152.35 253.448 1361.42 429.964 803.003 370.5C394.503 327 280.856 305.789 226.503 327C165.003 351 1129.5 469.998 1253.5 460.5C1357.5 438.5 1690.5 582 888.503 542L118.503 430C-33.4972 406.5 -217.997 565 872.003 582L1357.5 565C1511.5 626 1623 719.5 118.503 613.5C60.9675 609.446 -289 592 388 727"
              stroke="black"
              strokeWidth="130"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="video-container">
          <video
            src="/images/7021942_Task_Management_3840x2160.mp4"
            autoPlay
            muted
            className="filter saturate-0 "
            playsInline
          />
          {/* Video by cottonbro studio: https://www.pexels.com/video/art-creative-hand-ipad-4125735/ */}
        </div>
        <div className="text-container">
          <p className="fade-text">Collaborate seamlessly. Achieve more.</p>
          <p className="fade-text">Share ideas. Build together.</p>
          <p className="fade-text">Work as one. Succeed as a team.</p>
        </div>


      </section>
      <section className="h-[180vh] md:h-screen w-full bg-[#141414]  flex justify-center  items-center">
       <div className="flex flex-col px-4  md:justify-center  md:items-center md:flex-row gap-y-12 w-full md:gap-y-0 gap-x-0 md:gap-x-12">
        <h2 className="text-[32px] md:hidden font-[800]  tracking-[2%] leading-[42.56px] text-[#FFFFFF]">Work teams and <br/>projects</h2>
        <div
        style={{ boxShadow: "8px 8px 22.2px 0px #0000002E" }}
        className="bg-[#1C1C1C] rounded-[10px] w-full md:w-fit  px-4 py-6">
        <FaUserGroup className="text-[#F3CE1E] text-4xl" />
          <h2 className="text-[24px] font-[700] tracking-[2%] py-8 text-[#D8D8D8]">Mandatory Internships</h2>
          <p className="text-[#878787] tracking-wide max-w-xs text-[16px]">Students complete a 2-3 month internship with local or national tech companies or graphic design agencies, working on real-world projects such as web applications, client site optimization, advertising campaigns, or 3D product models.</p>
        </div>
        <div
style={{ boxShadow: "8px 8px 22.2px 0px #0000002E" }}
        className="bg-[#1C1C1C] rounded-[10px]  w-full md:w-fit px-4 py-6">
        <FaUserGroup className="text-[#F3CE1E] text-4xl" />
          <h2 className="text-[24px] font-[700] tracking-[2%] py-8 text-[#D8D8D8]">Collaborative Team Projects</h2>
          <p className="text-[#878787] tracking-wide max-w-xs text-[16px]">Students complete a 2-3 month internship with local or national tech companies or graphic design agencies, working on real-world projects such as web applications, client site optimization, advertising campaigns, or 3D product models.</p>
        </div>
        </div>
      </section>
      <div className="relative">
         <div
             style={{ boxShadow: '12px 13px 19.1px 0px #0000005E' }}
         className="flex justify-between border-b-[4px] sticky top-[4rem] py-8 px-4 md:px-12 bg-[#1C1C1C]   z-[70] ">
          <h1 className="text-[#D8D8D8] font-[800] tracking-[2%] text-[32px]  md:text-[64px] leading-[39.05px] md:leading-[78.09px]">Professional License in<br/>
          Web Development</h1>
          <p className="text-[#F3CE1E] hidden md:block tracking-[2%] text-[128px] font-800">01</p>
        </div>
        <div className="py-4 md:py-24  lg:py-4 md:px-12  md:max-w-7xl lg:px-12 lg:pt-12 lg:pb-[24rem]  lg:max-w-full 2xl:col-span-2">
        <div className="relative mt-12 px-12">
          <div className="h-[37px] w-[37px] absolute left-1 md:-left-4 rounded-full top-1  z-50 bg-[#F3CE1E]"></div>
          <div className="h-[21px] w-[21px] absolute left-3 md:-left-2  rounded-full top-[14rem] z-50 bg-[#F3CE1E]"></div>
          <div className="h-[37px] w-[37px] absolute left-1 md:-left-4   rounded-full bottom-[21.5rem] md:bottom-[17rem] z-50 bg-[#F3CE1E]"></div>
          <div className="bg-[#F3CE1E] w-[3px] h-[570px] md:h-[500px] absolute top-10 z-40 left-5 md:left-0"></div>
        <div>
          <h3 className="text-[24px] md:text-[48px] tracking-[2%] font-[800] text-[#F3CE1E] py-2">Objective</h3>
          <p className="font-[400] py-2 px-3  text-[#A0A0A0] max-w-xl rounded-[10px] leading-[31.92px] tracking-[2%]">To equip students with advanced knowledge of web technologies, programming, and project management techniques to build modern and efficient web applications.</p>
        </div>
        <div className="py-12">
          <h3 className="text-[24px] md:text-[48px] tracking-[2%] font-[800] text-[#F3CE1E] py-2">Key Competencies</h3>
          <p className="font-[400] py-2 px-3  text-[#A0A0A0] max-w-[40rem] rounded-[10px] leading-[31.92px] tracking-[2%]">
          Mastery of front-end and back-end development processes.<br/>
          Familiarity with popular frameworks such as React, Angular, and Laravel.<br/>
          Expertise in database management and API integration for seamless connectivity.<br/>
          Collaboration skills and experience working in teams using Agile methodologies.<br/>
      </p>
        </div>
        <div>
          <h3 className="font-[800] text-[24px] md:text-[48px] text-[#F3CE1E] tracking-[2%]">Program</h3>
          <p className="text-[#A0A0A0] tracking-[2%] mt-4 leading-[31.92px] font-[400] max-w-[40rem]"><span className="font-[600] text-[24px] tracking-[2%] text-[#D8D8D8]">Practical Workshops :</span> Students engage in hands-on projects focused on web design, UX/UI principles, and responsive development to meet modern standards.</p>
          <p className="text-[#A0A0A0] tracking-[2%] py-4 leading-[31.92px] font-[400] max-w-[40rem]"><span  className="font-[600] text-[24px] tracking-[2%] text-[#D8D8D8]">Internship Opportunities: </span> Partnerships with local and national IT companies provide students with real-world experience and industry exposure.</p>
          <p className="text-[#A0A0A0] tracking-[2%] leading-[31.92px] font-[400] max-w-[40rem]"><span  className="font-[600] text-[24px] tracking-[2%] text-[#D8D8D8]">Capstone Project:</span> The program concludes with the development of a fully functional web application, demonstrating the student’s skills and creativity.</p>
        </div>
        </div>

        </div></div>

        {/*  */}
        <div className="relative mb-32">
         <div      style={{ boxShadow: '12px 13px 19.1px 0px #0000005E' }}
         className="flex justify-between border-b-[4px] sticky top-[4rem]  py-8 px-4 md:px-12 bg-[#1C1C1C]   z-[70] ">

          <h1 className="text-[#D8D8D8] font-[800] tracking-[2%]  text-[32px]  md:text-[64px]  leading-[39.05px] md:leading-[78.09px]">Professional License<br/>
          in Infographie</h1>
          <p className="text-[#F3CE1E] hidden md:block tracking-[2%] text-[128px] font-800">02</p>
        </div>
        <div
        className="py-4 md:py-24  lg:py-4 md:px-12  md:max-w-7xl lg:px-12 lg:pt-12 lg:pb-[24rem]  lg:max-w-full 2xl:col-span-2"
        >
        <div className="relative mt-12 px-12">
        <div className="h-[37px] w-[37px] absolute left-1 md:-left-4 rounded-full top-1  z-50 bg-[#F3CE1E]"></div>
          <div className="h-[21px] w-[21px] absolute left-3 md:-left-2  rounded-full top-[14rem] z-50 bg-[#F3CE1E]"></div>
          <div className="h-[37px] w-[37px] absolute left-1 md:-left-4   rounded-full bottom-[21.5rem] md:bottom-[18.8rem] z-50 bg-[#F3CE1E]"></div>
          <div className="bg-[#F3CE1E] w-[3px] h-[550px] md:h-[530px] absolute top-10 z-40 left-5 md:left-0"></div>
        <div>
          <h3 className="text-[24px] md:text-[48px] tracking-[2%] font-[800] text-[#F3CE1E] py-2">Objective</h3>
          <p className="font-[400] py-2 px-3 text-[14px] md:text-md  text-[#A0A0A0] max-w-xl rounded-[10px] leading-[31.92px] tracking-[2%]">To train students in graphic design, digital art, and multimedia production, preparing them for careers in advertising, branding, and entertainment industries.</p>
        </div>
        <div className="py-12">
          <h3 className="text-[24px] md:text-[48px] tracking-[2%] font-[800] text-[#F3CE1E] py-2">Key Competencies</h3>
          <p className="font-[400] py-2 px-3  text-[#A0A0A0] max-w-[40rem] rounded-[10px] leading-[31.92px] tracking-[2%]">
          Proficiency in industry-standard graphic design tools such as Adobe Suite and Blender.<br/>
Animation and 3D modeling skills for multimedia and artistic projects.<br/>
Deep understanding of visual communication principles and their applications.<br/>
Creativity in crafting marketing materials and artistic content for diverse audiences.
      </p>
        </div>
        <div>
          <h3 className="font-[800] text-[24px] md:text-[48px] text-[#F3CE1E] tracking-[2%]">Program</h3>
          <p className="text-[#A0A0A0] tracking-[2%] mt-4 leading-[31.92px] font-[400] max-w-[40rem]"><span className="font-[600] text-[24px] tracking-[2%] text-[#D8D8D8]">Courses on Advanced Design Topics :</span> Branding, visual storytelling, and motion graphics are integral parts of the curriculum, enhancing both technical and creative skills.</p>
          <p className="text-[#A0A0A0] tracking-[2%] py-4 leading-[31.92px] font-[400] max-w-[40rem]"><span  className="font-[600] text-[24px] tracking-[2%] text-[#D8D8D8]">Real-World Projects :</span>  Collaborative assignments simulate professional scenarios, preparing students for industry challenges.</p>
          <p className="text-[#A0A0A0] tracking-[2%] leading-[31.92px] font-[400] max-w-[40rem]"><span  className="font-[600] text-[24px] tracking-[2%] text-[#D8D8D8]">Internships :</span> Students gain valuable experience by working with advertising agencies, media companies, or creative studios.</p>
        </div>
        </div>

</div>
        </div>
    </div>
    {/*    */}


  </div>
  </>
  )
}

export default page
