import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Globe,
  Zap,
  TrendingUp,
} from "lucide-react";

const whatsapp =
  "https://wa.me/919412190210?text=Hi%20Refinix%2C%20I%20want%20a%20website%20for%20my%20business.";

const highlights = [
  { icon: Zap, label: "Modern & Responsive Design" },
  { icon: Globe, label: "SEO-Friendly Development" },
  { icon: TrendingUp, label: "Built Around Your Business" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#fff0eb] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* LEFT CONTENT */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0eb] px-4 py-2 text-sm font-semibold text-[#c93b1c]">
            <span className="h-2 w-2 rounded-full bg-[#e34a27]" />
            Web Development for Growing Businesses
          </div>

          <h1 className="mt-8 text-5xl font-black leading-[1.08] tracking-tight text-black md:text-6xl xl:text-7xl">
            Your Business
            <br />
            Deserves a
            <br />
            <span className="text-[#e34a27]">Better Website.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-600">
            We design and develop modern, high-performance websites that build
            trust, attract customers and help your business grow online.
          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 rounded-full bg-[#e34a27] px-7 py-4 font-semibold text-white transition hover:bg-[#c93b1c]"
            >
              Get a Free Consultation
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#services"
              className="flex items-center justify-center gap-2 rounded-full border border-black px-7 py-4 font-semibold text-black transition hover:bg-black hover:text-white"
            >
              Explore Services
              <ArrowRight size={18} />
            </a>
          </div>

          {/* HIGHLIGHTS */}
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4">
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon size={19} className="text-[#e34a27]" />
                <span className="text-xs font-medium text-gray-700">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative">
          {/* Decorative shape */}
          <div className="absolute -right-10 top-0 h-72 w-72 rounded-full bg-[#e34a27]/10 blur-3xl" />

          {/* Website mockup */}
          <div className="relative rounded-[2rem] border border-gray-200 bg-white p-3 shadow-2xl shadow-[#e34a27]/10">
            <div className="overflow-hidden rounded-2xl border border-gray-100">
              {/* Browser header */}
              <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />

                <div className="ml-4 flex-1 rounded-md bg-gray-100 px-4 py-2 text-center text-xs text-gray-400">
                  www.yourbusiness.com
                </div>
              </div>

              {/* Mock website */}
              <div className="bg-white p-7 md:p-10">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black">
                    brand<span className="text-[#e34a27]">.</span>
                  </span>

                  <div className="flex gap-4 text-xs text-gray-500">
                    <span>Home</span>
                    <span>About</span>
                    <span>Services</span>
                  </div>
                </div>

                <div className="py-16">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#e34a27]">
                    Welcome to the future
                  </p>

                  <h2 className="mt-5 text-4xl font-black leading-tight text-black">
                    Build Your
                    <br />
                    <span className="text-[#e34a27]">Digital Presence.</span>
                  </h2>

                  <p className="mt-4 max-w-xs text-sm leading-6 text-gray-500">
                    Modern digital solutions designed for your business growth.
                  </p>

                  <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e34a27] px-6 py-3 text-xs font-semibold text-white">
                    Get Started
                    <ArrowUpRight size={14} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[Code2, Globe, Zap].map((Icon, index) => (
                    <div
                      key={index}
                      className="flex justify-center rounded-xl bg-[#fff0eb] py-5"
                    >
                      <Icon className="text-[#e34a27]" size={25} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating card */}
          <div className="absolute -bottom-6 -left-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-xl md:-left-10">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#fff0eb] p-3">
                <CheckCircle2 className="text-[#e34a27]" size={23} />
              </div>

              <div>
                <p className="font-bold text-black">Built for Growth</p>
                <p className="text-xs text-gray-500">Designed with purpose</p>
              </div>
            </div>
          </div>

          {/* Growth card */}
          <div className="absolute -right-3 top-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl md:-right-8">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-[#e34a27]" size={25} />
              <div>
                <p className="font-bold text-black">Smart Solutions</p>
                <p className="text-xs text-gray-500">Made for businesses</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
