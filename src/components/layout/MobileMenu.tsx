"use client";

import { Menu, X } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { route } from "@/routes.generated";
import { NavLinks } from "@/components/layout/NavLinks";
import { Button as SharedButton } from "@/components/shared/Button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface MobileMenuProps {
  linkClassName: string;
  showBackground: boolean;
}

export function MobileMenu({ linkClassName, showBackground }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Close the sheet when the desktop navigation becomes available.
  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia("(min-width: 48rem)");
    const handleResize = () => {
      if (desktop.matches) setIsOpen(false);
    };

    desktop.addEventListener("change", handleResize);
    return () => desktop.removeEventListener("change", handleResize);
  }, [isOpen]);

  return (
    <div className="shrink-0 md:hidden noscript:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Menu"
              aria-haspopup="dialog"
              className={`size-11 rounded-full [&_svg]:size-6 ${
                showBackground
                  ? "text-surface-foreground hover:bg-surface-foreground/10 hover:text-surface-foreground"
                  : ""
              }`}
            />
          }
        >
          <Menu aria-hidden="true" />
        </SheetTrigger>

        <SheetContent
          id="mobile-menu"
          side="right"
          showCloseButton={false}
          aria-label="Menu"
          className="gap-0 border-0 bg-card p-0 text-base data-[side=right]:w-full data-[side=right]:max-w-none"
        >
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <SheetTitle className="text-lg font-semibold text-heading">
              Menu
            </SheetTitle>
            <SheetClose
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close menu"
                  className="size-11 rounded-full border border-border"
                />
              }
            >
              <X aria-hidden="true" />
            </SheetClose>
          </div>

          <SheetDescription className="sr-only">
            Main navigation
          </SheetDescription>

          <nav
            aria-label="Main"
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setIsOpen(false);
            }}
            className="menu-links flex flex-col gap-1 overflow-y-auto px-3 py-4"
          >
            <Suspense fallback={null}>
              <NavLinks
                linkClassName={`${linkClassName} flex min-h-14 w-full items-center rounded-2xl px-4 text-xl font-semibold`}
              />
            </Suspense>
          </nav>

          <div className="menu-footer mt-auto border-t border-border bg-project-band px-6 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]">
            <p className="text-sm text-muted">
              Find a project that needs contributors.
            </p>
            <SharedButton
              isLink
              href={route("projects")}
              onClick={() => setIsOpen(false)}
              className="mt-3 flex min-h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              Browse projects
            </SharedButton>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
