import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import {
  FaFacebookSquare as Facebook,
  FaLinkedin as Linkedin,
  FaInstagram as Instagram,
} from "react-icons/fa";
import Image from "next/image";
import LOGO from "/public/2.jpg";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Why Refinix", href: "#why-refinix" },
  { label: "Our Process", href: "#process" },
  { label: "Our Work", href: "#portfolio" },
  { label: "FAQs", href: "#faq" },
];

const services = [
  "Business Websites",
  "E-commerce Websites",
  "Custom Web Applications",
  "Landing Pages",
  "Website Redesign",
  "Website Maintenance",
];

export default function Footer() {
  return (
    <footer className="bg-foreground px-5 pb-8 pt-16 text-white sm:px-8 lg:px-12 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        {/* Main footer */}
        <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center text-3xl font-bold tracking-tight text-white"
            >
              <Image
                src={LOGO}
                width={100}
                height={100}
                alt="Refinix Solution Logo"
                className="h-16 w-16 rounded-2xl"
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/55">
              Building modern websites and digital solutions that help
              businesses establish their online presence and grow.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/60 transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/60 transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/60 transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold text-white">Quick Links</h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold text-white">Our Services</h3>

            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service} className="text-sm text-white/55">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white">Get in Touch</h3>

            <p className="mt-6 text-sm leading-7 text-white/55">
              Have a project in mind? Let&apos;s discuss how we can help your
              business.
            </p>

            <div className="mt-6 space-y-5">
              <a
                href="mailto:info@refinix.in"
                className="group flex items-center gap-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-primary">
                  <Mail size={17} />
                </span>
                <span className="text-sm text-white/65 transition-colors group-hover:text-primary">
                  info@refinix.in
                </span>
              </a>

              <a
                href="tel:+919412190210"
                className="group flex items-center gap-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-primary">
                  <Phone size={17} />
                </span>
                <span className="text-sm text-white/65 transition-colors group-hover:text-primary">
                  +91 94121 90210
                </span>
              </a>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-primary">
                  <MapPin size={17} />
                </span>
                <span className="text-sm text-white/65">India</span>
              </div>
            </div>

            <a
              href="https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-white"
            >
              Let&apos;s Talk
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/40">
            © 2026 Refinix Solutions. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-xs text-white/40 transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="text-xs text-white/40 transition-colors hover:text-primary"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="text-xs text-white/40">
            Designed & Developed by{" "}
            <span className="font-semibold text-white/70">Refinix</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
