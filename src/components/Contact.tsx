import { useState } from "react";
import { Phone, Mail, MapPin, Send, Clock } from "lucide-react";
import type { FormEvent } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Contact Us
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Get Your Free Estimate
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            Tell us about your project and we&apos;ll get back to you promptly.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex h-full items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/[0.04] p-12 text-center">
                <div>
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600/20">
                    <Send className="h-6 w-6 text-brand-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Message Received!
                  </h3>
                  <p className="mt-2 text-dark-400">
                    Thanks for reaching out. Chris will get back to you shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border border-white/5 bg-white/[0.02] p-7 sm:p-9"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-dark-300"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-dark-500 outline-none transition-colors focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-sm font-medium text-dark-300"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="(317) 555-0123"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-dark-500 outline-none transition-colors focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-dark-300"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-dark-500 outline-none transition-colors focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-dark-300"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder="Describe your project or repair needs..."
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-dark-500 outline-none transition-colors focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-500"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact info sidebar */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-7">
              <h3 className="mb-5 text-lg font-bold text-white">
                Contact Information
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600/10">
                    <Phone className="h-5 w-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-dark-300">Phone</p>
                    <a
                      href="tel:+13177970194"
                      className="text-base font-semibold text-white hover:text-brand-400"
                    >
                      (317) 797-0194
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600/10">
                    <Mail className="h-5 w-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-dark-300">Email</p>
                    <a
                      href="mailto:CLGray@comcast.net"
                      className="text-base font-semibold text-white hover:text-brand-400"
                    >
                      CLGray@comcast.net
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600/10">
                    <MapPin className="h-5 w-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-dark-300">
                      Service Area
                    </p>
                    <p className="text-base font-semibold text-white">
                      Indianapolis, IN &amp; surrounding areas
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600/10">
                    <Clock className="h-5 w-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-dark-300">Hours</p>
                    <p className="text-base font-semibold text-white">
                      Mon &ndash; Sat: 8AM &ndash; 6PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-500/20 bg-brand-500/[0.04] p-7 text-center">
              <p className="text-sm font-semibold text-brand-400">
                Free Estimates
              </p>
              <p className="mt-2 text-2xl font-extrabold text-white">
                No Obligation
              </p>
              <p className="mt-2 text-sm text-dark-400">
                Call or message for a free quote on any project, big or small.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
