import {
  Car,
  Hammer,
  Paperclip,
  Circle,
  Disc,
  Send,
  Truck,
} from "lucide-react";
import {Link} from 'react-router-dom';
import {
  applicationSchema,
  type ApplicationFormInput,
  type ApplicationFormOutput,
} from "../../schema/applicationSchema.ts";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {countryOptions} from "../../schema/applicationSchema.ts";
import {useState} from "react";

const categories = [
  {
    id: "kevyt",
    icon: Car,
    title: "Kevyt kalusto",
    description: "Henkilö- ja pakettiautojen huolto- ja korjaustyöt.",
  },
  {
    id: "raskas",
    icon: Truck,
    title: "Raskas kalusto",
    description: "Kuorma-autojen, linja-autojen ja muun raskaan kaluston työt.",
  },
  {
    id: "kori",
    icon: Hammer,
    title: "Korityöt",
    description: "Korin vauriokorjaukset ja muut korityöt.",
  },
]

export function Application() {
  const [countrySearch, setCountrySearch] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: {errors, isSubmitting},
  } = useForm<ApplicationFormInput, unknown, ApplicationFormOutput>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      phoneCountry: "FI",
    },
  })
  const selectedCountryCode = watch("phoneCountry") || "FI";
  const selectedCountry = countryOptions.find(
    (country) => country.code === selectedCountryCode
  )

  const filteredCountries = countryOptions.filter((country) => {
    const search = countrySearch.toLowerCase().trim()
    const aliases = country.code === "GB" ? ["uk"] : [];
    return (
      country.name.toLowerCase().includes(search) ||
      country.code.toLowerCase().includes(search) ||
      country.callingCode.includes(search) ||
      aliases.some((alias) => alias.includes(search))
    )
  })
  const VisibleCountries = [
    ...(selectedCountry ? [selectedCountry] : []),
    ...filteredCountries.filter(
      (country) => country.code !== selectedCountryCode
    ),
  ];
  const phoneCountryField = register("phoneCountry");

  const onSubmit = (data: ApplicationFormOutput) => {
    console.log(data)
  }
  console.log(errors);
  console.log("PHONE ERROR:", errors.phone);


  return (
    <div className="mx-auto max-w-2xl">
      <header className="flex flex-col gap-3 mb-8">
        <h1
          id="terms-title"
          className="font-heading text-3xl font-bold tracking-tight md:text-4xl"
        >
          Hakemus opetustyöksi
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-foreground/85">
          Pakolliset kentät on merkitty. Hakemuksen lähettäminen ei vielä varaa
          aikaa – opettaja ottaa yhteyttä, jos työ sopii opetukseen.
        </p>
      </header>

      <form
        className="flex flex-col gap-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <section className="rounded-xl border bg-card p-5 shadow-sm md:p-6">
          <h2 className="font-heading text-lg font-bold text-foreground">Yhteystiedot</h2>
          <p className="mt-1 text-xs text-muted-foreground">Opettaja vastaa
            hakemukseesi sähköpostitse.
          </p>
          <div className="mt-5 flex flex-col gap-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground"
              >
                Nimi <span className="text-xs font-normal text-destructive">* Pakollinen</span>
              </label>
              <input
                id="name"
                type="text"
                {...register("name")}
                placeholder="Matti"
                className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-base outline-none transition focus:border-primary md:text-sm"
              />
              {errors.name?.message && (
                <p className="mt-1 text-xs text-destructive">{errors.name?.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground"
                >
                  Sähköposti{" "}
                  <span className="text-xs font-normal text-destructive">* Pakollinen</span>
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="nimi@esimerkki.fi"
                  className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-base outline-none transition focus:border-primary md:text-sm"
                />
                {errors.email?.message && (
                  <p className="mt-1 text-xs text-destructive">{errors.email?.message}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-foreground"
                >
                  Puhelinnumero{" "}
                  <span className="text-xs font-normal text-muted-foreground">Valinnainen</span>
                </label>
                <div className="mt-1.5 flex flex-col gap-2">
                  <input
                    type="search"
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    placeholder="Etsi maata..."
                    className="mb-2 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
                  />
                  <select
                    id="phoneCountry"
                    {...register("phoneCountry")}
                    className="min-w-0 rounded-lg border bg-background px-2.5 py-2.5 text-sm outline-none transition focus:border-primary"
                    onChange={(e) => {
                      phoneCountryField.onChange(e)
                      setCountrySearch("")
                    }}
                  >
                    {VisibleCountries.map((country) => (
                      <option
                        key={country.code}
                        value={country.code}
                      >
                        {country.name} ({country.callingCode})
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  {...register("phone")}
                  placeholder="040 123 4567"
                  className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-base outline-none transition focus:border-primary md:text-sm"
                />
                {errors.phone?.message && (
                  <p className="mt-1 text-xs text-destructive">{errors.phone?.message}</p>
                )}
              </div>
            </div>
          </div>
        </section>
        <section className="rounded-xl border bg-card p-5 shadow-sm md:p-6">
          <h2 className="font-heading text-lg font-bold text-foreground">Ajoneuvo</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="plateNumber"
                className="block text-sm font-medium text-foreground"
              >
                Rekisterinumero{" "}
                <span className="text-xs font-normal text-destructive">* Pakollinen</span>
              </label>
              <input
                id="plateNumber"
                type="text"
                {...register("plateNumber")}
                placeholder="ABC-123"
                className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-base uppercase outline-none transition focus:border-primary md:text-sm"
              />
              {errors.plateNumber?.message && (
                <p className="mt-1 text-xs text-destructive">{errors.plateNumber?.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="mileage"
                className="block text-sm font-medium text-foreground"
              >
                Kilometrilukema{" "}
                <span className="text-xs font-normal text-muted-foreground">Valinnainen</span>
              </label>
              <input
                id="mileage"
                type="text"
                {...register("mileage")}
                placeholder="esim. 185 000"
                className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-base outline-none transition focus:border-primary md:text-sm"
              />
              {errors.mileage?.message && (
                <p className="mt-1 text-xs text-destructive">{errors.mileage?.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="make"
                className="block text-sm font-medium text-foreground"
              >
                Merkki{" "}
                <span className="text-xs font-normal text-muted-foreground">Valinnainen</span>
              </label>
              <input
                id="make"
                type="text"
                {...register("make")}
                placeholder="esim. Volvo"
                className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-base outline-none transition focus:border-primary md:text-sm"
              />
              {errors.make?.message && (
                <p className="mt-1 text-xs text-destructive">{errors.make?.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="model"
                className="block text-sm font-medium text-foreground"
              >
                Malli{" "}
                <span className="text-xs font-normal text-muted-foreground">Valinnainen</span>
              </label>
              <input
                id="model"
                type="text"
                {...register("model")}
                placeholder="esim. V70"
                className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-base outline-none transition focus:border-primary md:text-sm"
              />
              {errors.model?.message && (
                <p className="mt-1 text-xs text-destructive">{errors.model?.message}</p>
              )}
            </div>
          </div>
        </section>
        <section className="rounded-xl border bg-card p-5 shadow-sm md:p-6">
          <h2 className="font-heading text-lg font-bold text-foreground">Työ</h2>
          <div className="mt-5">
            <span className="block text-sm font-medium text-foreground">
              Työtyyppi <span className="text-xs font-normal text-destructive">* Pakollinen</span>
            </span>
            <p className="mt-1 text-xs text-muted-foreground">
              Valinta ohjaa hakemuksen oikealle opettajaryhmälle.
            </p>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              {categories.map((c) => {
                const Icon = c.icon
                return (
                  <label
                    key={c.id}
                    className="group flex cursor-pointer flex-col gap-2.5 rounded-xl border bg-background p-4 transition hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-secondary/60"
                  >
                    <input
                      type="radio"
                      name="category"
                      {...register("category")}
                      value={c.id}
                      className="sr-only"
                    />
                    <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary transition group-has-[:checked]:bg-primary group-has-[:checked]:text-primary-foreground">
                      <Icon
                        className="size-4"
                        aria-hidden="true"
                      />
                    </span>
                      <Circle
                        className="size-4 text-muted-foreground/50 group-has-[:checked]:hidden"
                        aria-hidden="true"
                      />
                      <Disc
                        className="hidden size-4 text-primary group-has-[:checked]:block"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <span className="block text-sm font-semibold text-foreground">
                        {c.title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {c.description}
                      </span>
                    </div>
                  </label>
                )
              })}
            </div>

            {errors.category?.message && (
              <p className="mt-1 text-xs text-destructive">{errors.category?.message}</p>
            )}
          </div>

          <div className="mt-6">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-foreground"
            >
              Vian kuvaus tai korjauspyyntö{" "}
              <span className="text-xs font-normal text-destructive">* Pakollinen</span>
            </label>
            <div className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              <p>Kuvaa ongelma, sen oireet ja ne työt, joita toivot tehtävän.
                Esimerkiksi:
              </p>
              <ul className="mt-1 list-disc pl-4 space-y-0.5">
                <li>mitä oireita olet huomannut ja milloin ne alkoivat</li>
                <li>missä tilanteessa vika ilmenee (kylmänä, ajossa,
                  jarrutettaessa)
                </li>
                <li>mitä ajoneuvolle on jo tehty</li>
              </ul>
              <p className="mt-1.5">
                Luettele kaikki toivomasi työt nyt. Hakemuksen ulkopuolisia
                lisätöitä ei oteta
                automaattisesti vastaan.
              </p>
            </div>
            <textarea
              id="description"
              rows={5}
              {...register("description")}
              maxLength={1500}
              className="mt-2.5 w-full rounded-lg border bg-background p-3.5 text-base outline-none transition focus:border-primary md:text-sm"
            />
            {errors.description?.message && (
              <p className="mt-1 text-xs text-destructive">{errors.description?.message}</p>
            )}
            <p className="mt-1 text-right text-xs text-muted-foreground tabular-nums">0
              / 1500
            </p>
          </div>
          <div className="mt-6 border-t pt-5">
            <span className="block text-sm font-medium text-foreground">
               Liitteet <span className="text-xs font-normal text-muted-foreground">Valinnainen</span>
            </span>
            <div className="mt-2.5 flex flex-col justify-between gap-4 rounded-xl border border-dashed bg-background p-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Paperclip
                    className="size-4"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Lisää kuvia tai asiakirjoja
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Voit liittää kuvia ajoneuvon viasta tai ajoneuvoon liittyviä
                    asiakirjoja.
                  </p>
                </div>
              </div>
              <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md border bg-card px-3.5 py-2 text-xs font-semibold text-foreground shadow-sm transition hover:bg-muted">
                <Paperclip
                  className="size-3.5"
                  aria-hidden="true"
                />
                <span>Valitse tiedostot</span>
                <input
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx"
                  className="sr-only"
                />
              </label>
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              Voit lisätä useita tiedostoja. Sallitut muodot: JPG, PNG, WEBP,
              PDF, DOC ja DOCX.
              Enintään 10 Mt / tiedosto. Liitteiden lisääminen ei ole
              pakollista.
            </p>
          </div>
        </section>
        <section className="rounded-xl border bg-card p-5 shadow-sm md:p-6">
          <h2 className="font-heading text-lg font-bold text-foreground">Lisätiedot</h2>
          <p className="mt-1 text-xs text-muted-foreground">Molemmat kohdat ovat
            valinnaisia.
          </p>

          <div className="mt-4 flex flex-col gap-4">
            <div>
              <label
                htmlFor="preferredSchedule"
                className="block text-sm font-medium text-foreground"
              >
                Toivottu aikataulu{" "}
                <span className="text-xs font-normal text-muted-foreground">Valinnainen</span>
              </label>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Toive ei ole sitova. Työt ajoitetaan opetuksen mukaan.
              </p>
              <input
                id="preferredSchedule"
                type="date"
                {...register("preferredSchedule")}
                placeholder="esim. marraskuun aikana, ei kiirettä"
                className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-base outline-none transition focus:border-primary md:text-sm"
              />
              {errors.preferredSchedule?.message && (
                <p className="mt-1 text-xs text-destructive">{errors.preferredSchedule?.message}</p>
              )}
            </div>
          </div>
        </section>
        <div className="flex flex-col-reverse items-center justify-between gap-4 pt-2 sm:flex-row">
          <Link
            to="/termspage"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground hover:underline"
          >
            <span>Takaisin palveluehtoihin</span>
          </Link>

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 sm:w-auto"
          >
            <span>Lähetä hakemus</span>
            <Send
              className="size-4"
              aria-hidden="true"
            />
          </button>
        </div>
      </form>
    </div>
  )
}