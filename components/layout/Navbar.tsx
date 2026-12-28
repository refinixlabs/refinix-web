"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import LOGO from "/public/2.jpg";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Refinix", href: "#why-refinix" },
  { label: "Our Process", href: "#process" },
  { label: "FAQs", href: "#faq" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsapp =
    "https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20want%20to%20discuss%20a%20website%20project.";

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* LOGO */}
        <Link href="/" className="text-2xl font-black tracking-tight">
          <Image
            src={LOGO}
            width={100}
            height={100}
            alt="Refinix Solution Logo"
            className="h-16 w-16 rounded-2xl"
          />
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-blue-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full  bg-(--primary) px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 md:flex"
        >
          Let&apos;s Talk
          <ArrowUpRight size={16} />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="rounded-lg p-2 text-gray-700 md:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-gray-700"
              >
                {link.label}
              </a>
            ))}

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-(--primary) px-5 py-3 font-semibold text-white"
            >
              Let&apos;s Talk
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
