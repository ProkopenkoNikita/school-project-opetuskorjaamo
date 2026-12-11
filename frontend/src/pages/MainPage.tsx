import {Hero} from "../components/home/Hero.tsx";
import {ServiceInfoSection} from "../components/home/ServiceInfoSection.tsx";
import {VisitorInfo} from "../components/home/VisitorInfo.tsx";

export function MainPage() {
  return(
   <>
     <Hero/>
     <ServiceInfoSection/>
     <VisitorInfo/>
   </>
  )
}