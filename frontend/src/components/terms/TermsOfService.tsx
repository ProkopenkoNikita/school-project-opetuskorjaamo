const Terms = [
  {
    id: 'opetus',
    title: 'Työt tehdään opetuksena',
    body: 'Kaikki työt tekevät opiskelijat osana opetusta opettajien ohjauksessa. Opetus on aina etusijalla. Opetuskorjaamo ei tee kiireellisiä korjauksia eikä voi taata, että työ valmistuu asiakkaan toivomaan ajankohtaan mennessä.',
  },
  {
    id: 'opetussuunnitelma',
    title: 'Työn on sovittava opetussuunnitelmaan',
    body: 'Opetuskorjaamo ottaa vastaan vain sellaisia ajoneuvoja ja töitä, jotka sopivat kulloinkin opiskelijaryhmän opetussuunnitelmaan. Hakemuksen lähettäminen ei tarkoita, että työ otetaan automaattisesti vastaan.',
  },
  {
    id: 'laajuus',
    title: 'Työn laajuus',
    body: 'Teemme vain ne työt, jotka asiakas on ilmoittanut hakemuksessa ja jotka on sovittu opetuskorjaamon kanssa. Hakemuksen ulkopuolisia lisätöitä ei oteta automaattisesti vastaan. Mahdollisista muutoksista työn laajuuteen sovitaan erikseen.',
  },
  {
    id: 'luovutus',
    title: 'Ajoneuvon luovutus ja nouto',
    body: 'Ajoneuvon luovutuspaikka, noutopaikka, luovutus- ja noutoajat sekä ajan sopimisen tapa kerrotaan alla.',
  },
  {
    id: 'hinta',
    title: 'Palvelun hinta ja maksutavat',
    body: 'Asiakas maksaa työssä käytetyt varaosat ja tarvikkeet. Maksutapoina käyvät pankki- ja luottokortti sekä käteinen.',
  },
  {
    id: 'vakuutus',
    title: 'Vakuutukset ja vastuu',
    body: 'Ajoneuvolla on oltava voimassa oleva liikennevakuutus. Opetuskorjaamo vastaa opetustilanteessa tapahtuneista vahingoista oppilaitoksen vakuutusehtojen mukaisesti.',
  },
  {
    id: 'varaosat',
    title: 'Asiakkaan toimittamat varaosat',
    body: 'Varaosien hankinnasta ja asiakkaan omien osien sopivuudesta sovitaan aina etukäteen opettajan kanssa ennen työn aloittamista.',
  },
  {
    id: 'kasittely',
    title: 'Hakemuksen lähettäminen ja käsittely',
    body: 'Hakemus välitetään opettajille arvioitavaksi. Opetuskorjaamo voi hylätä työn, jos se ei sovi opetussuunnitelmaan tai korjaamon tämänhetkisiin resursseihin. Opettaja ottaa yhteyttä sähköpostitse.',
  },
];

const terms_row = [
  {
    label: 'Luovutuspaikka',
    value: 'Taitajankatu 4, 24240 Salo (keltaiset vieraspaikat)'
  },
  {
    label: 'Noutopaikka',
    value: 'Sama paikka kuin luovutuksessa, ellei toisin sovita'
  },
  {label: 'Luovutus- ja noutoajat', value: 'Ma–Pe klo 8.00–15.00'},
  {
    label: 'Ajan sopiminen',
    value: 'Sovitaan aina etukäteen opettajan kanssa sähköpostitse'
  },
]

export function TermsOfService() {
  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1
          id="terms-title"
          className="font-heading text-3xl font-bold tracking-tight md:text-4xl"
        >
          Palveluehdot
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-foreground/85">
          Opetuskorjaamon
          työt tehdään opiskelijoiden harjoitustöinä opettajien
          ohjauksessa. Lue palveluehdot ennen hakemuksen täyttämistä – niissä
          kerrotaan, miten hakemukset käsitellään ja mitä työn vastaanottaminen
          edellyttää.
        </p>
      </header>
      <ol className="flex flex-col divide-y rounded-xl border bg-card">
        {Terms.map((section, index) => (
          <li
            key={section.id}
            className="flex gap-4 p-4 md:p-6"
          >
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-primary tabular-nums">{index + 1}</span>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h2 className="font-sans text-base font-semibold text-foreground">{section.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{section.body}</p>
              {section.id === "luovutus" && (
                <dl className="mt-2 grid gap-3 rounded-lg bg-muted/60 p-4 sm:grid-cols-2">
                  {terms_row.map((row) => (
                    <div key={row.label} className="flex flex-col gap-1">
                      <dt className="text-xs font-medium text-muted-foreground">{row.label}</dt>
                      <dd className="text-sm text-foreground">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}