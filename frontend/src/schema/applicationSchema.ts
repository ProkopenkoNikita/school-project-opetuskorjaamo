import { z } from "zod";
import {
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js/max";

const capitalizeFirst = (val: string) =>
  val.length > 0 ? val.charAt(0).toUpperCase() + val.slice(1) : val;

const capitalizeName =(val: string) =>
  val.length > 0
    ? val.charAt(0).toUpperCase() + val.slice(1).toLowerCase()
    : val;
const normalizeDescription = (val: string) => {
  const capitalized = capitalizeFirst(val);
  if (!capitalized) return capitalized;
  return /[.!?]$/.test(capitalized) ? capitalized : `${capitalized}.`;
};

const supportedCountries = getCountries();

const countryNames = new Intl.DisplayNames(["en"],{
  type: "region",
})

export const countryOptions = supportedCountries
  .map((country) =>({
    code:country,
    name:countryNames.of(country) ?? country,
    callingCode: `+${getCountryCallingCode(country)}`,
  }))
  .sort((a,b) => a.name.localeCompare(b.name, "en"))

const getFinnishDate = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Helsinki",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
};

export const applicationSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, { error: "Nimi on pakollinen" })
      .max(100, { error: "Nimi on liian pitkä" })
      .regex(/^[\p{L}\s'-]+$/u, {
        error: "Nimi voi sisältää vain kirjaimia",
      })
      .transform(capitalizeName),

    email: z
      .string()
      .trim()
      .min(1, { error: "Sähköposti on pakollinen" })
      .max(120, { error: "Sähköpostiosoite on liian pitkä" })
      .pipe(z.email({ error: "Virheellinen sähköpostiosoite" })),

    phoneCountry: z
      .custom<CountryCode>(
        (val) =>
          typeof val === "string" &&
          supportedCountries.includes(val as CountryCode),
        { error: "Virheellinen maakoodi" }
      )
      .default("FI"),
    phone: z
      .string()
      .trim()
      .max(30, { error: "Puhelinnumero on liian pitkä" })
      .optional()
      .or(z.literal("")),

    plateNumber: z
      .string()
      .trim()
      .min(1, { error: "Rekisterinumero on pakollinen" })
      .transform((val) => val.toUpperCase())
      .pipe(
        z.string().regex(/^[A-ZÄÖ]{2,3}-[0-9]{1,3}$/, {
          error: "Virheellinen rekisterinumero (muoto: ABC-123)",
        })
      ),

    mileage: z
      .string()
      .trim()
      .optional()
      .or(z.literal(""))
      .transform((val) => {
        if (!val) return null;

        const cleaned = val.replace(/\s+/g, "");

        if (!/^\d+$/.test(cleaned)) return NaN;

        return Number(cleaned);
      })
      .pipe(
        z
          .number({ error: "Syötä ajokilometrit numeroina" })
          .int({ error: "Syötä kokonaisluku" })
          .nonnegative({ error: "Ajokilometrit eivät voi olla negatiivisia" })
          .nullable()
      ),

    make: z.string().trim().max(50).optional().or(z.literal("")),
    model: z.string().trim().max(50).optional().or(z.literal("")),

    category: z.enum(["kevyt", "raskas", "kori"], {
      error: "Valitse työtyyppi",
    }),

    description: z
      .string()
      .trim()
      .min(1, { error: "Kuvaus on pakollinen" })
      .transform(normalizeDescription)
      .pipe(
        z.string().max(1500, {
          error: "Enintään 1500 merkkiä",
        })
      ),

    preferredSchedule: z
      .string()
      .optional()
      .or(z.literal(""))
      .refine((val) => {
        if (!val) return true;

        if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return false;

        const date = new Date(`${val}T00:00:00.000Z`);
        if (Number.isNaN(date.getTime())) return false;

        if (date.toISOString().slice(0, 10) !== val) return false;
        return val >= getFinnishDate();
      }, {
        error: "Valitse tämä päivä tai tuleva päivämäärä",
      }),
  })
  .superRefine((data, ctx) => {
    if (!data.phone) return;

    if (!isValidPhoneNumber(data.phone, data.phoneCountry)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Virheellinen puhelinnumero valitulle maalle",
      });
    }
  })
  .transform((data) => {
    if (!data.phone) return data;

    const parsed = parsePhoneNumberFromString(
      data.phone,
      data.phoneCountry
    );

    return {
      ...data,
      phone: parsed ? parsed.number : data.phone,
    };
  });


export type ApplicationFormInput = z.input<typeof applicationSchema>;

export type ApplicationFormOutput = z.output<typeof applicationSchema>;
