import {
  TrendingDown,
  ShieldAlert,
  EyeOff,
  Smartphone,
  Search,
  Users,
  ArrowUpRight,
} from "lucide-react";

const problems = [
  {
    icon: EyeOff,
    title: "Invisible Online",
    description:
      "Potential customers are searching for services like yours, but your business isn&apos;t making the right first impression online.",
    number: "01",
  },
  {
    icon: ShieldAlert,
    title: "Lack of Trust",
    description:
      "An outdated or unprofessional website makes visitors question your credibility before they even contact you.",
    number: "02",
  },
  {
    icon: TrendingDown,
    title: "Losing Customers",
    description:
      "A confusing experience, poor design or slow website can drive potential customers straight to your competitors.",
    number: "03",
  },
  {
    icon: Smartphone,
    title: "Poor Mobile Experience",
    description:
      "A website that doesn&apos;t work properly on mobile devices creates frustration and drives visitors away.",
    number: "04",
  },
  {
    icon: Search,
    title: "Hard to Find on Google",
    description:
      "Without a proper technical SEO foundation, your website may struggle to get discovered by potential customers.",
    number: "05",
  },
  {
    icon: Users,
    title: "Missed Opportunities",
    description:
      "Without clear calls to action, visitors leave without enquiring, booking or taking the next step.",
    number: "06",
  },
];

export default function PainPoints() {
  return (
    <section className="relative overflow-hidden bg-background px-6 py-24 md:py-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary-light blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* SECTION HEADING */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-primary" />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              The Challenge
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-tight text-foreground md:text-6xl">
            Is Your Website
            <br />
            <span className="text-primary">Holding You Back?</span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Your website should help your business grow, not hold it back. But
            the wrong online experience can cost you trust, customers and
            valuable opportunities.
          </p>
        </div>

        {/* PROBLEM CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => {
            const Icon = problem.icon;

            return (
              <article
                key={problem.number}
                className="group relative rounded-3xl border border-(--primary)/40 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Number */}
                <div className="absolute right-7 top-7 text-sm font-semibold text-gray-300 transition group-hover:text-primary">
                  {problem.number}
                </div>

                {/* Icon */}
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light transition duration-300 group-hover:bg-primary">
                  <Icon
                    size={26}
                    className="text-primary transition group-hover:text-white"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground">
                  {problem.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted">
                  {problem.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Business Challenge
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-primary transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary-light p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h3 className="text-2xl font-bold text-foreground">
              Your website should be your business&apos;s biggest asset.
            </h3>

            <p className="mt-2 text-muted">
              It&apos;s time to turn your online presence into an opportunity.
            </p>
          </div>

          <a
            href="#solutions"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-primary px-7 py-4 font-semibold text-white transition hover:bg-primary-hover"
          >
            See How We Help
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
