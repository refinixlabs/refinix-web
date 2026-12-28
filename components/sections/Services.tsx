import {
  Globe,
  ShoppingCart,
  Code2,
  LayoutTemplate,
  RefreshCw,
  Settings,
  ArrowUpRight,
  Check,
} from "lucide-react";

const whatsapp = "https://wa.me/919412190210";

const services = [
  {
    icon: Globe,
    number: "01",
    title: "Business Websites",
    description:
      "Establish a professional online presence with a modern website that showcases your brand, services and business.",
    features: ["Custom Design", "Mobile Responsive", "SEO Foundation"],
  },
  {
    icon: ShoppingCart,
    number: "02",
    title: "E-commerce Websites",
    description:
      "Take your business online with an e-commerce store designed to showcase products and simplify customer purchases.",
    features: ["Product Management", "Payment Integration", "Order Management"],
  },
  {
    icon: Code2,
    number: "03",
    title: "Custom Web Applications",
    description:
      "Turn complex business requirements into functional web applications built around your workflows.",
    features: ["Custom Features", "Scalable Architecture", "API Integration"],
  },
  {
    icon: LayoutTemplate,
    number: "04",
    title: "Landing Pages",
    description:
      "Create focused landing pages for your marketing campaigns, designed to generate enquiries and conversions.",
    features: ["Conversion Focused", "Campaign Ready", "Fast Loading"],
  },
  {
    icon: RefreshCw,
    number: "05",
    title: "Website Redesign",
    description:
      "Give your existing website a fresh identity with improved design, usability, responsiveness and performance.",
    features: ["Modern UI/UX", "Better Experience", "Responsive Design"],
  },
  {
    icon: Settings,
    number: "06",
    title: "Website Maintenance",
    description:
      "Keep your website updated, secure and functioning smoothly with ongoing maintenance and technical support.",
    features: ["Regular Updates", "Bug Fixes", "Technical Support"],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-background px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* HEADING */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-primary" />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                What We Do
              </span>
            </div>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-foreground md:text-6xl">
              Digital Solutions
              <br />
              <span className="text-primary">Built Around You.</span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              From business websites to custom web applications, we create
              digital solutions that help your business move forward.
            </p>
          </div>

          <a
            href={`${whatsapp}?text=${encodeURIComponent(
              "Hi Refinix, I would like to discuss your web development services.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary transition hover:gap-4"
          >
            Discuss Your Project
            <ArrowUpRight size={19} />
          </a>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group relative flex flex-col rounded-3xl border border-(--primary)/40 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Top */}
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light transition duration-300 group-hover:bg-primary">
                    <Icon
                      size={26}
                      className="text-primary transition group-hover:text-white"
                      strokeWidth={1.8}
                    />
                  </div>

                  <span className="text-sm font-bold text-gray-300 group-hover:text-primary">
                    {service.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mt-8 text-xl font-bold text-foreground">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-muted">
                  {service.description}
                </p>

                {/* Features */}
                <div className="mt-6 space-y-3">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm text-gray-600"
                    >
                      <Check size={16} className="text-primary" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Bottom */}
                <a
                  href={`${whatsapp}?text=${encodeURIComponent(
                    `Hi Refinix, I am interested in ${service.title}. Please share more details.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${service.title}`}
                  className="mt-8 flex items-center justify-between border-t border-border pt-6 text-sm font-semibold text-foreground transition group-hover:text-primary"
                >
                  Enquire Now
                  <ArrowUpRight
                    size={19}
                    className="text-primary transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </article>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-12 rounded-3xl bg-primary-light p-8 md:flex md:items-center md:justify-between md:p-10">
          <div>
            <h3 className="text-2xl font-bold text-foreground">
              Have a unique project in mind?
            </h3>
            <p className="mt-2 text-muted">
              Let&apos;s discuss your requirements and find the right solution.
            </p>
          </div>

          <a
            href={`${whatsapp}?text=${encodeURIComponent(
              "Hi Refinix, I have a custom web development project.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 font-semibold text-white transition hover:bg-primary-hover md:mt-0"
          >
            Discuss Your Idea
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
