import {Hero} from "../components/layout/Hero.tsx";
import {ServiceInfoSection} from "../components/layout/ServiceInfoSection.tsx";
import {VisitorInfo} from "../components/layout/VisitorInfo.tsx";

export function MainPage() {
  return(
   <>
     <Hero/>
     <ServiceInfoSection/>
     <VisitorInfo/>
   </>
  )
}