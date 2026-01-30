import { Button } from '@/components/ui/button'
import React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { VideoCarousel } from './video-carousel'


const OurProject = () => {
  return (
    <div className="relative h-fit w-full overflow-hidden">
    <div className="container mx-auto ">
    <div className=" pt-10 max-w-md mx-auto sm:max-w-xl md:max-w-7xl lg:px-12  lg:max-w-full xl:mr-0 2xl:col-span-2 ">

    <div className='flex flex-col gap-y-8 md:flex-row justify-between relative'>
    <div className='relative  bg-[#141414]  z-50 '>

        <div className=' text-[55px] md:text-[76.7px]  rounded-[5px] font-[700] text-[#FFFFFF] relative'>
        <div className='absolute left-0 top-[1rem] md:top-5  w-[125px] h-[53px] md:w-[170px] md:h-[69px] rounded-[5px]  bg-[#7d61f2] z-0 '>

</div>
          <span className=' px-2   rounded-[5px] relative z-20'>OUR</span> PROJECT</div>
        <p className='font-[500] text-[16px] tracking-[4%] leading-[21.28px] max-w-md mt-4 text-[#B6B6B6]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard </p>
    </div>
    <div
    className='flex flex-col md:flex-row gap-y-4 md:gap-y-0 md:gap-x-4 z-10 relative '>

  <div
    style={{
      // borderImage: 'linear-gradient(90deg, rgba(125, 97, 242, 0.35) 0%, rgba(72, 56, 140, 0.35) 101.92%)',
      borderImageSlice: 0.1,
      // borderRadius: '20px', // Apply border-radius here
    }}
    className="bg-[#7D61F212]     border-2 pl-4 pr-20 py-2 border-solid  border-[#7D61F259] rounded-[10px]  backdrop-blur-[41.2px]"
  >
    <h2 className='text-[#BEAEFF] font-[700] leading-[81.2px]  text-[67px]'>01</h2>
    <h3 className='font-[700] text-lg leading-5 text-[#FFFFFF] max-w-[12rem]'>Web and mobile development</h3>
    <div className="pt-16 md:pt-10 pb-4 flex items-center gap-4">
      <Button className="bg-[#7D61F2] hover:bg-[#7D61F2]/50 transition-all duration-500 ease-in-out rounded-[50px] gap-x-10 pl-4 pr-2 py-4 flex items-center">
        <span className="text-sm font-[700] tracking-[2%]">Show Our project</span>
        <div className="bg-white rounded-full w-[1.5rem] h-[1.5rem] flex items-center justify-center">
          <FiArrowRight className="text-[#7D61F2] text-7xl" />
        </div>
      </Button>
    </div>
  </div>

  <div
    style={{
      // borderImage: 'linear-gradient(90deg, rgba(125, 97, 242, 0.35) 0%, rgba(72, 56, 140, 0.35) 101.92%)',
      borderImageSlice: 1,
      borderRadius: '10px', // Apply border-radius here
    }}
    className="bg-[#7D61F212] border-2 pl-4   border-[#7D61F259] rounded-[10px] pr-20 py-2 backdrop-blur-[41.2px] flex flex-col  justify-between "
  >
    <div>
    <h2 className='font-[700] text-[67px] text-[#BEAEFF] leading-[81.2px]'>02</h2>
    <h3 className='font-[700] text-lg text-white'>Infographic</h3>
    </div>
    <div className="pt-16 md:pt-10 pb-4 flex items-center gap-4 ">
      <Button className="bg-[#7D61F2] hover:bg-[#7D61F2]/50 transition-all duration-500 ease-in-out rounded-[50px] gap-x-10 pl-4 pr-2 py-4 flex items-center">
        <span className="text-sm font-[700] tracking-[2%]">Show Our project</span>
        <div className="bg-white rounded-full w-[1.5rem] h-[1.5rem] flex items-center justify-center">
          <FiArrowRight className="text-[#7D61F2] text-7xl" />
        </div>
      </Button>
    </div>
  </div>
</div>
<div
      className="absolute left-0 md:right-10 bottom-24  w-[444px] md:w-[464px]  md:-bottom-0 z-0 flex  opacity-[0.61]
                 bg-[radial-gradient(ellipse_at_center,_rgba(125,97,242,0.3)_0%,_rgba(20,20,20,0)_100%)]
                 backdrop-blur-lg"
      style={{
        height: '237px',
      }}
    ></div>

    </div>


    </div>
    </div>
    <div className='md:py-12 '>
             <VideoCarousel/>
                 </div>
    </div>
  )
}

export default OurProject