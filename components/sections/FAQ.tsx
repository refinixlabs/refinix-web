"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle, ArrowUpRight } from "lucide-react";

const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "Website pricing depends on the type of website, number of pages, features, and overall complexity. Contact us with your requirements and we&apos;ll discuss a suitable solution and transparent pricing.",
  },
  {
    question: "How long does it take to develop a website?",
    answer:
      "The timeline depends on the project scope, design requirements, features, and content availability. A simple business website generally takes less time than a custom web application or e-commerce platform. We&apos;ll provide an estimated timeline before starting.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. We build responsive websites designed to work across mobile phones, tablets, laptops, and desktop screens.",
  },
  {
    question: "Will my website be SEO-friendly?",
    answer:
      "We follow SEO-friendly development practices such as proper page structure, metadata, responsive layouts, and performance considerations. Search rankings also depend on content quality, competition, backlinks, and ongoing SEO efforts.",
  },
  {
    question: "Do you provide domain and hosting?",
    answer:
      "We can help you choose and configure a domain and hosting provider. Domain registration and hosting charges are generally separate from website development costs unless included in your project proposal.",
  },
  {
    question: "Can I update my website after it is launched?",
    answer:
      "Yes. Depending on your website requirements, we can build content management features or provide assistance with updates and ongoing maintenance.",
  },
  {
    question: "Do you redesign existing websites?",
    answer:
      "Yes. We can redesign existing websites to improve their appearance, user experience, mobile responsiveness, performance, and overall business effectiveness.",
  },
  {
    question: "Do you provide website maintenance and support?",
    answer:
      "Yes. We can discuss ongoing maintenance, updates, technical assistance, and improvements based on your requirements. The scope and pricing can be agreed upon separately.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-primary-light/40 px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Left content */}
          <div className="lg:sticky lg:top-32">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background px-4 py-2 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Frequently Asked Questions
            </span>

            <h2 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Got Questions?
              <br />
              <span className="text-primary">We&apos;ve Got Answers.</span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-8 text-muted">
              Everything you need to know before starting your website project
              with Refinix Solutions.
            </p>

            <div className="mt-9 rounded-2xl border border-primary/40 bg-background p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                <MessageCircle size={22} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-foreground">
                Still have questions?
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted">
                Can&apos;t find what you&apos;re looking for? Talk to us
                directly.
              </p>

              <a
                href="https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20have%20some%20questions%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              >
                Chat on WhatsApp
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          {/* FAQ accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border bg-background transition-colors ${
                    isOpen ? "border-primary/60" : "border-primary/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left sm:px-7"
                  >
                    <span className="text-sm font-semibold leading-6 text-foreground sm:text-base">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
                        isOpen
                          ? "rotate-180 bg-primary text-white"
                          : "bg-primary-light text-primary"
                      }`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-8 text-muted sm:px-7">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
