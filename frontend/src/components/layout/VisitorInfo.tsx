import {
  ArrowRight,
  CalendarClock,
  CreditCard,
  ExternalLink,
  MapPin,
  ParkingSquare,
} from 'lucide-react';

export function VisitorInfo() {
  const items = [
    { icon: MapPin, label: 'Osoite', value: 'Taitajankatu 4, 24240 Salo' },
    {
      icon: CalendarClock,
      label: 'Aukioloajat',
      value: 'Ma–Pe klo 8.00–15.00 (koulujen loma-aikoina suljettu)',
    },
    {
      icon: ParkingSquare,
      label: 'Pysäköinti',
      value: (
        <>
          Asiakaspysäköinti keltaisilla merkityillä alueilla.{' '}
          <a
            href="https://sskky.fi/yksikko/taitajankatu-4/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
          >
            Katso pysäköintikartta
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </>
      ),
    },
    {
      icon: CreditCard,
      label: 'Maksutavat',
      value: 'Pankki- ja luottokortti sekä käteinen',
    },
  ];

  return (
    <section aria-labelledby="visit-title" className="border-t bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="max-w-2xl">
          <h2 id="visit-title" className="font-heading text-2xl font-bold tracking-tight">
            Käytännön tiedot
          </h2>
          <p className="mt-2 text-muted-foreground">
            Ajoneuvon luovutuksesta ja noudosta sovitaan aina erikseen opettajan kanssa, kun työ on hyväksytty.
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-12 md:grid-cols-[1.15fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border bg-muted">
            <iframe
              title="SSKKY Opetuskorjaamo sijainti"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1349.842255105173!2d23.11377798678733!3d60.39207931514451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x468c47aa7777a05d%3A0xc20f2bc8c34ddf72!2sTaitajankatu%204%2C%2024240%20Salo!5e0!3m2!1sfi!2sfi!4v1796640378912!5m2!1sfi!2sfi"
              className="size-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <dl className="grid w-full max-w-lg gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 md:justify-self-end">
            {items.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-center gap-1.5 bg-card p-5"
              >
                <dt className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <item.icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {item.label}
                </dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <a
          href="#ehdot"
          className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
        >
          Lue koko palveluehdot
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
