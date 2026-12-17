// "use client";

// import { FormEvent, useEffect, useState } from "react";
// import { ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";

// const services = [
//   "Website Design & Development",
//   "E-commerce Website",
//   "Custom Web Application",
//   "Digital Marketing",
//   "SEO",
//   "Branding & Graphic Design",
//   "Other",
// ];

// const budgets = [
//   "Under ₹10,000",
//   "₹10,000 – ₹25,000",
//   "₹25,000 – ₹50,000",
//   "₹50,000 – ₹1,00,000",
//   "₹1,00,000+",
//   "Not decided yet",
// ];

// const timelines = [
//   "Immediately",
//   "Within 2–4 weeks",
//   "Within 1–3 months",
//   "Just exploring",
// ];

// const inputClass =
//   "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10";

// export default function ContactForm() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [status, setStatus] = useState<{
//     type: "success" | "error";
//     message: string;
//   } | null>(null);

//   // Automatically open 20 seconds after page load.
//   // After closing, schedule the next automatic opening.
//   useEffect(() => {
//     if (isOpen) return;

//     const timer = window.setTimeout(() => {
//       setIsOpen(true);
//     }, 20_000);

//     return () => window.clearTimeout(timer);
//   }, [isOpen]);

//   // Close popup using the Escape key and prevent background scrolling.
//   useEffect(() => {
//     if (!isOpen) return;

//     document.body.style.overflow = "hidden";

//     function handleEscape(event: KeyboardEvent) {
//       if (event.key === "Escape") {
//         setIsOpen(false);
//       }
//     }

//     window.addEventListener("keydown", handleEscape);

//     return () => {
//       document.body.style.overflow = "";
//       window.removeEventListener("keydown", handleEscape);
//     };
//   }, [isOpen]);

//   function openForm() {
//     setStatus(null);
//     setIsOpen(true);
//   }

//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     setLoading(true);
//     setStatus(null);

//     const form = event.currentTarget;
//     const formData = new FormData(form);
//     const payload = Object.fromEntries(formData.entries());

//     try {
//       const response = await fetch("/api/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(result.error || "Something went wrong.");
//       }

//       form.reset();

//       setStatus({
//         type: "success",
//         message:
//           "Your inquiry has been sent successfully. We&apos;ll get back to you soon!",
//       });
//     } catch (error) {
//       setStatus({
//         type: "error",
//         message:
//           error instanceof Error
//             ? error.message
//             : "Unable to send your inquiry. Please try again.",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <>
//       {/* Sticky bottom CTA */}
//       <button
//         type="button"
//         onClick={openForm}
//         className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white shadow-xl transition hover:bg-primary-hover hover:shadow-2xl"
//       >
//         Get a Free Quote
//         <ArrowRight size={18} />
//       </button>

//       {/* Popup overlay */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-5"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) {
//               setIsOpen(false);
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="contact-form-title"
//             className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-border bg-background p-6 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 sm:rounded-3xl sm:p-8"
//           >
//             {/* Close button */}
//             <button
//               type="button"
//               onClick={() => setIsOpen(false)}
//               aria-label="Close contact form"
//               className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-foreground transition hover:bg-primary hover:text-white"
//             >
//               <X size={20} />
//             </button>

//             {/* Header */}
//             <div className="mb-7 pr-10">
//               <span className="mb-3 inline-flex rounded-full bg-primary-light px-3 py-1.5 text-xs font-semibold text-primary">
//                 Start a Project
//               </span>

//               <h2
//                 id="contact-form-title"
//                 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
//               >
//                 Have a project in mind?
//                 <span className="text-primary"> Let&apos;s talk.</span>
//               </h2>

//               <p className="mt-2 text-sm leading-6 text-muted">
//                 Tell us what you&apos;re looking to build. We&apos;ll get back to you to
//                 discuss your project.
//               </p>
//             </div>

