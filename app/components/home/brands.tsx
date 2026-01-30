import React from "react";

const Brands = () => {
  return (
    <div className="bg-[#1E1E1E]  rotate-[-1.5deg] z-50 md:z-30 absolute h-fit   -bottom-[10rem] md:-bottom-[2.7rem] w-full">
      <div className="container mx-auto  ">
      <div className="wrapper">
        <div className="marquee fadeout-horizontal " style={{ "--numItems": "14" }}>
          <div className="marquee-track">
            <div className="marquee-item" style={{ "--item-position": "2" }}>
              <span className="flex-shrink-0">UI/UX DESIGN</span>
            </div>
            <div className="marquee-item" style={{ "--item-position": "4" }}>
              <p className="flex-shrink-0">FRONTEND DEVLOPEMENT </p>
            </div>
            <div className="marquee-item" style={{ "--item-position": "6" }}>
              <span className="flex-shrink-0">GRAPHIC DESIGN</span>
            </div>
            <div className="marquee-item" style={{ "--item-position": "8" }}>
              <p className="flex-shrink-0">BACKEND DEVLOPEMENT</p>
            </div>
            <div className="marquee-item" style={{ "--item-position": "10" }}>
              <span className="flex-shrink-0">2D ANIMATION</span>
            </div>

            <div className="marquee-item" style={{ "--item-position": "12" }}>
              <p className="flex-shrink-0">UI/UX DESIGN</p>
            </div>


            <div className="marquee-item" style={{ "--item-position": "14" }}>
              <span className="flex-shrink-0">2D ANIMATION</span>
            </div>

          </div>
        </div>
      </div>
    </div>
    <div
         style={{
      // height: '100vh',
      // width: '100%',
      background: 'linear-gradient(360deg, #141414 0%, rgba(20, 20, 20, 0) 100%)',
    }}
     className="absolute bottom-[4.2rem] rotate-[0deg] z-10 w-[80%]  md:w-[30%] left-1/5 md:left-1/3  h-[130px]">


    </div>
    </div>
  );
};

export default Brands;
