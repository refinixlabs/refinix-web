import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import PainPoints from "@/components/sections/PainPoints";
import Solutions from "@/components/sections/Solutions";
import Services from "@/components/sections/Services";
import WhyRefinix from "@/components/sections/WhyRefinix";
import Process from "@/components/sections/Process";
import Portfolio from "@/components/sections/Portfolio";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/sections/ContactForm";
import { MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <main>
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <PainPoints />
      <Solutions />
      <Services />
      <WhyRefinix />
      <Process />
      <Portfolio />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />

      <ContactForm />

      <a
        href="https://wa.me/919412190210"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Refinix Solutions on WhatsApp"
        className="fixed bottom-5 left-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] p-4 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#1ebe5d] sm:bottom-7 sm:left-7"
      >
        <MessageCircle size={20} />
        {/* <span>WhatsApp Us</span> */}
      </a>
    </main>
  );
}
