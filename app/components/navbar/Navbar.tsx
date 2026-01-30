"use client"
import Link from "next/link"
import { Jost } from "@next/font/google"
import Logo from "./Logo"
import { Button } from "@/components/ui/button"
import { IoMdStar } from "react-icons/io";
import { links } from "@/utils/links";
import { LampDemo } from "@/components/ui/lamp"
import { usePathname } from "next/navigation"


const jost = Jost({
    subsets: ['latin'], // يمكن تعديل الـ subsets حسب حاجتك
    weight: ['400', '500', '700'], // الأوزان المطلوبة
  });

const Navbar = () => {
    const pathname = usePathname();
  return (

    <nav  className={`border-b-[#47474766] fixed   top-0 w-full  z-[99] border-b-[1px] bg-[#1E1E1E] `}>
    <div className="container mx-auto ">
    <div className="flex justify-between items-center   max-w-md mx-auto sm:max-w-xl md:max-w-9xl lg:px-10  lg:max-w-full xl:mr-0 2xl:col-span-2 ">
<Logo/>
<div className="flex  items-center ">
    {links.map((link)=>{
         const isActivePage = pathname === link.href;
         const variant = isActivePage ? "text-[#7D61F2]" : "text-[#5F5F5F]" ;
         return(
        <Link key={link.href}  href={link.href} className={`capitalize text-md hover:text-[#7D61F2]  duration-500 font-[500]   active:text-white ${variant}`}>
          <LampDemo link={link.label} isActive={isActivePage} />
          </Link>
    )
    })}
    {/* <LampDemo link="Home" isActive={isActivePage} />
    <LampDemo link="Lp ves" isActive={false} />
    <LampDemo link="Lp service" isActive={false} />
    <LampDemo link="Lp project"isActive={false} /> */}
</div>

<div className="relative">
<Link
    href='/contact'
    className ="absolute top-1/2 left-1/2 opacity-0 transform  -translate-x-1/2 -translate-y-1/2  w-full z-50"
    >
d
    </Link>
<Button asChild
className="  bg-gradient-to-b   from-[#7D61F2] to-[#4D37A9] rounded-[8px] px-4  text-sm  "
>
<Link
    href='/contact'
    className ="    text-sm "
    >
    Contact us
    </Link>

</Button>
<div className="absolute inset-0 z-10">
<IoMdStar
  className=" w-[0.6rem] h-[0.6rem]   text-[#F7F7F7] "
  style={{ transform: "rotate(22.57deg)" ,filter: "drop-shadow(0px 0px 4px #7D61F2)",
    animation: "scale-up-down-opacity 1.8s infinite ease-in-out",
  }}

  />
<style jsx>{`
        @keyframes scale-up-down-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
        }
        @keyframes scale-down-up-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
          50% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
        }
      `}</style>
</div>
<div
 className="absolute -top-[0.3rem]  -left-[0.1rem] z-10">
<IoMdStar className=" w-[0.4rem] h-[0.4rem] text-[#F7F7F7] "
  style={{ transform: "rotate(5.14deg)" ,filter: "drop-shadow(0px 0px 4px #7D61F2)",
    animation: "scale-up-down-opacity 1.8s infinite ease-in-out",

  }}
/>
<style jsx>{`
        @keyframes scale-up-down-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
        }
      `}</style>
</div>
<div className="absolute top-[0.1rem] -left-[0.2rem] z-10">
<IoMdStar className=" w-[0.3rem] h-[0.3rem] text-[#F7F7F7] "
  style={{ transform: "rotate(5.14deg)" ,filter: "drop-shadow(0px 0px 4px #7D61F2)",
    animation: "scale-up-down-opacity 1.8s infinite ease-in-out",
  }}
/>
<style jsx>{`
        @keyframes scale-up-down-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
        }
      `}</style>
</div>



<div className="absolute bottom-0 right-0 z-10">
<IoMdStar
  className=" w-[0.6rem] h-[0.6rem]   text-[#F7F7F7] "
  style={{ transform: "rotate(22.57deg)" ,filter: "drop-shadow(0px 0px 4px #7D61F2)",
    animation: "scale-down-up-opacity 1.8s infinite ease-in-out",
  }} />
<style jsx>{`
        @keyframes scale-up-down-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
        }
        @keyframes scale-down-up-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
          50% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
        }
      `}</style>
</div>
<div
 className="absolute -bottom-[0.3rem]  -right-[0.1rem] z-10">
<IoMdStar className=" w-[0.4rem] h-[0.4rem] text-[#F7F7F7] "
  style={{ transform: "rotate(5.14deg)" ,filter: "drop-shadow(0px 0px 4px #7D61F2)",
    animation: "scale-down-up-opacity 1.8s infinite ease-in-out",
  }}
/>
<style jsx>{`
        @keyframes scale-up-down-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
        }
        @keyframes scale-down-up-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
          50% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
        }
      `}</style>
</div>
<div className="absolute bottom-[0.1rem] -right-[0.2rem] z-10">
<IoMdStar className=" w-[0.3rem] h-[0.3rem] text-[#F7F7F7] "
  style={{ transform: "rotate(5.14deg)" ,filter: "drop-shadow(0px 0px 4px #7D61F2)",
    animation: "scale-down-up-opacity 1.8s infinite ease-in-out",
  }}
/>
<style jsx>{`
        @keyframes scale-up-down-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
        }
        @keyframes scale-down-up-opacity {
          0%, 100% {
            transform: rotate(22.57deg) scale(1.2);
            opacity: 1;
          }
          50% {
            transform: rotate(22.57deg) scale(1);
            opacity: 0.3;
          }
        }
      `}</style>

</div>


</div>

    </div>
    </div>
</nav>
  )
}

export default Navbar