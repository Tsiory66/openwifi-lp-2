import {
  CheckIcon,
  GaugeIcon,
  LayersIcon,
  MoonIcon,
  MousePointerClickIcon,
  PaletteIcon,
  RocketIcon,
  SparklesIcon,
  ZapIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WifluxMotionDemo } from "@/components/demo/wiflux-motion-demo";
import { AvailableCountries } from "@/components/demo/available-countries";
import { BentoCard, BentoGrid } from "@/components/velora/bento-grid";
import { BlurFade } from "@/components/velora/blur-fade";
import { GridPattern } from "@/components/velora/grid-pattern";
import { Marquee } from "@/components/velora/marquee";
import { NumberTicker } from "@/components/velora/number-ticker";
import { availableCountries, paymentLogos } from "@/lib/payment-data";
import { pageMetadata } from "@/lib/seo";

const stats = [
  {
    value: 22,
    suffix: "",
    prefix: "",
    label: "Pays",
  },
  { value: 14, suffix: "", prefix: "", label: "Moyen de paiement" },
  { value: 100, suffix: "%", prefix: "", label: "Revenu encaissé" },
  { value: 30, suffix: "s", prefix: "", label: "Parcours de paiement" },
];

const faqs = [
  {
    q: "À quoi sert Wiflux ?",
    a: "Wiflux est une plateforme SaaS pour gérer une activité de hotspot WiFi : proposer un portail captif, vendre des tickets et suivre les paiements et les ventes.",
  },
  {
    q: "Quels équipements puis-je connecter ?",
    a: "Wiflux est conçu pour la gestion de hotspots MikroTik. La compatibilité dépend de la configuration de votre réseau.",
  },
  {
    q: "Comment les clients achètent-ils un accès ?",
    a: "Ils choisissent une offre sur le portail captif et règlent avec un moyen de paiement proposé. L’accès est activé après confirmation du paiement.",
  },
  {
    q: "Quels moyens de paiement sont disponibles ?",
    a: "Les options dépendent des intégrations activées sur votre compte et dans votre pays. Contactez l’équipe Wiflux pour connaître les moyens disponibles pour votre activité.",
  },
];

export const metadata = pageMetadata({
  title: "Wiflux — Plateforme de paiement d'accès internet à la demande",
  description:
    "Gérez vos hotspots MikroTik, vendez des tickets WiFi et suivez vos paiements avec Wiflux.",
  path: "/templates/saas",
});

