import { Star, Quote } from "lucide-react";

interface Testimonial {
  name: string;
  location: string;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Jennifer M.",
    location: "Broad Ripple, IN",
    text: "Chris did a fantastic job repairing our deck railing and installing new shelving in the garage. He was on time, professional, and the price was more than fair. Highly recommend!",
  },
  {
    name: "David R.",
    location: "Carmel, IN",
    text: "We had a long list of small repairs that had been piling up for months. Chris knocked them all out in one visit. Quality work and great communication throughout.",
  },
  {
    name: "Sarah T.",
    location: "Fishers, IN",
    text: "Found Chris on Nextdoor and so glad I did. He patched our drywall and repainted the living room beautifully. You can\u0027t even tell there was ever damage. Will call again!",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-brand-400 text-brand-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-[400px] w-[500px] rounded-full bg-brand-600/5 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            Real feedback from Indianapolis homeowners.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] p-7 transition-all duration-300 hover:border-brand-500/20 hover:bg-brand-500/[0.04]"
            >
              <Quote className="mb-4 h-8 w-8 text-brand-600/40" />
              <Stars />
              <p className="mt-4 text-sm leading-relaxed text-dark-300">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-6 border-t border-white/5 pt-4">
                <p className="text-sm font-bold text-white">{t.name}</p>
                <p className="text-xs text-dark-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