//             {/* Form */}
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="grid gap-4 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="name"
//                     className="mb-2 block text-sm font-medium text-foreground"
//                   >
//                     Your name *
//                   </label>
//                   <input
//                     id="name"
//                     name="name"
//                     type="text"
//                     placeholder="John Doe"
//                     autoComplete="name"
//                     required
//                     maxLength={100}
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="businessName"
//                     className="mb-2 block text-sm font-medium text-foreground"
//                   >
//                     Business name
//                   </label>
//                   <input
//                     id="businessName"
//                     name="businessName"
//                     type="text"
//                     placeholder="Your company"
//                     autoComplete="organization"
//                     maxLength={150}
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="mb-2 block text-sm font-medium text-foreground"
//                   >
//                     Email address *
//                   </label>
//                   <input
//                     id="email"
//                     name="email"
//                     type="email"
//                     placeholder="you@example.com"
//                     autoComplete="email"
//                     required
//                     maxLength={254}
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="phone"
//                     className="mb-2 block text-sm font-medium text-foreground"
//                   >
//                     Phone / WhatsApp *
//                   </label>
//                   <input
//                     id="phone"
//                     name="phone"
//                     type="tel"
//                     placeholder="+91 XXXXX XXXXX"
//                     autoComplete="tel"
//                     required
//                     maxLength={20}
//                     className={inputClass}
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label
//                   htmlFor="service"
//                   className="mb-2 block text-sm font-medium text-foreground"
//                 >
//                   Which service do you need? *
//                 </label>
//                 <select
//                   id="service"
//                   name="service"
//                   required
//                   defaultValue=""
//                   className={inputClass}
//                 >
//                   <option value="" disabled>
//                     Select a service
//                   </option>
//                   {services.map((service) => (
//                     <option key={service} value={service}>
//                       {service}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="grid gap-4 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="budget"
//                     className="mb-2 block text-sm font-medium text-foreground"
//                   >
//                     Approximate budget
//                   </label>
//                   <select
//                     id="budget"
//                     name="budget"
//                     defaultValue=""
//                     className={inputClass}
//                   >
//                     <option value="">Select your budget</option>
//                     {budgets.map((budget) => (
//                       <option key={budget} value={budget}>
//                         {budget}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="timeline"
//                     className="mb-2 block text-sm font-medium text-foreground"
//                   >
//                     When would you like to start?
//                   </label>
//                   <select
//                     id="timeline"
//                     name="timeline"
//                     defaultValue=""
//                     className={inputClass}
//                   >
//                     <option value="">Select timeline</option>
//                     {timelines.map((timeline) => (
//                       <option key={timeline} value={timeline}>
//                         {timeline}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label
//                   htmlFor="message"
//                   className="mb-2 block text-sm font-medium text-foreground"
//                 >
//                   Tell us about your project *
//                 </label>
//                 <textarea
//                   id="message"
//                   name="message"
//                   rows={4}
//                   placeholder="Describe your business, requirements, or project idea..."
//                   required
//                   minLength={10}
//                   maxLength={3000}
//                   className={`${inputClass} resize-y`}
//                 />
//               </div>