export default function SaasTemplate() {
  return (
    <main id="top" className="relative">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-24 lg:pt-48 lg:pb-28">
        <GridPattern
          width={48}
          height={48}
          className="fill-transparent stroke-border/60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 text-center lg:px-8">
          <BlurFade delay={0} direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-sm backdrop-blur">
              <SparklesIcon className="size-3.5 text-primary" />
              <span className="font-medium">
                +22 pays disponibles
              </span>
            </span>
          </BlurFade>

          <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-semibold tracking-tight text-balance lg:text-7xl">
              <span>Libérez le potientiel</span>{" "}
              <span
                aria-label="de votre wifi, de votre connexion, de votre réseau et de votre internet"
                className="relative inline-grid align-baseline [grid-template-areas:'hero-word'] text-primary"
              >
                <span aria-hidden="true" className="hero-word hero-word-1 [grid-area:hero-word]">de votre wifi.</span>
                <span aria-hidden="true" className="hero-word hero-word-2 [grid-area:hero-word]">de votre connexion.</span>
                <span aria-hidden="true" className="hero-word hero-word-3 [grid-area:hero-word]">de votre réseau.</span>
                <span aria-hidden="true" className="hero-word hero-word-4 [grid-area:hero-word]">de votre internet.</span>
              </span>
          </h1>

          {/* Not faded in: this is the Largest Contentful Paint element, and
              hiding it until hydration costs seconds of LCP on mobile. */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            Plateforme de paiement d'accés internet à la demande.
          </p>

          <BlurFade delay={0.5}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" className="rounded-full" asChild>
                <a href="https://app.wiflux.tech" target="_blank" rel="noopener noreferrer">
                  <RocketIcon className="size-4" />
                  Commencer gratuitement
                </a>
              </Button>
              <Button variant="ghost" size="lg" asChild>
                <a href="#features">Se faire accompagner</a>
              </Button>
            </div>
          </BlurFade>

          <BlurFade delay={0.6}>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {[
                "Paiement Mobile money",
                `Paiement par carte`,
                "Accés internet instantanée",
                "Intégration rapide ",
              ].map((fact) => (
                <li key={fact} className="flex items-center gap-1.5">
                  <CheckIcon className="size-4 text-primary" />
                  {fact}
                </li>
              ))}
            </ul>
          </BlurFade>

          {/* Product mockup */}
          <BlurFade delay={0.75} offset={32}>
            <WifluxMotionDemo className="mt-20" />
          </BlurFade>

          {/* Stats */}
          <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <BlurFade key={stat.label} delay={i * 0.1}>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-4xl font-semibold tracking-tight">
                    <NumberTicker
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Product capabilities */}
      <section id="payments" className="border-y border-border/40 py-12">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <p className="sr-only">Moyens de paiement acceptés</p>
          <Marquee
            aria-label="Logos des moyens de paiement"
            pauseOnHover
            repeat={2}
            fade={false}
            className="[--duration:42s] [--gap:3rem] py-4"
          >
            {paymentLogos.map((payment) => (
              <span
                key={payment.name}
                className="mx-6 flex h-32 w-72 shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-border/50 bg-card/70 px-6 py-3"
              >
                <img
                  src={payment.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="max-h-20 max-w-full object-contain"
                />
                <span className="text-sm font-medium text-foreground">{payment.name}</span>
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* Bento features */}
      <section id="features" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="mx-auto max-w-2xl text-center text-3xl font-semibold tracking-tight text-balance lg:text-5xl">
              Intermédiaire technique entre le paiement{" "}
              <span className="text-primary">et la connexion internet</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              Wiflux vous aide à proposer des accès payants et à automatiser leur
              activation sur votre réseau internet.
            </p>
          </BlurFade>

          <BlurFade delay={0.15}>
            <BentoGrid className="mt-16">
              <BentoCard
                name="Hotspots centralisés"
                description="Retrouvez vos points d’accès et gérez votre réseau depuis un espace unique."
                className="md:col-span-1"
                background={
                  <img
                    src="/wiflux-hotspots.svg"
                    alt=""
                    width="1020"
                    height="660"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-5"
                  />
                }
              />
              <BentoCard
                name="Vente d'accès internet"
                description="Proposez des offres d’accès adaptées à vos clients et à votre activité."
                className="md:col-span-2"
                background={
                  <img
                    src="/wiflux-tickets.svg"
                    alt=""
                    width="2010"
                    height="690"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-5"
                  />
                }
              />
              <BentoCard
                name="Paiement en ligne"
                description="Permettez le règlement des tickets avec les moyens activés pour votre réseau."
                className="md:col-span-2"
                background={
                  <img
                    src="/wiflux-paiement.svg"
                    alt=""
                    width="2040"
                    height="750"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-5"
                  />
                }
              />
              <BentoCard
                name="Suivi d’activité"
                description="Consultez les ventes et transactions liées à votre activité WiFi."
                className="md:col-span-1"
                background={
                  <img
                    src="/wiflux-activite.svg"
                    alt=""
                    width="1020"
                    height="720"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-5"
                  />
                }
              />
            </BentoGrid>
          </BlurFade>
        </div>
      </section>

      {/* Integrations beam */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <BlurFade direction="right">
            <div>
              <span className="text-sm font-medium text-primary">
                Un réseau connecté
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance lg:text-4xl">
                Reliez vos hotspots{" "}
                <span className="text-primary">à Wiflux</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Centralisez la gestion de vos points d’accès compatibles et
                organisez vos offres WiFi depuis votre espace Wiflux.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Gestion des hotspots MikroTik",
                  "Configuration des offres et accès internet",
                  "Suivi des ventes et des transactions",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <CheckIcon className="size-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
          <BlurFade direction="left" delay={0.15}>
            <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
              <img
                src="/wiflux-visuel-v2.svg"
                alt="Schéma de connexion entre un routeur MikroTik, Wiflux, un portail captif et les appareils des clients"
                width="1000"
                height="560"
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Activity overview */}
      <section className="relative py-24 lg:py-32">
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <BlurFade direction="right" className="order-2 lg:order-1">
            <div className="space-y-3 rounded-2xl border bg-card p-6">
              {[
                ["Vente d'accés", "Accès WiFi confirmé", "+ 3 000 "],
                ["Paiement reçu", "Mobile Money", "Confirmé"],
                ["Hotspot", "Activité du réseau", "En ligne"],
              ].map(([title, detail, status]) => (
                <div key={title} className="flex items-center justify-between gap-4 rounded-xl border bg-background/70 p-4">
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-primary">{status}</span>
                </div>
              ))}
            </div>
          </BlurFade>
          <BlurFade
            direction="left"
            delay={0.15}
            className="order-1 lg:order-2"
          >
            <div>
              <span className="text-sm font-medium text-primary">
                Activité en un coup d’œil
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance lg:text-4xl">
                Suivez votre activité{" "}
                <span className="text-primary">WiFi au quotidien</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Retrouvez les ventes de tickets et les paiements associés à vos
                hotspots dans un tableau de bord conçu pour votre activité.
              </p>
              <p className="mt-4 text-muted-foreground">
                Gardez une vue d’ensemble sur les accès vendus et l’activité de
                votre réseau.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Spotlight cards */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <GaugeIcon className="size-6" />,
                title: "Hotspots centralisés",
                body: "Pilotez vos points d’accès compatibles MikroTik depuis un espace de gestion unique.",
              },
              {
                icon: <MousePointerClickIcon className="size-6" />,
                title: "Accès simplifié",
                body: "Proposez un portail captif où vos clients peuvent choisir et acheter un ticket WiFi.",
              },
              {
                icon: <MoonIcon className="size-6" />,
                title: "Suivi des ventes",
                body: "Consultez les ventes et les transactions liées à votre activité depuis votre tableau de bord.",
              },
            ].map((card, i) => (
              <BlurFade key={card.title} delay={i * 0.12}>
                <div className="h-full rounded-2xl border bg-card p-8">
                  <div className="mb-4 w-fit rounded-xl bg-primary/10 p-3 text-primary">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{card.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {card.body}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <AvailableCountries countries={availableCountries} />

      {/* Pricing */}
      <section id="pricing" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="mx-auto max-w-2xl text-center text-3xl font-semibold tracking-tight text-balance lg:text-5xl">
              Une offre simple, sans abonnement
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              Tous les outils essentiels pour gérer votre réseau et encaisser vos ventes WiFi.
            </p>
          </BlurFade>

          <BlurFade className="mx-auto mt-12 max-w-xl">
            <div className="flex h-full flex-col rounded-2xl border bg-card p-8 shadow-sm sm:p-10">
              <h3 className="text-lg font-semibold text-primary">Wiflux</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Les fonctionnalités pour lancer et gérer votre activité WiFi.
              </p>
              <p className="mt-7 text-5xl font-semibold tracking-tight">
                <span className="relative inline-grid [grid-template-areas:'price']">
                  <span className="price-currency-dollar [grid-area:price]">
                    0 $<span className="text-base font-normal text-muted-foreground">/mois</span>
                  </span>
                  <span aria-hidden className="price-currency-pound [grid-area:price]">
                    0 £<span className="text-base font-normal text-muted-foreground">/mois</span>
                  </span>
                </span>
              </p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {[
                  "Accès internet automatisé après confirmation du paiement",
                  "Suivi du revenu total encaissé",
                  "Gestion centralisée des hotspots MikroTik",
                  "Création et vente de tickets WiFi",
                  "Paiements Mobile Money et carte selon les options activées",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <CheckIcon className="size-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-8 w-full rounded-full">
                <a href="https://app.wiflux.tech" target="_blank" rel="noopener noreferrer">
                  <RocketIcon className="size-4" />
                  Commencer
                </a>
              </Button>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <BlurFade>
            <h2 className="text-center text-3xl font-semibold tracking-tight lg:text-4xl">
              Questions fréquentes
            </h2>
          </BlurFade>
          <BlurFade delay={0.15}>
            <Accordion type="single" collapsible className="mt-12">
              {faqs.map((faq) => (
                <AccordionItem key={faq.q} value={faq.q}>
                  <AccordionTrigger className="text-left text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </BlurFade>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="relative mx-auto max-w-4xl px-4 text-center lg:px-8">
          <BlurFade>
            <h2 className="text-4xl font-semibold tracking-tight text-balance lg:text-6xl">
              Faites grandir votre réseau WiFi avec{" "}
              <span className="text-primary">Wiflux</span>.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Centralisez vos hotspots, simplifiez la vente de tickets et suivez
              l’activité de votre réseau depuis un seul espace.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="h-14 rounded-full px-10 text-base">
                <a href="https://app.wiflux.tech" target="_blank" rel="noopener noreferrer">
                  <RocketIcon className="size-5" />
                  Découvrir Wiflux
                </a>
              </Button>
            </div>
          </BlurFade>
          <BlurFade delay={0.2}>
            <div className="mt-16">
              <p className="mb-4 text-xs text-muted-foreground">
                Une gestion plus simple, du hotspot au paiement
              </p>
              <div className="mx-auto flex h-16 w-fit items-end gap-2 rounded-2xl border bg-card/70 px-3 pb-2">
                <span title="Hotspots" className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <LayersIcon className="size-5" />
                </span>
                <span title="Offres WiFi" className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <PaletteIcon className="size-5" />
                </span>
                <span title="Ventes" className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <GaugeIcon className="size-5" />
                </span>
                <span title="Paiements" className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <ZapIcon className="size-5" />
                </span>
                <span title="Réseau" className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <MoonIcon className="size-5" />
                </span>
                <span title="Wiflux" className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <RocketIcon className="size-5" />
                </span>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
