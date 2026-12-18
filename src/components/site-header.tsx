import Link from "next/link";
import { LogInIcon, UserPlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/mobile-nav";

const navLinks = [
  { href: "/#features", label: "Fonctionnalités" },
  { href: "/#payments", label: "Paiements" },
  { href: "/#countries", label: "Pays" },
  { href: "/#pricing", label: "Tarifs" },
  { href: "/#faq", label: "FAQ" },
] as const;

const authActions = [
  { href: "https://app.wiflux.tech/login", label: "Connexion", kind: "login" },
  { href: "https://app.wiflux.tech/signup", label: "Inscription", kind: "signup" },
] as const;

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:px-8">
        <Link href="/#top" className="flex items-center gap-2 font-semibold">
          <img src="/wiflux-icon.svg" width="24" height="24" alt="" aria-hidden="true" />
          Wiflux
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <Button variant="outline" size="sm" asChild>
              <a href={authActions[0].href} target="_blank" rel="noopener noreferrer">
                <LogInIcon />
                Connexion
              </a>
            </Button>
            <Button size="sm" asChild>
              <a href={authActions[1].href} target="_blank" rel="noopener noreferrer">
                <UserPlusIcon />
                Inscription
              </a>
            </Button>
          </div>
          <MobileNav links={navLinks} actions={authActions} />
        </div>
      </div>
    </header>
  );
}
