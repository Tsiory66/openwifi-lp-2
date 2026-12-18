"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, SearchIcon, XIcon } from "lucide-react";

import type { CountryPaymentOptions } from "@/lib/payment-data";
import { paymentLogos } from "@/lib/payment-data";

const logoByName = new Map(paymentLogos.map((logo) => [logo.name, logo.src]));

export function AvailableCountries({
  countries,
}: {
  countries: CountryPaymentOptions[];
}) {
  const [query, setQuery] = useState("");
  const railRef = useRef<HTMLDivElement>(null);

  const filteredCountries = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return countries;

    return countries.filter((country) =>
      `${country.name} ${country.methods.join(" ")}`
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
  }, [countries, query]);

  function scrollCountries(direction: -1 | 1) {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("[data-country-card]");
    rail.scrollBy({
      left: direction * ((card?.offsetWidth ?? 320) + 24),
      behavior: "smooth",
    });
  }

  return (
    <section id="countries" className="relative py-24 lg:py-32" aria-labelledby="countries-title">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">Paiements locaux</p>
            <h2 id="countries-title" className="mt-3 text-3xl font-semibold tracking-tight text-balance lg:text-5xl">
              Des moyens de paiement par pays
            </h2>
            <p className="mt-4 text-muted-foreground">
              Recherchez un pays ou un moyen de paiement pour voir les options disponibles.
            </p>
          </div>

          <label className="relative block w-full md:max-w-sm">
            <SearchIcon aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Pays ou moyen de paiement"
              aria-label="Rechercher un pays ou un moyen de paiement"
              className="h-12 w-full rounded-full border border-border/70 bg-card pl-11 pr-11 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Effacer la recherche"
                className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <XIcon className="size-4" />
              </button>
            )}
          </label>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
              {filteredCountries.length} pays disponible{filteredCountries.length === 1 ? "" : "s"}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollCountries(-1)}
              aria-label="Faire défiler vers les pays précédents"
              className="flex size-10 items-center justify-center rounded-full border border-border/70 bg-card transition-colors hover:bg-muted disabled:opacity-40"
              disabled={filteredCountries.length < 2}
            >
              <ArrowLeftIcon className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCountries(1)}
              aria-label="Faire défiler vers les pays suivants"
              className="flex size-10 items-center justify-center rounded-full border border-border/70 bg-card transition-colors hover:bg-muted disabled:opacity-40"
              disabled={filteredCountries.length < 2}
            >
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
        </div>

        {filteredCountries.length > 0 ? (
          <div
            ref={railRef}
            className="mt-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:thin]"
            aria-label="Pays et moyens de paiement disponibles"
          >
            {filteredCountries.map((country) => (
              <article
                key={country.name}
                data-country-card
                className="w-[min(84vw,360px)] shrink-0 snap-start rounded-2xl border border-border/60 bg-card p-6 shadow-sm sm:w-[360px]"
              >
                <div className="flex items-center gap-4 border-b border-border/60 pb-5">
                  <img
                    src={`https://flagcdn.com/w80/${country.flagCode}.png`}
                    alt={`Drapeau ${country.name}`}
                    width={48}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="h-8 w-12 rounded object-cover shadow-sm"
                  />
                  <h3 className="text-lg font-semibold">{country.name}</h3>
                </div>
                <p className="mt-5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Moyens de paiement disponibles
                </p>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {country.methods.map((method) => {
                    const logo = logoByName.get(method);
                    return (
                      <li
                        key={method}
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border/60 bg-background px-3 py-2 text-xs font-medium"
                      >
                        {logo ? (
                          <img
                            src={logo}
                            alt=""
                            width={28}
                            height={20}
                            loading="lazy"
                            decoding="async"
                            className="max-h-5 w-7 object-contain"
                          />
                        ) : (
                          <span aria-hidden className="font-semibold text-primary">M</span>
                        )}
                        {method}
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-border/70 p-10 text-center text-sm text-muted-foreground">
            Aucun pays ni moyen de paiement ne correspond à « {query} ».
          </div>
        )}
      </div>
    </section>
  );
}
