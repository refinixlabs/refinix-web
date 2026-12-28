// import {
//   ShieldCheck,
//   Lightbulb,
//   Code2,
//   Handshake,
//   CheckCircle2,
//   ArrowUpRight,
// } from "lucide-react";

// const principles = [
//   {
//     icon: Lightbulb,
//     title: "Understand Before Building",
//     description:
//       "Every project starts with understanding your business, audience, and actual requirements.",
//   },
//   {
//     icon: Code2,
//     title: "Build With Purpose",
//     description:
//       "We focus on useful features, thoughtful design, and technology that serves your goals.",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Quality Over Shortcuts",
//     description:
//       "We pay attention to responsiveness, usability, performance, and the details that matter.",
//   },
//   {
//     icon: Handshake,
//     title: "Work as a Partner",
//     description:
//       "We believe in transparent communication, realistic expectations, and collaborative decisions.",
//   },
// ];

// const commitments = [
//   "Clear project discussions",
//   "Defined project requirements",
//   "Responsive website development",
//   "Testing before launch",
// ];

// export default function Testimonials() {
//   return (
//     <section className="bg-foreground px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
//       <div className="mx-auto max-w-7xl">
//         <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
//           {/* Left content */}
//           <div>
//             <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-primary">
//               <span className="h-2 w-2 rounded-full bg-primary" />
//               The Refinix Promise
//             </span>

//             <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
//               Good Work Starts With{" "}
//               <span className="text-primary">Good Principles.</span>
//             </h2>

//             <p className="mt-6 max-w-lg text-base leading-8 text-white/60 sm:text-lg">
//               A successful website isn&apos;t just about how it looks. It&apos;s about
//               understanding the business behind it and creating something
//               useful, reliable, and built with purpose.
//             </p>

//             <div className="mt-9 rounded-2xl border border-white/10 bg-white/5 p-6">
//               <p className="text-sm font-semibold text-white">
//                 What you can expect when working with us
//               </p>

//               <div className="mt-5 grid gap-4 sm:grid-cols-2">
//                 {commitments.map((item) => (
//                   <div key={item} className="flex items-center gap-2.5">
//                     <CheckCircle2 size={17} className="shrink-0 text-primary" />
//                     <span className="text-sm text-white/70">{item}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <a
//               href="https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20would%20like%20to%20discuss%20a%20website%20project."
//               target="_blank"
//               rel="noopener noreferrer"
//               className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
//             >
//               Talk to Our Team
//               <ArrowUpRight size={18} />
//             </a>
//           </div>

//           {/* Right principles */}
//           <div className="grid gap-4 sm:grid-cols-2">
//             {principles.map((principle, index) => {
//               const Icon = principle.icon;

//               return (
//                 <div
//                   key={principle.title}
//                   className={`rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-primary/40 ${
//                     index === 1 || index === 2 ? "sm:translate-y-8" : ""
//                   }`}
//                 >
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
//                     <Icon size={23} strokeWidth={1.8} />
//                   </div>

//                   <h3 className="mt-6 text-lg font-bold text-white">
//                     {principle.title}
//                   </h3>

//                   <p className="mt-3 text-sm leading-7 text-white/55">
//                     {principle.description}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { Star, Quote, ArrowUpRight } from "lucide-react";

const testimonials = [
  {
    name: "Client Name",
    role: "Business Owner",
    company: "Company Name",
    initials: "CN",
    quote:
      "Replace this with a genuine testimonial from your client. Mention the challenge, experience of working with Refinix, and the outcome.",
  },
  {
    name: "Client Name",
    role: "Founder",
    company: "Company Name",
    initials: "CN",
    quote:
      "Add an authentic client review describing the website project, communication, design quality, or overall experience.",
  },
  {
    name: "Client Name",
    role: "Business Owner",
    company: "Company Name",
    initials: "CN",
    quote:
      "Use a real customer statement here. Keep it specific, natural, and focused on what the client genuinely appreciated.",
  },
];

function Stars() {
  return (
    <div
      className="flex items-center gap-1 text-primary"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={15} fill="currentColor" strokeWidth={1.5} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const count = testimonials.length;

  const gridClass =
    count === 1
      ? "grid-cols-1 max-w-3xl mx-auto"
      : count === 2
        ? "grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-background px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Client Experiences
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Don&apos;t Just Take
            <br />
            <span className="text-primary">Our Word for It.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
            The best measure of our work is the experience of the people we work
            with.
          </p>
        </div>

        {/* Dynamic testimonial layout */}
        <div className={`mt-16 grid items-stretch gap-6 ${gridClass}`}>
          {testimonials.map((testimonial) => (
            <article
              key={`${testimonial.name}-${testimonial.role}`}
              className={`group relative flex flex-col rounded-3xl border border-(--primary)/40 bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-foreground/5 sm:p-8 ${
                count === 1 ? "p-9 sm:p-12" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <Stars />
                <Quote
                  size={count === 1 ? 38 : 30}
                  className="text-primary/25"
                  fill="currentColor"
                />
              </div>

              <p
                className={`mt-8 flex-1 leading-8 text-foreground/80 ${
                  count === 1 ? "text-lg sm:text-xl sm:leading-9" : "text-base"
                }`}
              >
                “{testimonial.quote}”
              </p>

              <div className="mt-8 border-t border-border pt-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex items-center justify-center rounded-full bg-primary text-sm font-bold text-white ${
                      count === 1 ? "h-14 w-14" : "h-11 w-11"
                    }`}
                  >
                    {testimonial.initials}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      {testimonial.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      {testimonial.role} · {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl bg-foreground px-7 py-8 sm:flex-row sm:px-10">
          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Ready to become our next success story?
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Let&apos;s talk about what we can build for your business.
            </p>
          </div>

          <a
            href="https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20want%20to%20discuss%20a%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Start a Conversation
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
