"use client";
import {
  Movie,
  randomMoviesSet3,
  randomMoviesSet2,
} from "./project";
import {
  useScroll,
  useTransform,
  motion,
  useMotionValueEvent,
} from "framer-motion";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { useWindowSize } from "react-use";

export const VideoCarousel = () => {
  const { width, height } = useWindowSize();
  const carouselWrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: carouselWrapperRef,
    offset: ["start start", "end start"],
  });

  const maximumScale = useMemo(() => {
    const windowYRatio = height / width;
    const xScale = 1.66667;
    const yScale = xScale * (16 / 9) * windowYRatio;
    return Math.max(xScale, yScale);
  }, [width, height]);

  const scale = useTransform(
    scrollYProgress,
    [0.3, 0.5, 0.66],
    [maximumScale * 1.1, maximumScale, 1],
  );

  const postersOpacity = useTransform(scrollYProgress, [0.64, 0.66], [0, 1]);
  const posterTranslateXLeft = useTransform(
    scrollYProgress,
    [0.64, 0.66],
    [-20, 0],
  );
  const posterTranslateXRight = useTransform(
    scrollYProgress,
    [0.64, 0.66],
    [20, 0],
  );

  const [carouselVariant, setCarouselVariant] = useState<"inactive" | "active">(
    "inactive",
  );
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (progress >= 0.67) {
      setCarouselVariant("active");
    } else {
      setCarouselVariant("inactive");
    }
  });

  return (
    <motion.div animate={carouselVariant} className="bg- py-32 pb-64 md:py-16">
      <motion.div
        // variants={{
        //   active: { opacity: 1, y: 0 },
        //   inactive: { opacity: 0, y: 20 },
        // }}
        transition={{ duration: 0.4 }}
        className="-mt-[calc((100vh-(300px*(16/9)))/2)] space-y-3 pt-4 md:-mt-[calc((100vh-(60vw*(9/16)))/2)]"
      >
        {/* <SmallVideoCarousel movies={randomMoviesSet1} /> */}
        <div className=" flex flex-col">
        <div className="[--carousel-offset:-32px] [--duration:74s] ">
          <SmallVideoCarousel movies={randomMoviesSet2} />
        </div>
        <div className="[--carousel-offset:-32px] md:hidden [--duration:64s]">
        <SmallVideoCarousel movies={randomMoviesSet3} />
        </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const SmallVideoCarousel = ({ movies }: { movies: Movie[] }) => {
  return (
    <div className="overflow-clip py-[1rem] md:py-[15rem] ">
      <div
  className="absolute left-0 opacity-[15%] md:opacity-[18%] bottom-[10rem] md:left-[329px] md:top-[40px]"
      style={{
        width: '799px',
        height: '799px',
        // gap: '0px',

        background: 'radial-gradient(30% 30% at 70% 70%, rgba(92, 55, 250, 0.8) 0%, rgba(20, 20, 20, 0) 100%)',
        backdropFilter: 'blur(103.9000015258789px)',
        // background: 'radial-gradient(50% 50% at 50% 50%, rgba(92, 55, 250, 0.8) 0%, rgba(20, 20, 20, 0) 100%)',
        // backdropFilter: 'blur(103.9px)',
      }}
    ></div>
     <div
        className="hidden md:block"
      style={{
        width: '800px',
        height: '899px',
        left: '909px',
        bottom:'-3px',

        // gap: '0px',
        opacity: 0.18,
        background: 'radial-gradient(30% 30% at 70% 70%, rgba(92, 55, 250, 0.8) 0%, rgba(20, 20, 20, 0) 100%)',
        backdropFilter: 'blur(103.9px)',
        position: 'absolute', // Ensure correct positioning
      }}
    ></div>
          <div
          className="hidden md:block"
      style={{
        width: '800px',
        height: '799px',
        right: '1029px',
        top:'180px',
        // gap: '0px',
        opacity: 0.18,
        background: 'radial-gradient(30% 30% at 70% 70%, rgba(92, 55, 250, 0.8) 0%, rgba(20, 20, 20, 0) 100%)',
        backdropFilter: 'blur(103.9px)',
        position: 'absolute', // Ensure correct positioning
      }}
    ></div>
      <div className="animate-carousel-move  relative left-[var(--carousel-offset,0px)] flex gap-3">
        {movies.map((movie, index) => (
          <div
            className=" rounded-[10px] overflow-hidden relative  h-[172px] w-[275px]  shrink-0  "
            style={{ boxShadow: '12px 13px 19.1px 0px #0000005E' }}
            key={`${movie.name}-${index}`}
          >
            <Image
              fill
              priority
              className="h-full w-full rounded-[10px]   object-cover"
              src={movie.poster}
              alt={movie.name}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
