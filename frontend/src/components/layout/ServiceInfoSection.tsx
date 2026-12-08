import { ClipboardList, FileCheck2, Mail, UserCheck,  Car, Hammer, Truck} from 'lucide-react'

export function ServiceInfoSection() {
  const STEPS = [
    {
      icon: FileCheck2,
      title: 'Lue palveluehdot',
      body: 'Hyväksy ehdot, joissa kerrotaan miten opetuskorjaamo toimii ja mitä työn vastaanottaminen edellyttää.',
    },
    {
      icon: ClipboardList,
      title: 'Täytä hakemus',
      body: 'Kerro ajoneuvosta ja työstä, jonka toivot tehtävän. Valitse työtyyppi: kevyt, raskas tai korityö.',
    },
    {
      icon: UserCheck,
      title: 'Opettaja arvioi',
      body: 'Opettaja tarkistaa, sopiiko työ opiskelijaryhmän opetussuunnitelmaan ja korjaamon resursseihin.',
    },
    {
      icon: Mail,
      title: 'Saat vastauksen',
      body: 'Opettaja ottaa sinuun yhteyttä sähköpostitse. Vasta silloin sovitaan ajoneuvon luovutuksesta.',
    },
  ]
  const WORK_CATEGORIES =[
    { id:"kevyt",
      icon:Car,
      availability: true,
      title:"Kevyt kalusto",
      body:"Henkilö- ja pakettiautojen huolto- ja korjaustyöt.",
    },
    { id:"raskas",
      icon:Hammer,
      availability: true,
      title:"Raskas kalusto",
      body:"Kuorma-autojen, linja-autojen ja muun raskaan kaluston työt.",
    },
    { id:"kori",
      icon:Truck,
      availability: true,
      title:"Korityöt",
      body:"Korin vauriokorjaukset ja muut korityöt.",
    }
  ]

  return (
    <section id="tietoa" aria-labelledby="how-title" className="scroll-mt-20 bg-background">
    <div className="mx-auto max-w-6xl px-4 pt-20 pb-16 md:px-6 md:pt-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Näin palvelu toimii</p>
          <h2 id="how-title" className="mt-2 text-balance font-heading text-3xl font-bold tracking-tight">
            Hakemuksesta opetustyöksi neljässä vaiheessa
          </h2>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-4 rounded-xl border bg-card p-5">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-heading text-sm font-semibold text-muted-foreground tabular-nums">
                  Vaihe {i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-sans text-base font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
        <h2 id="cat-title" className="font-heading text-2xl font-bold tracking-tight">
          Millaisia töitä otamme vastaan
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Työtyypin valinta ohjaa hakemuksen oikealle opettajaryhmälle. Tilanne vaihtelee opetusjaksojen mukaan.
        </p>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {WORK_CATEGORIES.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                className={`flex flex-col gap-3 rounded-xl border p-5 bg-card`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                      item.availability
                        ? 'bg-success-soft text-success ring-success/30'
                        : 'bg-destructive-soft text-destructive ring-destructive/25'
                    }`}
                  >
                    {item.availability ? 'Otetaan vastaan' : 'Ei juuri nyt'}
                  </span>
                </div>

                <div>
                  <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}