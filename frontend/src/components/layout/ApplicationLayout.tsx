import {Outlet, useLocation} from "react-router-dom";
import {StepProgress} from "../ui/StepProgress.tsx";

export function ApplicationLayout(){
  const {pathname} = useLocation()

  let currentStep: 0 | 1 | 2 = 0;
  if (pathname === "/termspage") currentStep = 0;
  if (pathname === "/application") currentStep = 1;
  if (pathname === "/applicationsuccess") currentStep = 2;


  return(
    <div className="bg-background py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <StepProgress currentStep={currentStep}/>
        <Outlet/>
      </div>
    </div>
  )
}