//               {status && (
//                 <div
//                   role="status"
//                   aria-live="polite"
//                   className={`flex items-start gap-3 rounded-xl p-4 text-sm ${
//                     status.type === "success"
//                       ? "bg-primary-light text-foreground"
//                       : "bg-red-50 text-red-700"
//                   }`}
//                 >
//                   {status.type === "success" && (
//                     <CheckCircle2 size={20} className="shrink-0 text-primary" />
//                   )}
//                   <p>{status.message}</p>
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 {loading ? (
//                   <>
//                     <Loader2 size={18} className="animate-spin" />
//                     Sending inquiry...
//                   </>
//                 ) : (
//                   <>
//                     Send Project Inquiry
//                     <ArrowRight size={18} />
//                   </>
//                 )}
//               </button>

//               <p className="text-center text-xs leading-5 text-muted">
//                 Your information will only be used to respond to your inquiry.
//               </p>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  X,
  MessageCircle,
} from "lucide-react";

const services = [
  "Website Design & Development",
  "E-commerce Website",
  "Custom Web Application",
  "Digital Marketing",
  "SEO",
  "Branding & Graphic Design",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted/70 hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10";

export default function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState("");

  // Show automatically once per browsing session.
  useEffect(() => {
    try {
      if (sessionStorage.getItem("refinix-contact-shown")) return;
    } catch {
      // Continue without session storage if unavailable.
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem("refinix-contact-shown", "true");
      } catch {}

      setIsOpen(true);
    }, 20_000);

    return () => window.clearTimeout(timer);
  }, []);

  // Prevent background scrolling and support Escape to close.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  function markPopupShown() {
    try {
      sessionStorage.setItem("refinix-contact-shown", "true");
    } catch {}
  }

  function openForm() {
    markPopupShown();
    setStatus("");
    setSubmitted(false);
    setIsOpen(true);
  }

  function closeForm() {
    markPopupShown();
    setIsOpen(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const googleFormUrl =
      "https://docs.google.com/forms/d/1AuKzzXUSiABQ5CWWSQnlIzFxAf85bCIZn86QyTOOG3g/formResponse";

    const googleFormData = new URLSearchParams();

    // Google Forms field mappings
    googleFormData.append(
      "entry.1312311680",
      String(formData.get("name") || ""),
    );

    googleFormData.append(
      "entry.967400625",
      String(formData.get("phone") || ""),
    );

    googleFormData.append(
      "entry.1895780055",
      String(formData.get("service") || ""),
    );

    googleFormData.append(
      "entry.279123166",
      String(formData.get("message") || ""),
    );

    try {
      await fetch(googleFormUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: googleFormData.toString(),
      });

      form.reset();
      setSubmitted(true);
    } catch (error) {
      console.error("Google Forms submission error:", error);

      setStatus(
        "Unable to send your request. Please try again or contact us on WhatsApp.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Sticky callback button */}
      <button
        type="button"
        onClick={openForm}
        className="fixed bottom-5 left-1/2 z-40 flex -translate-x-20 items-center gap-3 whitespace-nowrap rounded-full bg-primary py-3 pl-4 pr-5 text-white shadow-xl shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-2xl sm:bottom-7 sm:left-auto sm:right-7 sm:translate-x-0"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
          <MessageCircle size={19} />
        </span>

        <span className="text-left">
          <span className="block text-sm font-bold">Request a Callback</span>
          <span className="block text-[11px] text-white/80">
            Let&apos;s discuss your project
          </span>
        </span>

        <ArrowRight size={17} />
      </button>

      {/* Contact popup */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeForm();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-form-title"
            className="relative max-h-[94dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-border bg-background shadow-2xl sm:max-h-[90dvh] sm:rounded-3xl"
          >
            {/* Header */}
            <div className="relative border-b border-border bg-primary-light/60 px-6 py-7 sm:px-9 sm:py-8">
              <button
                type="button"
                onClick={closeForm}
                aria-label="Close contact form"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:bg-primary hover:text-white"
              >
                <X size={19} />
              </button>

              <div className="pr-10">
                <h2
                  id="contact-form-title"
                  className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Let&apos;s discuss your project.
                </h2>

                <p className="mt-3 max-w-md text-sm leading-6 text-muted">
                  Share a few details and we&apos;ll call you to understand your
                  requirements.
                </p>
              </div>
            </div>

            {/* Success state */}
            {submitted ? (
              <div className="px-6 py-14 text-center sm:px-10 sm:py-16">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-light text-primary">
                  <CheckCircle2 size={34} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-foreground">
                  Thank you for reaching out!
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-muted">
                  We&apos;ve received your callback request. Our team will
                  contact you soon to discuss your project.
                </p>

                <button
                  type="button"
                  onClick={closeForm}
                  className="mt-8 rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                >
                  Done
                </button>
              </div>
            ) : (
              /* Form */
              <div className="px-6 py-7 sm:px-9 sm:py-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Your name *
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      autoComplete="name"
                      required
                      maxLength={100}
                      className={inputClass}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Phone number *
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      maxLength={20}
                      className={inputClass}
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      What do you need? *
                    </label>

                    <select
                      id="service"
                      name="service"
                      required
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>

                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Optional message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Tell us a little about your project{" "}
                      <span className="font-normal text-muted">(optional)</span>
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="A short description..."
                      maxLength={3000}
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  {status && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
                    >
                      {status}
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending request...
                      </>
                    ) : (
                      <>
                        Request a Callback
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs leading-5 text-muted">
                    We&apos;ll contact you to discuss your project. No
                    obligation.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
