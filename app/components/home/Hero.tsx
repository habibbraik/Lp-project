import Image from "next/image"
import image from "@/public/images/Design sans titre (14).png"
import image2 from "@/public/images/Design sans titre (2).png"
import { FiPenTool } from "react-icons/fi";
import Container from "../global/Container"
import ChatFAQ from "./ChatFAQ";


const Hero = () => {

  return (

<section className="relative  bg-[#141414]  ">

{/* >    <Container className="py-8"> */}
<div className="mx-auto max-w-7xl pt-8 ">
    <div className="relative h-fit ">
    <div>
        <div className="text-[36px] md:text-[3rem]    text-[#FFFFFF] md:leading-[3.9275rem]  text-center font-[700]">Professional License
<div>
<span className="bg-[#7d61f2] px-1  py-0 md:py-[0.0625rem]   rounded-[0.375rem] ">web development</span> and <div className="relative md:border-[4px] md:border-[#7D61F2] inline-block">
  {/* <!-- Background --> */}
  <div className="absolute inset-0 top-1 md:top-0  border-[#7D61F2] border-[3px] sm:hidden bg-[#7D61F226] h-[47.97px]  md:h-full z-10"></div>
  <div className="absolute inset-0 top-2 md:top-0   hidden sm:block bg-[#7D61F226] h-[47.97px]  md:h-full z-10"></div>
  {/* <!-- Text --> */}
  {/* <span className="absolute  h-[0.4075rem] w-[0.3569rem] md:h-[0.6075rem] md:w-[0.5569rem] border border-[#7D61F2] -left-[0.25rem] -top-[0.255rem] md:-left-[0.4rem] md:-bottom-[0.455rem] bg-[#7D61F2] z-30"></span>
  <span className="absolute  h-[0.4075rem] w-[0.3569rem] md:h-[0.6075rem] md:w-[0.5569rem] border border-[#7D61F2] -left-[0.25rem] -bottom-[0.255rem] md:-left-[0.4rem] md:-bottom-[0.455rem] bg-[#7D61F2] z-30"></span> */}
  <span className="absolute  h-[0.4075rem] w-[0.3569rem] sm:h-[0.6075rem] sm:w-[0.5569rem] border border-[#7D61F2] -left-[0.1rem] top-[0.155rem]   sm:-left-[0.4rem] sm:-top-[0.455rem] bg-[#7D61F2] z-30"></span>
  <span className="absolute  h-[0.4075rem] w-[0.3569rem] sm:h-[0.6075rem] sm:w-[0.5569rem] border border-[#7D61F2] -left-[0.1rem] bottom-[0rem] sm:-left-[0.4rem] sm:-bottom-[0.455rem] bg-[#7D61F2] z-30"></span>
  <span className="absolute  h-[0.4075rem] w-[0.3569rem] sm:h-[0.6075rem] sm:w-[0.5569rem] border border-[#7D61F2] -right-[0.1rem] top-[0.155rem]   sm:-right-[0.4rem] sm:-top-[0.455rem] bg-[#7D61F2] z-30"></span>
  <span className="absolute  h-[0.4075rem] w-[0.3569rem] sm:h-[0.6075rem] sm:w-[0.5569rem] border border-[#7D61F2] -right-[0.1rem] bottom-[0rem] sm:-right-[0.4rem] sm:-bottom-[0.455rem] bg-[#7D61F2] z-30"></span>
  <span className="relative z-0 px-2 tracking-wide  ">infographic</span>
  <div>
  <FiPenTool className="absolute -right-5 sm:-right-[2.2rem] -bottom-[1.2rem] sm:-bottom-9 text-2xl md:text-4xl text-[#7D61F2]" />
  </div>
</div></div>
</div></div>
<div className="flex justify-between items-center pl-[14.5rem] pr-[14rem] py-24  ">
    <p className="text-[#8C8C8C] hidden md:block font-[500] text-xs leading-[0.9975rem] tracking-[2%] max-w-[14rem]">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard </p>
    <p className="text-[#8C8C8C] hidden md:block  font-[500] text-xs leading-[0.9975rem] tracking-[2%] max-w-[14rem]">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard </p>
</div>

<div className="absolute hidden  sm:block top-[1.8rem] left-2 xl:right-64  z-50 md:z-0  w-full">
<div className='relative  h-[32rem] z-50 md:z-0  custom-gradient' >
  {/* Overlay */}
  {/* <div className='absolute inset-0 custom-gradient  z-10 '></div> */}

  {/* Image */}
  <Image
    src={image}
    alt="student"
    fill
    priority
    className='w-full filter saturate-0  rounded object-cover'
  />
</div>
</div>
<div className="absolute block md:hidden  top-[6rem] left-4  z-50 md:z-0  w-full">
<div className='relative   h-[32rem]   z-50 md:z-0  custom-gradient' >
  {/* Overlay */}
  {/* <div className='absolute inset-0 custom-gradient  z-10 '></div> */}

  {/* Image */}
  <Image
    src={image2}
    alt="student2"
    fill
    priority
    className='w-full filter saturate-0  rounded object-cover'
  />
</div>

<div>

</div>
</div>
</div>
{/* // </Container> */}
</div>
<div className="w-full flex justify-end absolute -bottom-[12.5rem] md:bottom-0 right-[0.5rem] md:right-10
 z-[90]">
     <ChatFAQ/>
     </div>
</section>

  )
}

export default Hero