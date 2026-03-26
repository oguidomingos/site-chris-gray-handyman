import { Hammer, Zap, Paintbrush, LayoutGrid, Home, Wrench } from "lucide-react";
import type { ReactNode } from "react";

interface Service {
  icon: ReactNode;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: <Hammer className="h-6 w-6" />,
    title: "Carpentry",
    description:
      "Custom shelving, trim work, door installations, cabinet repairs and all types of woodworking projects.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Light Electrical",
    description:
      "Outlet and switch replacements, ceiling fan installs, light fixture upgrades and basic wiring tasks.",
  },
  {
    icon: <Paintbrush className="h-6 w-6" />,
    title: "Painting",
    description:
      "Interior and exterior painting, touch-ups, staining, accent walls and surface preparation.",
  },
  {
    icon: <LayoutGrid className="h-6 w-6" />,
    title: "Drywall Repairs",
    description:
      "Patch holes, fix cracks, retexture damaged sections and restore walls to a smooth finish.",
  },
  {
    icon: <Home className="h-6 w-6" />,
    title: "Home Repairs",
    description:
      "Faucet and toilet fixes, weatherstripping, caulking, door adjustments and general maintenance.",
  },
  {
    icon: <Wrench className="h-6 w-6" />,
    title: "Odd Jobs",
    description:
      "Furniture assembly, TV mounting, picture hanging, pressure washing and whatever else you need done.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            What We Do
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Handyman Services You Can Count On
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            Quality craftsmanship for every room in your home. No project is too
            small &mdash; we handle it all.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] p-7 transition-all duration-300 hover:border-brand-500/20 hover:bg-brand-500/[0.04]"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/10 text-brand-400 transition-colors group-hover:bg-brand-600/20">
                {s.icon}
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">{s.title}</h3>
              <p className="text-sm leading-relaxed text-dark-400">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
