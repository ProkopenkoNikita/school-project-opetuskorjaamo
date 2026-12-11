import {TermsOfService} from "../components/terms/TermsOfService.tsx";
import {TermsAcceptanceBox} from "../components/terms/TermsAcceptanceBox.tsx";

export function TermsPage() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px] lg:gap-12">
      <TermsOfService />
      <TermsAcceptanceBox/>
    </div>
  )
}