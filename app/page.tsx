import { LampDemo } from "@/components/ui/lamp";
import LicensePro from "./components/about/LicensePro";
import Brands from "./components/home/brands";
import Hero from "./components/home/Hero";
import ChooseSpecialty from "./components/Lp/chooseSpecialty";
import OurProject from "./components/projects/OurProject";
import Footer from "./components/global/footer";



export default function Home() {
  return (
    <section className=" overflow-hidden scroll-box">
    <div className="relative pb-32 z-50 scroll-box   " >
     <Hero/>
     <Brands/>

    </div>
    <div className="relative z-30">
         <LicensePro />
         <ChooseSpecialty/>
         <OurProject/>
    </div>
    </section>
  );
}
