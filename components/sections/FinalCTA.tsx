import {
  ArrowUpRight,
  MessageCircle,
  Mail,
  Phone,
  CheckCircle2,
} from "lucide-react";

const benefits = [
  "Discuss your business requirements",
  "Get a solution tailored to your goals",
  "Understand the next steps",
];

export default function FinalCTA() {
  return (
    <section className="bg-background px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-foreground px-7 py-16 sm:px-12 sm:py-20 lg:px-20">
          {/* Decorative elements */}
          <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-primary/30" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            {/* Main content */}
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Let&apos;s Build Something Great
              </span>

              <h2 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Your Next Big Move
                <br />
                Starts With a <span className="text-primary">Website.</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
                Whether you need a new website, a redesign, or a custom digital
                solution, let&apos;s discuss how Refinix can help your business
                move forward.
              </p>

              <div className="mt-8 space-y-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="shrink-0 text-primary" />
                    <span className="text-sm text-white/75">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20want%20to%20discuss%20a%20website%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  <MessageCircle size={18} />
                  Start a Conversation
                  <ArrowUpRight size={17} />
                </a>

                <a
                  href="mailto:info@refinix.in"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Mail size={18} />
                  Send an Email
                </a>
              </div>
            </div>

            {/* Contact card */}
            <div className="w-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8 lg:w-80">
              <p className="text-sm font-semibold text-white/50">
                Get in touch
              </p>

              <h3 className="mt-3 text-2xl font-bold text-white">
                Let&apos;s Talk.
              </h3>

              <p className="mt-2 text-sm leading-7 text-white/55">
                Have an idea or a project in mind? We&apos;d love to hear about
                it.
              </p>

              <div className="mt-7 space-y-5">
                <a
                  href="https://wa.me/919412190210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <MessageCircle size={19} />
                  </span>
                  <span>
                    <span className="block text-xs text-white/45">
                      WhatsApp / Call
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-white transition-colors group-hover:text-primary">
                      +91 94121 90210
                    </span>
                  </span>
                </a>

                <a
                  href="mailto:info@refinix.in"
                  className="group flex items-center gap-3"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Mail size={19} />
                  </span>
                  <span>
                    <span className="block text-xs text-white/45">
                      Email us
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-white transition-colors group-hover:text-primary">
                      info@refinix.in
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <a
                  href="https://www.refinix.in"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white/60 transition-colors hover:text-primary"
                >
                  www.refinix.in
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
