"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils"

export function LampDemo({link,isActive}) {
  return (
    <LampContainer isActive={isActive} >
    <motion.h1
      className={`capitalize text-md ${isActive ? 'bg-[#7D61F2]':'bg-[#5F5F5F]'}   duration-500  bg-clip-text text-center text-md font-medium tracking-tight text-transparent md:text-md`}
    >
      {link}
    </motion.h1>
  </LampContainer>
  );
}

export const LampContainer = ({
  isActive,
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex min-h-fit py-5 w-[8rem]  flex-col items-center justify-center overflow-hidden bg-[#1E1E1E]  rounded-md z-0",
        className
      )}
    >


     {isActive &&<div className="relative  flex w-full flex-1 scale-y-125 translate-y-[7.6rem] items-center justify-center isolate z-0">
        <motion.div
          initial={{ opacity: 0.5, width: "0rem" }}
          whileInView={{ opacity: 1, width: "4rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto right-1/2 h-56 overflow-visible w-[4rem] bg-gradient-conic from-[#7D61F2] via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute w-[100%] left-0 bg-[#1E1E1E] h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute w-40 h-[100%] left-0 bg-[#1E1E1E] bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0.5, width: "0rem" }}
          whileInView={{ opacity: 1, width: "4rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto left-1/2 h-56 w-[4rem] bg-gradient-conic from-transparent via-transparent to-[#7D61F2] text-white [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute w-40 h-[100%] right-0 bg-[#1E1E1E] bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute w-[100%] right-0 bg-[#1E1E1E] h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        <motion.div
          initial={{ width: "0rem" }}
          whileInView={{ width: "4rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 h-0.5 w-[4rem] -translate-y-[7rem] bg-[#7D61F2]"
        ></motion.div>

        {/* <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-[#1E1E1E]"></div> */}
      </div>}

      {/* <div className="relative z-50 flex -translate-y-[26rem] flex-col items-center px-5">
        {children}
      </div> */}
      <div className="relative z-50 flex  flex-col items-center px-5">
        {children}
      </div>
    </div>
  );
};
