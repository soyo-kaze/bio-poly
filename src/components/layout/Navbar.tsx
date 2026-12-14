"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useQuoteCart } from "@/context/QuoteCartContext";

function FoldedBagEmblem() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="4"
        fill="#EBE4D6"
        stroke="#D6CEBE"
        strokeWidth="1"
      />
      {/* W-cut folded carry bag silhouette */}
      <path
        d="M8.5 7.5V10.5M19.5 7.5V10.5M7 10.5H11V13.5C11 14.88 12.12 16 13.5 16H14.5C15.88 16 17 14.88 17 13.5V10.5H21L22 21.5H6L7 10.5Z"
        stroke="#255238"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 21.5V17.5M17.5 21.5V17.5"
        stroke="#C25E32"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { itemCount, isHydrated, openDrawer } = useQuoteCart();
  const [menuOpenPathname, setMenuOpenPathname] = useState<string | null>(null);

  const mobileMenuOpen = menuOpenPathname === pathname;
  const badgeCount = isHydrated ? itemCount : 0;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpenPathname(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-fiber bg-starch">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-[4px] py-1 text-soil no-underline transition-opacity duration-150 hover:opacity-85"
        >
          <FoldedBagEmblem />
          <span className="truncate font-display text-lg font-semibold tracking-tight text-soil">
            {siteConfig.wordmark}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {siteConfig.navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-[4px] px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-kraft font-semibold text-moss"
                    : "text-soil hover:bg-kraft/70 hover:text-moss"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open Quote Cart (${badgeCount} items)`}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[4px] border border-fiber bg-kraft px-3 py-2 text-sm font-semibold text-soil transition-[transform,border-color,background-color] duration-150 ease-out hover:border-husk active:scale-[0.97]"
          >
            <ShoppingBag className="h-4 w-4 text-moss" aria-hidden="true" />
            <span className="hidden sm:inline">Quote Cart</span>
            <span className="sm:hidden">Quote</span>
            <span
              data-testid="quote-cart-badge"
              className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-[4px] bg-clay-ink px-1.5 text-xs font-semibold text-starch tabular-nums"
            >
              {badgeCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setMenuOpenPathname((prev) =>
                prev === pathname ? null : pathname
              )
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-fiber bg-starch text-soil transition-[transform,background-color] duration-150 hover:bg-kraft active:scale-[0.97] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="mobile-nav-panel border-t border-fiber bg-kraft px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpenPathname(null)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-[4px] px-3 py-2 text-base font-medium transition-colors duration-150 ${
                      isActive
                        ? "border border-fiber bg-starch font-semibold text-moss"
                        : "text-soil hover:bg-starch/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
