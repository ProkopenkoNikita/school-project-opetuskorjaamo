import {useState} from "react";
import {Link} from "react-router-dom";
import {Check, Copy} from "lucide-react";
import {SskkyLogo} from "../ui/SskkyLogo.tsx";
import { HashLink } from "react-router-hash-link";

const CONTACTS = [
  {
    id: "address",
    label: "Osoite",
    value: "Taitajankatu 4, 24240 Salo",
  },
  {
    id: "email",
    label: "Sähköposti",
    value: "sskky@sskky.fi",
  },
  {
    id: "phone",
    label: "Puhelin",
    value: "+358 2 77041",
  },
];

export function Footer() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <footer className="mt-auto bg-graphite text-graphite-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-6">
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="text-xl font-bold tracking-wider text-graphite-foreground transition hover:opacity-80"
          >
            <SskkyLogo variant="white" className="h-9 w-auto lg:h-11"/>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-graphite-foreground/75">
            Opetuskorjaamossa ajoneuvojen huolto- ja korjaustyöt tehdään
            opiskelijoiden harjoitustöinä
            opettajien ohjauksessa.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <h2 className="font-sans text-sm font-semibold">Yhteystiedot</h2>
          <dl className="flex flex-col gap-2.5 text-graphite-foreground/85">
            {CONTACTS.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-2"
                >
                  <dt className="text-graphite-foreground/60">{item.label}:</dt>
                  <dd>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.value)}
                      title="Klikkaa kopioidaksesi"
                      className="group inline-flex cursor-pointer items-center gap-1.5 text-left transition hover:text-graphite-foreground hover:underline"
                    >
                      <span>{item.value}</span>
                      {isCopied ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                          <Check
                            className="size-3.5"
                            aria-hidden="true"
                          />
                          Kopioitu
                        </span>
                      ) : (
                        <Copy
                          className="size-3.5 opacity-0 transition-opacity group-hover:opacity-70"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
        <nav
          aria-label="Alatunniste"
          className="flex flex-col gap-3 text-sm"
        >
          <h2 className="font-sans text-sm font-semibold">Palvelu</h2>
          <nav className="flex flex-col gap-2">
            <HashLink
              smooth
              to="/#tietoa"
              className="inline-flex items-center gap-2 text-graphite-foreground/85 hover:text-graphite-foreground hover:underline"
            >
              Tietoa palvelusta
            </HashLink>
            <Link
              to="/termspage"
              className="inline-flex items-center gap-2 text-graphite-foreground/85 hover:text-graphite-foreground hover:underline"
            >
              Palveluehdot
            </Link>
            <Link
              to="/application"
              className="inline-flex items-center gap-2 text-graphite-foreground/85 hover:text-graphite-foreground hover:underline"
            >
              Hakemus
            </Link>
          </nav>
        </nav>
      </div>
      <div className="border-t border-graphite-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-graphite-foreground/60 md:px-6">
          © {new Date().getFullYear()} Salon seudun ammattiopisto (SSKKY). Opetuskorjaamo on osa ammatillista koulutusta.
        </p>
      </div>
    </footer>
  );
}
