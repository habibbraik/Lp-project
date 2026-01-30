"use client"

import { useState, useEffect, useRef } from 'react';

import Image from "next/image";
// /images/23c2dea56348e4a16d771140acbb180d 1.png

import image2 from "@/public/images/069163fc4ee825fd62f299036a396cc7 1.jpg";
import image3 from "@/public/images/e6545bf284a88b10e1e2adbd0d88fff1.jpg";
import image4 from "@/public/images/141ce8d6265f1bbc5dde46892fb35342.jpg";
import image6 from "@/public/images/23c2dea56348e4a16d771140acbb180d.jpg";
import image7 from "@/public/images/882a65792d98aac6877a1c907cb7f580.jpg";
import image8 from "@/public/images/8e490438b825df44c6da3766697ea606.jpg";
import image5 from "@/public/images/265273b1dd2e1d8dc5ae43ffbc5a1da2.jpg";
import image from "@/public/images/dd1db2d7c51151d0f22dfdc08dd7f7ef.png"
import { HiArrowLongDown } from "react-icons/hi2";
import { LuMousePointer2 } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import { LampDemo3 } from "@/components/ui/lamp3";
const project = () => {
  const [loaded, setLoaded] = useState(false);
  const [radius, setRadius] = useState(40); // Default radius for small screens

  useEffect(() => {
    // Define the media query for medium screens and above
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    // Function to update radius based on screen size
    const handleScreenSizeChange = () => {
      setRadius(mediaQuery.matches ? 40 : 30); // 40 for md and above, 10 for smaller
    };

    // Initial check and set listener
    handleScreenSizeChange();
    mediaQuery.addEventListener("change", handleScreenSizeChange);

    // Cleanup listener on unmount
    return () => {
      mediaQuery.removeEventListener("change", handleScreenSizeChange);
    };
  }, []);

  useEffect(() => {
    // Trigger the animation after the component is mounted
    setLoaded(true);
  }, []);

  const boxRef = useRef(null);
  const anotherBoxRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [anotherInView, setAnotherInView] = useState(false); //

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // When the top of the box is in the viewport, change the color
        setInView(entry.isIntersecting);
      },
      {
        rootMargin: "-80px 0px -100% 0px", // Trigger when the top of the box touches the top of the viewport
        threshold: 0, // Trigger when 0% of the box is visible
      }
    );
    const observer2 = new IntersectionObserver(
      ([entry]) => {
        setAnotherInView(entry.isIntersecting); // Update state for the second section
      },
      {
        rootMargin: "-80px 0px -100% 0px", // Same margin for the second section
        threshold: 0,
      }
    );

    if (anotherBoxRef.current) {
      observer2.observe(anotherBoxRef.current);
    }

    if (boxRef.current) {
      observer.observe(boxRef.current);
    }

    return () => {
      if (boxRef.current) {
        observer.unobserve(boxRef.current);
      }
      if (anotherBoxRef.current) {
        observer2.unobserve(anotherBoxRef.current);
      }
    };
  }, []);



  const text = "     s c r o l l a n d s h o w o u r p r o j e c t s";
  let adjustedRadius: number = radius; // Rename to avoid conflict, if necessary radius as needed
  const letters = text.split("");
  return (




         <div className="container mx-auto  ">
         <div className="  pt-32 max-w-md mx-auto sm:max-w-xl md:max-w-7xl lg:px-12 lg:max-w-full xl:mr-0 2xl:col-span-2 ">
         <LampDemo3/>
          </div>
     




{/*  */}{/*  */}{/*  */}



{/*  */}{/*  */}{/*  */}

    {/*  */}
          </div>





  )
}

export default project


export const SingleOurvisionMarketa=[
  {
    num:"01",
    title:"MARKETA",
    num1:"01",
    num2:"02",
    num3:"03",
    paragrapheOne:"Increase brand and product awareness.",
    paragrapheTwo:"Increase the number of clients and customers.",
    paragrapheThree:"Measure and analyze the performance of marketing campaigns and improve them"

  },
  {
    num:"02",
    title:"SAKORAX",
    num1:"01",
    num2:"02",
    num3:"03",
    paragrapheOne:"Developing a strong and effective distribution network at the international level.",
    paragrapheTwo:"Providing high quality products and meeting customer needs in international markets.",
    paragrapheThree:"Building strong relationships with importers and business partners in international markets."

  },
  {
    num:"03",
    title:"FARMORICA",
    num1:"01",
    num2:"02",
    num3:"03",
    paragrapheOne:"Improving the production and farming process to achieve higher efficiency.",
    paragrapheTwo:"Providing healthy, safe and high quality products to customers.",
    paragrapheThree:"Develop new varieties or improve existing varieties."

  },
  {
    num:"04",
    title:"AQUARICA",
    num1:"01",
    num2:"02",
    num3:"03",
    paragrapheOne:"Improve water quality for agricultural or industrial use.",
    paragrapheTwo:"Reducing water pollution and preserving the environment.",
    paragrapheThree:"Providing effective and economical solutions for water purification.."

  },
  {
    num:"05",
    title:"SAKORA STRATEGY  ",
    num1:"01",
    num2:"02",
    num3:"03",
    paragrapheOne:"Develop effective pricing strategies appropriate to the market.",
    paragrapheTwo:"Improving marketing and promotion processes to increase revenues.",
    paragrapheThree:"Providing consulting services to clients to improve their business performance."

  }
]




