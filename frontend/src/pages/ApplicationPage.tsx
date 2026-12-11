import {AlertCircle} from "lucide-react";
import {Link} from "react-router-dom";
import {Application} from "../components/application/Application.tsx";

export function ApplicationPage() {
  const hasAcceptedTerms = sessionStorage.getItem("termsAccepted") === "true"

  if(!hasAcceptedTerms){
    return(
      <div className="mx-auto max-w-lg rounded-xl border bg-card p-6 text-center shadow-sm md:p-8">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-destructive-soft text-destructive">
          <AlertCircle className="size-6" aria-hidden="true"/>
        </div>
        <h1 className="mt-4 font-heading text-xl font-bold text-foreground">Palveluehdot on hyväksyttävä ensin</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Ennen kuin voit täyttää hakemuksen, sinun tulee tutustua opetuskorjaamon palveluehtoihin ja hyväksyä ne.</p>
        <Link
          to="/termspage"
          className="mt-6 inline-flex items-center gap-2 rounded-md  bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
        >
          <span>Siirry palveluehtoihin</span>
        </Link>
      </div>
    )
  }

  return (
    <Application/>
  )
}