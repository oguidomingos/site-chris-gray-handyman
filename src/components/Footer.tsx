import { Wrench, Phone, Mail, MapPin } from "lucide-react";

const services = [
  "Carpentry",
  "Light Electrical",
  "Painting",
  "Drywall Repairs",
  "Home Repairs",
  "Odd Jobs",
];

const areas = [
  "Indianapolis",
  "Carmel",
  "Fishers",
  "Broad Ripple",
  "Greenwood",
  "Lawrence",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-dark-950 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#" className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
                <Wrench className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-bold text-white">Chris Gray</span>
                <span className="text-[11px] font-medium text-brand-400">
                  Handyman Services
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-dark-400">
              Reliable handyman services for Indianapolis homeowners. Quality
              craftsmanship, honest pricing, and free estimates on every job.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-dark-400 transition-colors hover:text-brand-400"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Service Areas
            </h4>
            <ul className="space-y-2">
              {areas.map((a) => (
                <li key={a} className="text-sm text-dark-400">
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+13177970194"
                  className="flex items-center gap-2 text-sm text-dark-400 transition-colors hover:text-brand-400"
                >
                  <Phone className="h-4 w-4 text-brand-500" />
                  (317) 797-0194
                </a>
              </li>
              <li>
                <a
                  href="mailto:CLGray@comcast.net"
                  className="flex items-center gap-2 text-sm text-dark-400 transition-colors hover:text-brand-400"
                >
                  <Mail className="h-4 w-4 text-brand-500" />
                  CLGray@comcast.net
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-dark-400">
                <MapPin className="h-4 w-4 text-brand-500" />
                Indianapolis, IN
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-dark-500">
            &copy; {year} Chris Gray Handyman Services. All rights reserved.
          </p>
          <p className="text-xs text-dark-600">
            Indianapolis, IN &middot; Free Estimates
          </p>
        </div>
      </div>
    </footer>
  );
}
