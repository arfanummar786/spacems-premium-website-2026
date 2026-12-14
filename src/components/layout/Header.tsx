"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/data/products";
import { site } from "@/data/site";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Products", href: "/products", dropdown: true },
  { label: "Projects", href: "/projects" },
  { label: "Manufacturing", href: "/manufacturing-capacity" },
  { label: "Contact", href: "/contact-us" },
];

/** Routes whose first section is a dark full-bleed image, so the header can start transparent. */
const darkHeroRoutes = ["/", "/about-us", "/products", "/projects", "/manufacturing-capacity", "/contact-us"];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const overDarkHero = darkHeroRoutes.includes(pathname) || (pathname.startsWith("/products/") && pathname !== "/products/hat");
  const solid = scrolled || menuOpen || productsOpen || !overDarkHero;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setProductsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const openProducts = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setProductsOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setProductsOpen(false), 160);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const textCls = solid ? "text-charcoal" : "text-white";

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-sm">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
          solid ? "bg-white/95 shadow-[0_1px_0_rgba(32,37,34,0.08)] backdrop-blur-md" : "bg-gradient-to-b from-black/35 to-transparent"
        }`}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
          <Link href="/" aria-label="Space Management Systems – home" className="relative h-9 w-[134px] shrink-0">
            <Image src="/assets/logo/spacems-logo.svg" alt="SpaceMS" fill unoptimized preload className={`object-contain object-left transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`} />
            <Image src="/assets/logo/spacems-logo-footer.svg" alt="" aria-hidden fill unoptimized preload className={`object-contain object-left transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`} />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className={`flex items-center gap-1 xl:gap-2 ${textCls}`}>
              {links.map((l) =>
                l.dropdown ? (
                  <li key={l.href} className="relative" onMouseEnter={openProducts} onMouseLeave={scheduleClose}>
                    <div className="flex items-center">
                      <Link href={l.href} className={`px-3 py-2 text-[13px] font-medium tracking-wide xl:px-4 ${isActive(l.href) ? "opacity-100" : "opacity-80 hover:opacity-100"}`}>
                        <span className={`link-underline pb-1 ${isActive(l.href) ? "[background-size:100%_1px]" : ""}`}>{l.label}</span>
                      </Link>
                      <button
                        type="button"
                        aria-expanded={productsOpen}
                        aria-controls="products-menu"
                        aria-label="Show product categories"
                        onClick={() => setProductsOpen((v) => !v)}
                        className="-ml-2 p-1 opacity-80 hover:opacity-100"
                      >
                        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${productsOpen ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  </li>
                ) : (
                  <li key={l.href}>
                    <Link href={l.href} className={`block px-3 py-2 text-[13px] font-medium tracking-wide xl:px-4 ${isActive(l.href) ? "opacity-100" : "opacity-80 hover:opacity-100"}`}>
                      <span className={`link-underline pb-1 ${isActive(l.href) ? "[background-size:100%_1px]" : ""}`}>{l.label}</span>
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact-us#enquiry"
              className={`hidden items-center gap-2 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 sm:inline-flex ${
                solid ? "bg-charcoal text-white hover:bg-sage" : "bg-white text-charcoal hover:bg-ivory"
              }`}
            >
              Enquire Now <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <button
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center lg:hidden ${textCls}`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Desktop products mega-menu */}
        <AnimatePresence>
          {productsOpen && (
            <motion.div
              id="products-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={openProducts}
              onMouseLeave={scheduleClose}
              className="absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_30px_60px_-30px_rgba(32,37,34,0.35)] lg:block"
            >
              <div className="container-x grid grid-cols-12 gap-10 py-10">
                <div className="col-span-3 flex flex-col justify-between border-r border-line pr-10">
                  <div>
                    <p className="eyebrow">Products</p>
                    <p className="mt-4 text-2xl font-light leading-snug tracking-tight">Furniture for every part of the workplace.</p>
                  </div>
                  <Link href="/products" className="group mt-8 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em]">
                    <span className="link-underline pb-1">View all products</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
                <ul className="col-span-9 grid grid-cols-4 gap-x-6 gap-y-7">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link href={c.href} className="group block">
                        <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                          <Image src={c.cover.src} alt="" fill sizes="220px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        </div>
                        <p className="mt-3 text-[13px] font-medium">
                          <span className="link-underline pb-0.5">{c.shortName ?? c.name}</span>
                          {c.slug === "hat" && <span className="ml-2 bg-sage px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-widest text-white">Signature</span>}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[76px] z-40 overflow-y-auto bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col py-6">
              <ul className="divide-y divide-line border-y border-line">
                {links.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.4 }}>
                    {l.dropdown ? (
                      <div>
                        <div className="flex items-center justify-between">
                          <Link href={l.href} className="block py-5 text-2xl font-light tracking-tight">
                            {l.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={mobileProducts}
                            aria-label="Show product categories"
                            onClick={() => setMobileProducts((v) => !v)}
                            className="flex h-11 w-11 items-center justify-center"
                          >
                            <ChevronDown className={`h-5 w-5 transition-transform ${mobileProducts ? "rotate-180" : ""}`} />
                          </button>
                        </div>
                        <AnimatePresence initial={false}>
                          {mobileProducts && (
                            <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                              {categories.map((c) => (
                                <li key={c.slug}>
                                  <Link href={c.href} className="flex items-center gap-4 py-2.5 pl-1">
                                    <span className="relative h-12 w-16 shrink-0 overflow-hidden bg-ivory">
                                      <Image src={c.cover.src} alt="" fill sizes="64px" className="object-cover" />
                                    </span>
                                    <span className="text-[15px]">{c.name}</span>
                                  </Link>
                                </li>
                              ))}
                              <li className="h-4" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link href={l.href} className={`block py-5 text-2xl font-light tracking-tight ${isActive(l.href) ? "text-sage" : ""}`}>
                        {l.label}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-4 pt-10">
                <Link href="/contact-us#enquiry" className="flex w-full items-center justify-center gap-2 bg-charcoal px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-white">
                  Enquire Now <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                <a href={site.contact.phoneHref} className="flex items-center justify-center gap-2 py-2 text-sm text-charcoal/70">
                  <Phone className="h-4 w-4" aria-hidden /> {site.contact.phone}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
