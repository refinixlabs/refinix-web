import {
  MessageCircle,
  ClipboardList,
  Palette,
  Code2,
  Rocket,
  ArrowUpRight,
  Check,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Discovery & Discussion",
    description:
      "We discuss your business, target audience, requirements, and goals to understand what your website needs to achieve.",
    deliverables: ["Project discussion", "Goals and requirements"],
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Planning & Structure",
    description:
      "We define the website structure, important pages, features, and user journey before development begins.",
    deliverables: ["Website structure", "Feature planning"],
  },
  {
    number: "03",
    icon: Palette,
    title: "Design & Development",
    description:
      "We create the visual experience and develop a responsive website tailored to your brand and business requirements.",
    deliverables: ["UI implementation", "Responsive development"],
  },
  {
    number: "04",
    icon: Code2,
    title: "Testing & Refinement",
    description:
      "We test the website across devices, review functionality, and refine the experience before it goes live.",
    deliverables: ["Functionality testing", "Final refinements"],
  },
  {
    number: "05",
    icon: Rocket,
    title: "Launch & Support",
    description:
      "After final approval, we deploy your website and help you move forward with ongoing improvements when needed.",
    deliverables: ["Website deployment", "Post-launch assistance"],
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 bg-primary-light/40 px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background px-4 py-2 text-sm font-semibold text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            How We Work
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            From First Idea to{" "}
            <span className="text-primary">Live Website.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
            A clear and collaborative process that keeps your project moving in
            the right direction.
          </p>
        </div>

        {/* Process cards */}
        <div className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-(--primary)/40 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-primary">
                    {step.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>
                </div>

                <h3 className="mt-7 text-lg font-bold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {step.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-border pt-5">
                  {step.deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-primary" />
                      <span className="text-xs font-medium text-muted">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {index !== steps.length - 1 && (
                  <div className="pointer-events-none absolute -right-3 top-10 z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-border bg-background text-primary lg:flex">
                    <ArrowUpRight size={13} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl bg-foreground px-7 py-8 sm:flex-row sm:px-10">
          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Have a project in mind?
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Let&apos;s discuss your requirements and plan your next website.
            </p>
          </div>

          <a
            href="https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20want%20to%20start%20a%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Start a Project
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
