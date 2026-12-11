import { StartApplyButton } from "../ui/StartApplyButton.tsx";
import { HashLink } from "react-router-hash-link";
import heroImage from "../../assets/autoala-koulutus.jpeg";
import { CircleCheck, GraduationCap } from "lucide-react";

export function Hero() {
  return (
    <section
      className="w-full border-b bg-card pt-12 pb-16 md:py-20"
      aria-label="Esittely"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 md:grid-cols-[1.05fr_1fr] md:gap-12 md:px-6">
        <div className="flex flex-col items-start">
          <div className="mb-6 flex items-center gap-2 rounded-full bg-success-soft px-3 py-1.5 text-sm font-medium text-success ring-1 ring-inset ring-success/30">
            <CircleCheck className="size-4" />
            <span>Hakemusten vastaanotto on avoinna</span>
          </div>
          <h1 className="mb-6 max-w-lg font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-balance text-foreground md:text-5xl">
            Tarjoa autosi opetustyöksi
          </h1>
          <p className="mb-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
            Opetuskorjaamossa ajoneuvojen huolto- ja korjaustyöt tehdään
            opiskelijoiden harjoitustöinä opettajien ohjauksessa. Lähetä
            hakemus, niin opettajat arvioivat, sopiiko työ opiskelijaryhmien opetukseen.
          </p>
          <div className="mt-4 mb-6 flex w-full flex-wrap gap-4 sm:w-auto">
            <StartApplyButton className="w-full px-8 py-3.5 sm:w-auto inline-flex" />
            <HashLink
              smooth
              to="/#tietoa"
              className="inline-flex sm:w-[182px] w-full items-center justify-center rounded-md border bg-card sm:px-3 sm:py-2 md:px-6 md:py-3 px-8 py-3.5 md:text-[14px] text-base
               font-semibold text-foreground shadow-sm transition hover:bg-muted"
            >
              Miten palvelu toimii
            </HashLink>
          </div>
          <p className="text-sm text-muted-foreground">
            Hakemus alkaa palveluehtojen lukemisella. Täyttäminen vie noin 5 minuuttia.
          </p>
        </div>

        <div className="relative aspect-[5/4] w-full rounded-2xl bg-muted shadow-sm">
          <img
            src={heroImage}
            alt="Opiskelijat huoltavat autoa opetuskorjaamossa"
            className="size-full rounded-2xl object-cover"
            loading="eager"
          />
          <div className="absolute -bottom-5 right-4 left-4 flex items-start gap-4 rounded-xl border bg-card/95 p-4 shadow-lg backdrop-blur-sm sm:left-auto sm:max-w-sm md:right-6 md:max-w-xs">
            <div className="shrink-0 rounded-lg bg-secondary p-2 text-primary">
              <GraduationCap className="size-5" aria-hidden="true" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold leading-snug text-foreground">
                Opetus on aina etusijalla
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Emme tee kiireellisiä korjauksia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
