import {
  Palette,
  Gauge,
  Search,
  Target,
  ArrowUpRight,
  Check,
} from "lucide-react";

const solutions = [
  {
    icon: Palette,
    number: "01",
    title: "Design That Builds Trust",
    description:
      "Create a strong first impression with professional designs that reflect your brand and make customers feel confident.",
    features: ["Modern UI/UX", "Brand-focused design"],
  },
  {
    icon: Gauge,
    number: "02",
    title: "Performance That Matters",
    description:
      "Give visitors a smooth experience with fast-loading, responsive websites built for different devices.",
    features: ["Fast loading", "Mobile responsive"],
  },
  {
    icon: Search,
    number: "03",
    title: "Built to Be Discovered",
    description:
      "Start with a strong technical SEO foundation so search engines can understand and discover your website.",
    features: ["Technical SEO", "Search-friendly structure"],
  },
  {
    icon: Target,
    number: "04",
    title: "Designed to Convert",
    description:
      "Guide visitors towards meaningful actions with clear messaging, strategic layouts and effective calls to action.",
    features: ["Clear CTAs", "User-focused journeys"],
  },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-foreground px-6 py-24 text-white md:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* HEADING */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-primary" />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              The Refinix Solution
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
            We Don&apos;t Just Build Websites.
            <br />
            <span className="text-primary">We Build Digital Experiences.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Your business needs more than an attractive website. It needs a
            digital experience that builds credibility, connects with customers
            and supports your growth.
          </p>
        </div>

        {/* SOLUTION CARDS */}
        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <article
                key={solution.number}
                className="group bg-[#111111] p-8 transition duration-300 hover:bg-[#191919] md:p-10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition group-hover:bg-primary">
                    <Icon
                      size={26}
                      className="text-primary transition group-hover:text-white"
                      strokeWidth={1.8}
                    />
                  </div>

                  <span className="text-sm font-bold text-gray-600">
                    {solution.number}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-bold">{solution.title}</h3>

                <p className="mt-4 max-w-lg leading-7 text-gray-400">
                  {solution.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  {solution.features.map((feature) => (
                    <span
                      key={feature}
                      className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-gray-300"
                    >
                      <Check size={14} className="text-primary" />
                      {feature}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-3xl bg-primary p-8 md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-white/70">
              Let&apos;s Build Something Better
            </p>

            <h3 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
              Your Next Website Could Be Your Best Business Decision.
            </h3>

            <p className="mt-4 leading-7 text-white/80">
              Tell us about your business and let&apos;s explore the right
              digital solution for you.
            </p>
          </div>

          <a
            href="https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20want%20to%20discuss%20a%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-foreground transition hover:bg-gray-100"
          >
            Let&apos;s Talk
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
