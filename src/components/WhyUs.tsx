import { Award, BadgeDollarSign, ShieldCheck, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface Reason {
  icon: ReactNode;
  title: string;
  description: string;
}

const reasons: Reason[] = [
  {
    icon: <Award className="h-6 w-6" />,
    title: "Skilled Craftsman",
    description:
      "Years of hands-on experience in carpentry, electrical, painting and general home repair.",
  },
  {
    icon: <BadgeDollarSign className="h-6 w-6" />,
    title: "Free Estimates",
    description:
      "Every project starts with a no-obligation, transparent estimate so there are never surprises.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Honest &amp; Reliable",
    description:
      "Straightforward pricing, on-time arrivals and clear communication from start to finish.",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Clean &amp; Respectful",
    description:
      "Your home is treated with care. We clean up after every job and leave things better than we found them.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-20 sm:py-28">
      {/* Subtle background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/2 h-[400px] w-[500px] -translate-y-1/2 rounded-full bg-brand-600/5 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Why Choose Us
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            The Handyman Indianapolis Trusts
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            Chris Gray brings professionalism and pride to every repair.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <div key={r.title} className="text-center">
              <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-400">
                {r.icon}
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">{r.title}</h3>
              <p className="text-sm leading-relaxed text-dark-400">{r.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
