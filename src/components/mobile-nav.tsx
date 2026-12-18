"use client";

import { useState } from "react";
import Link from "next/link";
import { LogInIcon, MenuIcon, UserPlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/** Slide-over nav for small screens; the desktop nav is `hidden md:flex`. */
export function MobileNav({
  links,
  actions,
}: {
  links: ReadonlyArray<{ href: string; label: string }>;
  actions: ReadonlyArray<{ href: string; label: string; kind: "login" | "signup" }>;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Ouvrir le menu">
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <SheetTitle className="px-6 pt-6">Wiflux</SheetTitle>
        <SheetDescription className="sr-only">Navigation de la landing page Wiflux</SheetDescription>
        <nav className="flex flex-col gap-1 px-3 pb-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-base text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="grid gap-2 px-6 pb-6">
          {actions.map((action) => (
            <Button
              key={action.kind}
              asChild
              variant={action.kind === "login" ? "outline" : "default"}
              className="w-full"
            >
              <a href={action.href} target="_blank" rel="noopener noreferrer">
                {action.kind === "login" ? <LogInIcon /> : <UserPlusIcon />}
                {action.label}
              </a>
            </Button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
