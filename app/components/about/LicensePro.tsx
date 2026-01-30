  "use client "
  import { Button } from "@/components/ui/button"
  import Image from "next/image";
  import image from "@/public/images/Design sans titre (15).png"
  import { Jost } from "@next/font/google"
  import { FiArrowRight } from "react-icons/fi";
  import { motion, useInView, useAnimation, Variant } from "framer-motion";
  import { useEffect, useRef } from "react";



  import { AnimatedText } from "./AnimatedText";

  const jost = Jost({
    subsets: ['latin'], // يمكن تعديل الـ subsets حسب حاجتك
    weight: ['400', '500', '700'], // الأوزان المطلوبة
  });
  const LicensePro = () => {
    return (

      <div className="container mx-auto pt-64 pb-32">
      <div className="   pt-0 max-w-md mx-auto sm:max-w-xl md:max-w-7xl  lg:px-12  lg:max-w-full xl:mr-0 2xl:col-span-2 ">
      <div className="flex flex-col md:flex-row justify-between items-center gap-x-8 2xl:gap-x-32">
      <div className="relative z-10">
        <h2 className=" py-0 md:px-0 text-[40px] md:text-[3rem] text-[#FFFFFF] leading-[46.4px] md:leading-[55.68px] max-w-xl font-[700]">What is a <span className="text-[#BEAEFF]">professional
        lisence</span> In Algeria</h2>
        <p className="text-[#7B7B7B] py-8 font-[500] hidden md:block text-[15px] max-w-xs
  ">The Professional License System is a higher education system designed to qualify students to obtain a specialized academic degree ........</p>
  <div className="hidden md:block">
    <Button  className="bg-[#7D61F2] hover:bg-[#7D61F2]/50 transition-all duration-500 ease-in-out rounded-[50px] gap-x-10 pl-4 pr-2 py-6">
      <span className="text-sm font-[700] tracking-wide">SHOW OUR SPECIALTY</span>
      <div className="bg-white  rounded-full w-[2.5rem] h-[2.5rem] flex items-center justify-center cursor-pointer">
  <FiArrowRight className="text-[#7D61F2] hover:text-white text-3xl" />
</div>

    </Button>
  </div>
  <div className="hidden md:block">
  <div className="flex gap-x-32  py-12">
    <div className="flex flex-col items-center"><h2  className={`text-[24px] font-[500] text-[#E0E0E0A6] ${jost.className}`}>Student</h2><span className="font-[700] text-[38px] text-[#FFFFFF]">+3700</span></div>
    <div className="flex flex-col "><h2 className={`text-[24px] font-[500] text-[#E0E0E0A6] ${jost.className}`}>Specialty</h2><span className="font-[700] text-[38px] text-[#FFFFFF]">+10</span></div>
  </div>

          </div>
      </div>
      <div className="relative z-20  w-full  md:flex-1 pb-24 ">
      <div className='relative h-[443px]  '>
      <div className='absolute inset-0 custom-gradient  z-10 '></div>
      <div
    style={{
      background: '#1E1E1E52', // Background color with opacity
      height: 'fit-content',
      width: 'fit-content',
      paddingRight: '15px',
      paddingLeft: '15px',
      paddingTop: '10px',
      paddingBottom: '10px',
      border: '1px solid #686868A8', // Border color with opacity
      backdropFilter: 'blur(23.5px)',
      borderRadius: '30px 30px 0px 30px', // Rounded corners
      position: 'absolute', // Positioning the element absolutely
    }}
    className='absolute inset-0 left-3  rotate-[8.05deg] md:rotate-[1.29deg] md:left-[2rem] top-8 md:top-14 z-10' // Lower z-index for background
  >

<AnimatedText
  el="h2"
  text={["The Professional License System", "a higher education system?"]}
  className="font-[500] relative z-90 text-[9px] md:text-[12px] leading-[11.96px] md:leading-[15.96px] tracking-[2%] text-[#BCBCBC]  max-w-[10rem] md:max-w-[12rem]"
  startDelay={0}  // Custom delay of 2 seconds
  // repeatDelay={10000}
/>


  </div>


  <div
    style={{
      background: '#1E1E1E52', // Background color with opacity
      height: 'fit-content',
      width: 'fit-content',
      paddingRight: '15px',
      paddingLeft: '15px',
      paddingTop: '10px',
      paddingBottom: '10px',
      border: '1px solid #686868A8', // Border color with opacity
      backdropFilter: 'blur(23.5px)',
      borderRadius: '30px 30px 0px 30px', // Rounded corners
      transform: 'rotate(-9.22deg)', // Apply rotation
      position: 'absolute', // Positioning the element absolutely
    }}
    className='absolute  left-[1rem]  md:left-[2rem] bottom-[9rem] z-10' // Lower z-index for background
  >
    <AnimatedText
              el="h2"
              text={[
                "The Professional License System",
                "a higher education system?",
              ]}
              className="font-[500] relative z-90 text-[9px] md:text-[12px] leading-[11.96px] md:leading-[15.96px] tracking-[2%] text-[#BCBCBC] max-w-[10rem] md:max-w-[12rem]"
              // startDelay={15000}

              startDelay={10000}
              // repeatDelay={10000}
            />

  </div>


  <div
    style={{
      background: '#1E1E1E52', // Background color with opacity
      height: 'fit-content',
      width: 'fit-content',
      paddingRight: '15px',
      paddingLeft: '15px',
      paddingTop: '10px',
      paddingBottom: '10px',
      border: '1px solid #686868A8', // Border color with opacity
      backdropFilter: 'blur(23.5px)',
      borderRadius: '30px 30px 30px 0px', // Rounded corners
      transform: 'rotate(-8.6deg)', // Apply rotation
      position: 'absolute', // Positioning the element absolutely
    }}
    className='absolute  left-[11rem]  md:left-[20rem] bottom-[3rem] md:bottom-[5rem] z-10' // Lower z-index for background
  >
  <AnimatedText
              el="h2"
              text={[
                "The Professional License System",
                "a higher education system?",
              ]}
              className="font-[500] relative z-90 text-[9px] md:text-[12px] leading-[11.96px] md:leading-[15.96px] tracking-[2%] text-[#BCBCBC] max-w-[10rem] md:max-w-[12rem]"


              startDelay={15000}
              // repeatDelay={10000}
            />

  </div>

  <div
    style={{
      background: '#1E1E1E52', // Background color with opacity
      height: 'fit-content',
      width: 'fit-content',
      paddingRight: '15px',
      paddingLeft: '15px',
      paddingTop: '10px',
      paddingBottom: '10px',
      border: '1px solid #686868A8', // Border color with opacity
      backdropFilter: 'blur(23.5px)',
      borderRadius: '30px 30px 30px 0px', // Rounded corners
      transform: 'rotate(7.88deg)', // Apply rotation
      position: 'absolute', // Positioning the element absolutely
    }}
    className='absolute  md:left-[21rem] left-[11rem]  bottom-[14rem] md:bottom-[15rem] z-10' // Lower z-index for background
  >
  <AnimatedText
              el="h2"
              text={[
                "The Professional License System",
                "a higher education system?",
              ]}
              className="font-[500] relative z-90 text-[9px] md:text-[12px] leading-[11.96px] md:leading-[15.96px] tracking-[2%] text-[#BCBCBC] max-w-[10rem] md:max-w-[12rem]"
              startDelay={5000}
              // repeatDelay={10000}
            />

  </div>

      <div style={{
          background: 'linear-gradient(180deg,  #F3CE1E 0%, #45530E 100%)',}} className='absolute inset-0 left-[5.8rem] md:left-[11rem] rounded-t-full w-[212.8px]    z-0 '></div>
          <div className="absolute inset-0 left-[2rem] md:left-[8rem] ">
            <div className="relative h-[434px] w-[343px]">
            <Image
              src={image}
              alt="studentt"
              fill
              // sizes='(max-width:768px) 100vw,(max-width:1200px) 50vw, 33vw'
              priority
              className='   rounded filter saturate-0  object-cover'
            />
            </div>
            </div>
          </div>
      </div>

        </div>
        <div className="px-0 md:px-0 md:hidden">
      <p className="text-[#7B7B7B] pb-8  font-[500] md:hidden block text-[15px] max-w-xs
  ">The Professional License System is a higher education system designed to qualify students to obtain a specialized academic degree ........</p>
      <div className="md:hidden block">
    <Button  className="bg-[#7D61F2] hover:bg-[#7D61F2]/50 transition-all duration-500 ease-in-out rounded-[50px] gap-x-10 pl-4 pr-2 py-6">
      <span className="text-sm font-[700] tracking-wide">SHOW OUR SPECIALTY</span>
      <div className="bg-white  rounded-full w-[2.5rem] h-[2.5rem] flex items-center justify-center cursor-pointer">
  <FiArrowRight className="text-[#7D61F2] hover:text-white text-3xl" />
</div>

    </Button>
  </div>
  <div className="md:hidden block">
  <div className="flex gap-x-32  py-8">
    <div className="flex flex-col "><h2  className={`text-[24px] font-[500] text-[#E0E0E0A6] ${jost.className}`}>Student</h2><span className="font-[700] text-[38px] text-[#FFFFFF]">+3700</span></div>
    <div className="flex flex-col "><h2 className={`text-[24px] font-[500] text-[#E0E0E0A6] ${jost.className}`}>Specialty</h2><span className="font-[700] text-[38px] text-[#FFFFFF]">+10</span></div>
  </div>

          </div>
        </div>
        </div>



  {/*  */}

  {/*  */}
      </div>
    )
  }

  export default LicensePro
