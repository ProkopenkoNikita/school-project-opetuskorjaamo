import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {AlertCircle} from "lucide-react";
import {StartApplyButton} from "../ui/StartApplyButton.tsx";

export function TermsAcceptanceBox() {
  const [isAccepted, setIsAccepted] = useState(
    () => sessionStorage.getItem("termsAccepted") === "true"
  )
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  const handleCheckboxChange = (checked: boolean) => {
    setIsAccepted(checked)
    if (checked) {
      setError(false)
      sessionStorage.setItem("termsAccepted", "true")
      sessionStorage.setItem("termsAcceptedAt", new Date().toISOString())
    } else {
      sessionStorage.removeItem("termsAccepted")
      sessionStorage.removeItem("termsAcceptedAt")
    }
  }

  const handleContinue = () => {
    if (!isAccepted) {
      setError(true)
      return
    }
    navigate("/application")
  }

  return (
    <aside className="sticky top-24 rounded-xl border bg-card p-6 shadow-sm">
      <h2 className="font-heading text-lg font-bold text-foreground">Palveluehtojen
        hyväksyminen
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground"> Ehdoista
        näet, miten opetuskorjaamo toimii ja mitä hakemuksen lähettäminen
        tarkoittaa.
      </p>
      <label
        className={`mt-5 flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition ${
          error
            ? "border-destructive bg-destructive-soft/40"
            : "bg-background hover:border-primary/40"
        }`}
      >
        <input
          type="checkbox"
          checked={isAccepted}
          onChange={(e) => handleCheckboxChange(e.target.checked)}
          className="mt-0.5 size-4 shrink-0 cursor-pointer accent-primary"
        />
        <span className="text-xs leading-relaxed text-foreground">
          <strong className="block font-semibold"> Olen tutustunut palveluehtoihin ja hyväksyn ne.</strong>
          <span className="mt-1 block text-muted-foreground"> Hyväksyntäsi ja sen ajankohta tallennetaan hakemuksen yhteyteen.</span>
        </span>
      </label>

      {error && (
        <p
          role="alert"
          className="mt-3 flex items-center gap-1.5 text-xs font-medium text-destructive"
        >
          <AlertCircle
            className="size-4 shrink-0"
            aria-hidden="true"
          />
          <span>Lue ja hyväksy palveluehdot ennen jatkamista.</span>
        </p>
      )}
      <StartApplyButton
        onClick={handleContinue}
        className={"mt-5 w-full py-3"}
      >
        <span>Jatka hakemukseen</span>
      </StartApplyButton>
    </aside>
  )
}