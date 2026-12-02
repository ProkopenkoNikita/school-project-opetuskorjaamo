import { StartApplyButton } from "../ui/StartApplyButton.tsx";
import { HashLink } from "react-router-hash-link";
import heroImage from "../../assets/autoala-koulutus.jpeg"
import { CircleCheck, GraduationCap } from "lucide-react";

export function Hero() {
  return (
    <section
      className="w-full border-b border-slate-100 bg-white py-12 md:py-16"
      aria-label="Esittely"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.05fr_1fr] gap-8 md:gap-12 items-center">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium mb-6">
            <CircleCheck className="w-4 h-4" fill="none"/>
            <span>Hakemusten vastaanotto on avoinna</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight text-balance leading-[1.1] max-w-lg mb-6">
            Tarjoa autosi opetustyöksi
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-xl text-pretty mb-6">
            Opetuskorjaamossa ajoneuvojen huolto- ja korjaustyöt tehdään
            opiskelijoiden harjoitustöinä opettajien ohjauksessa. Lähetä
            hakemus, niin opettajat arvioivat, sopiiko työ opiskelijaryhmien opetukseen.
          </p>
          <div className="flex flex-wrap gap-4 mb-6 w-full sm:w-auto mt-4">
            <StartApplyButton className="w-full sm:w-auto px-8 py-3.5"/>
            <HashLink
              smooth
              to="/#steps-section"
              className="bg-white text-slate-800 border border-slate-200 px-6 py-3 rounded-md font-semibold text-base hover:bg-slate-50 active:bg-slate-100 transition flex items-center justify-center"
            >
              Miten palvelu toimii
            </HashLink>
          </div>
          <p className="text-sm text-slate-500">
            Hakemus alkaa palveluehtojen lukemisella. Täyttäminen vie noin 5 minuuttia.
          </p>
        </div>
        <div className="relative w-full aspect-[5/4] bg-slate-100 rounded-2xl shadow-sm">
          <div className="absolute -bottom-5 left-4 right-4 md:left-auto md:right-6 md:max-w-xs sm:left-auto sm:max-w-sm bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-slate-100 flex items-start gap-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-slate-900 leading-snug shrink-0 ">
                Opetus on aina etusijalla
              </p>
              <p className="text-xs text-slate-600 mt-1 shrink-0">
                Emme tee kiireellisiä korjauksia.
              </p>
            </div>
          </div>
          <img
            src={heroImage}
            alt="Opiskelijat huoltavat autoa opetuskorjaamossa"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
