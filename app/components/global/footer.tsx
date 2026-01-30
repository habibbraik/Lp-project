"use client"
import Image from "next/image"
import { FaLinkedinIn } from "react-icons/fa";
import image3 from "@/public/images/Group 4 (1).png"
import { usePathname } from "next/navigation";
const Footer = () => {
    const pathname = usePathname()
  return (
    <div className="relative">
        <div className="absolute -translate-y-[60%] w-full">
            <h2 className="text-[#1D1D1D]  font-[800]
text-[53px] md:text-[180px] 2xl:text-[200px] w-fit mx-auto   ">GET IN TOUCH</h2>
        </div>
        <div
         style={{
            boxShadow: '0px -32px 83.1px 0px #121212',
          }}
        className="relative z-20 rounded-tl-[30px] rounded-tr-[30px] border-t border-gray-500/60">
    <div className="py-4  md:py-24  lg:py-4 xl:px-32 rounded-tl-[30px] rounded-tr-[30px]  bg-[#191919] sm:max-w-xl md:max-w-7xl  lg:max-w-full 2xl:col-span-2">
        <div className="flex w-full justify-center py-12">
        <div className='relative  w-[88.82px] h-[86.9px] md:w-[118.4px]  md:h-[115.84px]' >
  {/* Overlay */}
  {/* <div className='absolute inset-0 custom-gradient  z-10 '></div> */}

  {/* Image */}
  <Image
    src={image3}
    alt="Logo"
    fill
    priority
    className=' object-cover w-full h-full'
  />
</div>
        </div>
        <div className="py-4 border-b-[0.5px] border-b-[#7D61F2]">
            <ul className="flex flex-col items-center  md:items-start gap-y-12 md:gap-y-0 md:flex-row md:gap-x-12 w-fit mx-auto">
                <li className={`font-[600] text-xl hover:text-[#7D61F2] cursor-pointer duration-500  ${
          pathname === '/' ? 'text-[#7D61F2]' : 'text-[#808080]'
        }`}>Home</li>
                <li className={`font-[600] text-xl hover:text-[#7D61F2] cursor-pointer duration-500 ${
          pathname === '/about' ? 'text-[#7D61F2]' : 'text-[#808080]'
                }`}>About</li>
                <li className={`font-[600] text-xl hover:text-[#7D61F2] cursor-pointer duration-500 ${
          pathname === '/service' ? 'text-[#7D61F2]' : 'text-[#808080]'
        }`}>Service</li>
                <li className={`font-[600] text-xl hover:text-[#7D61F2] cursor-pointer duration-500 ${
          pathname === '/project' ? 'text-[#7D61F2]' : 'text-[#808080]'
        }`}>Project</li>
                <li className={`font-[600] text-xl hover:text-[#7D61F2] cursor-pointer duration-500  ${
          pathname === '/contact' ? 'text-[#7D61F2]' : 'text-[#808080]'
        }`}>Contact</li>
            </ul>
        </div>
        <div className="py-4">
            <ul className="flex flex-col py-12 md:py-0 items-center md:items-start gap-y-12 md:gap-y-0 md:flex-row md:gap-x-12 w-full md:justify-around">
                <li className="font-[700] text-[15px] hover:text-[#7D61F2]  cursor-pointer text-[#545454]">UI/UX Design</li>
                <li className="font-[700] text-[15px] hover:text-[#7D61F2] duration-500 cursor-pointer text-[#545454]">Graphic Design</li>
                <li className="font-[700] text-[15px] hover:text-[#7D61F2] duration-500 cursor-pointer text-[#545454]">2D&3D Design</li>
                <li className="font-[700] text-[15px] hover:text-[#7D61F2] duration-500 cursor-pointer text-[#545454]">FrontEnd Dev Web</li>
                <li className="font-[700] text-[15px] hover:text-[#7D61F2] duration-500 cursor-pointer text-[#545454]">BackEnd Dev Web</li>
            </ul>
        </div>

        <div className="py-4">
            <ul className="flex flex-col gap-y-8 md:gap-y-0 md:flex-row md:gap-x-8 w-fit mx-auto  max-w-[20rem]">
                <li className="flex justify-center items-center bg-[#1D1D1D] border border-[#34343480] rounded-full cursor-pointer w-[50px] h-[50px]"><FaLinkedinIn className="text-[#545454]" /></li>
                <li className="flex justify-center items-center bg-[#1D1D1D] border border-[#34343480] rounded-full cursor-pointer w-[50px] h-[50px]"><FaLinkedinIn className="text-[#545454]" /></li>
                <li className="flex justify-center items-center bg-[#1D1D1D] border border-[#34343480] rounded-full cursor-pointer w-[50px] h-[50px]"><FaLinkedinIn className="text-[#545454]" /></li>
                <li className="flex justify-center items-center bg-[#1D1D1D] border border-[#34343480] rounded-full cursor-pointer w-[50px] h-[50px]"><FaLinkedinIn className="text-[#545454]" /></li>
            </ul>
        </div>
          <p className="text-[#3B3B3B] text-[15px] font-[700] w-fit mx-auto  py-12 md:py-4">L’utilisation du sigle © (copyright) est-elle soumise à autorisation</p>
    </div>
    </div></div>
  )
}

export default Footer