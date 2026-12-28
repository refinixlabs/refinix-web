import {
  ArrowUpRight,
  ExternalLink,
  ShoppingBag,
  Coffee,
  BriefcaseBusiness,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "Business Website",
    title: "Professional Business Presence",
    description:
      "A clean, modern website concept designed to establish credibility and generate business enquiries.",
    label: "Business Website Concept",
    icon: BriefcaseBusiness,
    theme: "bg-neutral-900",
    preview: (
      <div className="flex h-full flex-col justify-between p-6 text-white sm:p-8">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold tracking-wide">NEXORA.</span>
          <span className="text-xs text-white/60">MENU ☰</span>
        </div>
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-primary">
            Built for Business
          </span>
          <h3 className="mt-4 max-w-xs text-3xl font-bold leading-tight sm:text-4xl">
            Ideas Into
            <br />
            Impact.
          </h3>
          <p className="mt-3 max-w-xs text-xs leading-6 text-white/60">
            Digital solutions for businesses ready to grow.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold">
            Explore More <ArrowUpRight size={14} />
          </div>
        </div>
      </div>
    ),
  },
  {
    number: "02",
    category: "Café & Restaurant",
    title: "An Experience Beyond the Menu",
    description:
      "A warm, visually engaging café website concept with an emphasis on atmosphere, menu discovery, and customer experience.",
    label: "Café Website Concept",
    icon: Coffee,
    theme: "bg-[#34251f]",
    preview: (
      <div className="flex h-full flex-col justify-between p-6 text-white sm:p-8">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold tracking-widest">
            MORNING.
          </span>
          <span className="text-xs text-white/60">OUR MENU</span>
        </div>
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-orange-200">
            Coffee & Conversations
          </span>
          <h3 className="mt-4 max-w-xs font-serif text-4xl leading-tight sm:text-5xl">
            Your Little
            <br />
            Happy Place.
          </h3>
          <p className="mt-3 text-xs leading-6 text-white/70">
            Fresh coffee. Sweet moments. Good company.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-xs font-semibold">
            Discover Our Menu <ArrowUpRight size={14} />
          </div>
        </div>
      </div>
    ),
  },
  {
    number: "03",
    category: "E-commerce",
    title: "A Better Way to Shop Online",
    description:
      "An e-commerce website concept focused on product presentation, easy navigation, and a smooth shopping experience.",
    label: "E-commerce Concept",
    icon: ShoppingBag,
    theme: "bg-neutral-100",
    preview: (
      <div className="flex h-full flex-col justify-between p-6 text-foreground sm:p-8">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold tracking-wide">FORME.</span>
          <span className="text-xs text-muted">SHOP &nbsp; BAG (0)</span>
        </div>
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-primary">
            The Everyday Collection
          </span>
          <h3 className="mt-4 max-w-xs text-3xl font-bold leading-tight sm:text-4xl">
            Simple Things.
            <br />
            Better Living.
          </h3>
          <p className="mt-3 max-w-xs text-xs leading-6 text-muted">
            Thoughtfully selected products for everyday life.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-white">
            Shop Collection <ArrowUpRight size={14} />
          </div>
        </div>
      </div>
    ),
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-24 bg-background px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Our Work
            </span>

            <h2 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Ideas Deserve
              <br />
              <span className="text-primary">Great Execution.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
              Explore website concepts that demonstrate how we approach design,
              functionality, and digital experiences for different types of
              businesses.
            </p>
          </div>

          <p className="max-w-xs text-sm leading-7 text-muted">
            These are illustrative concepts, not completed client projects.
          </p>
        </div>

        {/* Project cards */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.number}
                className="group overflow-hidden rounded-3xl border border-(--primary)/40 bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/5"
              >
                {/* Website preview */}
                <div className="relative p-3 sm:p-4">
                  <div className="flex h-7 items-center gap-1.5 px-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                    <div className="mx-auto w-2/3 rounded-md bg-neutral-100 px-3 py-1 text-center text-[9px] text-muted">
                      www.example.com
                    </div>
                  </div>

                  <div
                    className={`h-64 overflow-hidden rounded-xl sm:h-72 ${project.theme}`}
                  >
                    {project.preview}
                  </div>

                  <span className="absolute right-7 top-7 rounded-full bg-background/95 px-3 py-1.5 text-[10px] font-semibold text-foreground shadow-sm">
                    {project.label}
                  </span>
                </div>

                {/* Project information */}
                <div className="flex flex-col gap-5 px-6 pb-7 pt-3 sm:flex-row sm:items-end sm:justify-between sm:px-7">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                      <Icon size={15} />
                      {project.category}
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-foreground">
                      {project.title}
                    </h3>

                    <p className="mt-2 max-w-lg text-sm leading-7 text-muted">
                      {project.description}
                    </p>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-(--primary)/40 text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight
                      size={19}
                      className="text-(--primary)/40 group-hover:text-white"
                    />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-14 rounded-2xl bg-primary-light px-6 py-9 text-center sm:px-10">
          <h3 className="text-2xl font-bold text-foreground">
            Have a project we can bring to life?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted">
            Tell us about your business and let&apos;s create a website that
            works for your goals.
          </p>

          <a
            href="https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20want%20to%20discuss%20a%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Start Your Project
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
