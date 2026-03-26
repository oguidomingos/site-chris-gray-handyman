import { Wrench, MapPin, ThumbsUp } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Visual side */}
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-brand-600/20 via-brand-500/10 to-dark-900">
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-600/20">
                  <Wrench className="h-10 w-10 text-brand-400" />
                </div>
                <span className="text-2xl font-extrabold text-white">Chris Gray</span>
                <span className="text-base font-medium text-brand-400">Handyman Services</span>
                <div className="mt-2 flex items-center gap-2 text-sm text-dark-400">
                  <MapPin className="h-4 w-4 text-brand-500" />
                  Indianapolis, IN
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 rounded-xl border border-white/10 bg-dark-900/90 p-4 shadow-xl backdrop-blur sm:-right-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/20">
                  <ThumbsUp className="h-5 w-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Nextdoor</p>
                  <p className="text-xs text-dark-400">Recommended</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              About Chris
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your Neighborhood Handyman
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-dark-400">
              <p>
                Chris Gray has been helping Indianapolis homeowners tackle their
                to-do lists for years. Whether it&apos;s a squeaky door, a room
                that needs fresh paint, or a shelf that needs building, Chris
                approaches every job with the same dedication and attention to
                detail.
              </p>
              <p>
                As a trusted name on Nextdoor, Chris has built his reputation one
                satisfied neighbor at a time. He believes in honest pricing,
                showing up on time, and doing the job right the first time
                &mdash; no shortcuts, no surprises.
              </p>
              <p>
                When you hire Chris Gray Handyman Services, you&apos;re not
                getting a faceless corporation. You&apos;re getting a skilled
                craftsman who takes pride in his work and treats your home like
                his own.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
