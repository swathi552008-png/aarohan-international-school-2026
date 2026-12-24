
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="container-page flex min-h-[82px] items-center justify-between gap-5">

        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/aarohan-logo.webp"
            alt="Aarohan International School logo"
            width={74}
            height={60}
            className="h-14 w-auto object-contain"
            priority
          />

          <span className="hidden sm:block">
            <span className="block text-lg font-black tracking-[.12em] text-navy">
              AAROHAN
            </span>
            <span className="block text-[10px] font-bold tracking-[.22em] text-slate-600">
              INTERNATIONAL SCHOOL
            </span>
          </span>
        </Link>

        <button
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-navy md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-[81px] flex-col gap-1 border-b bg-white p-5 shadow-soft md:static md:flex md:flex-row md:items-center md:gap-3 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href + "/"));

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-[#faf5e9] text-[#b58a35] shadow-sm"
                    : "text-slate-700 hover:bg-cream hover:text-navy"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="ml-1 text-[#b58a35]">●</span>
                )}
              </Link>
            );
          })}
        </nav>

      </div>
    </header>
  );
}