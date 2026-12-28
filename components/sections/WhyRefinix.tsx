import {
  Target,
  Zap,
  Search,
  MessageSquare,
  ShieldCheck,
  Headphones,
  ArrowUpRight,
  Check,
} from "lucide-react";

const reasons = [
  {
    icon: Target,
    title: "Business-First Approach",
    description:
      "We start by understanding your business, audience, and goals before deciding how your website should look and work.",
  },
  {
    icon: Zap,
    title: "Performance That Matters",
    description:
      "We focus on responsive layouts, fast-loading pages, and smooth experiences across devices.",
  },
  {
    icon: Search,
    title: "SEO-Ready Foundation",
    description:
      "We build with clean structure, metadata, and technical SEO fundamentals to help search engines understand your website.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "Stay informed throughout the project with straightforward communication and a clear development process.",
  },
  {
    icon: ShieldCheck,
    title: "Practical Solutions",
    description:
      "We choose technologies and features based on what your business actually needs, not unnecessary complexity.",
  },
  {
    icon: Headphones,
    title: "Support Beyond Launch",
    description:
      "Our work doesn&apos;t have to end when your website goes live. We can help with improvements and ongoing maintenance.",
  },
];

export default function WhyRefinix() {
  return (
    <section
      id="why-refinix"
      className="scroll-mt-24 bg-background px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left content */}
          <div className="lg:sticky lg:top-32">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Why Refinix
            </span>

            <h2 className="mt-6 max-w-xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              A Better Website Starts With{" "}
              <span className="text-primary">The Right Partner.</span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-muted sm:text-lg">
              Your website is an important part of your business. You need more
              than someone who can write code — you need a partner who
              understands what your business is trying to achieve.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "Solutions aligned with your business goals",
                "Modern, responsive development",
                "A focus on user experience and performance",
                "Clear communication from start to launch",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium text-foreground sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20want%20to%20discuss%20a%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Let&apos;s Discuss Your Project
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Right feature cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <div
                  key={reason.title}
                  className={`group rounded-2xl border border-(--primary)/40 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 ${
                    index === 0 || index === 3 ? "sm:translate-y-1" : ""
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-foreground">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
