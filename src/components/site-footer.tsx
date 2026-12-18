import Link from "next/link";

const footerLinks = [
  { href: "/#features", label: "Fonctionnalités" },
  { href: "/#payments", label: "Paiements" },
  { href: "/#countries", label: "Pays" },
  { href: "/#pricing", label: "Tarifs" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center lg:px-8">
        <Link href="/#top" className="flex items-center gap-2 font-semibold">
          <img src="/wiflux-icon.svg" width="24" height="24" alt="" aria-hidden="true" />
          Wiflux
        </Link>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          La plateforme pour automatiser la vente et l'accés à internet.
        </p>
        <nav aria-label="Navigation de la page" className="mt-7">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 w-full border-t border-border/40 pt-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Wiflux — Marque commerciale d'OpenWiFi.
        </div>
      </div>
    </footer>
  );
}
