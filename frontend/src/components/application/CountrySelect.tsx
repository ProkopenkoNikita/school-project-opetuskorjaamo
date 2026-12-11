import {useRef, useState} from "react";
import {countryOptions} from "../../schema/applicationSchema";

type CountrySelectProps = {
  value: string;
  onChange: (value: string) => void;
};

export function CountrySelect({value, onChange}: CountrySelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selectedCountry = countryOptions.find(
    (country) => country.code === value
  )

  const filteredCountries = countryOptions.filter((country) => {
    const query = search.toLowerCase().trim();

    const aliases = country.code === "GB" ? ["uk"] : [];

    return (
      country.name.toLowerCase().includes(query) ||
      country.code.toLowerCase().includes(query) ||
      country.callingCode.includes(query) ||
      aliases.some((alias) => alias.includes(query))
    );
  });

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2.5 text-sm"
      >
        <span>{selectedCountry?.name}</span>
        <span className="text-muted-foreground">
      {selectedCountry?.callingCode}
    </span>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-1 w-full rounded-lg border bg-background shadow-lg">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Etsi maata..."
            className="w-full border-b bg-transparent px-3 py-2.5 text-sm outline-none"

          />
          <div className="max-h-60 overflow-y-auto py-1">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => {
                    onChange(country.code);
                    setIsOpen(false);
                    setSearch("");
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted ${
                    country.code === value ? "bg-muted font-medium" : ""
                  }`}
                >
                  <span>{country.name}</span>
                  <span className="text-muted-foreground">{country.callingCode}</span>
                </button>
              ))
            ) : (
              <p className="px-3 py-2 text-sm text-muted-foreground">
                Maata ei löytynyt
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}