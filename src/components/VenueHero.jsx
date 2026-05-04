import { MapIcon } from "lucide-react";

const VenueHero = () => (
  <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-r from-[#e2c46a] via-white to-[#f8fafc]">
    <div className="mx-auto flex max-w-7xl lg:max-w-[1400px] flex-col gap-8 px-4 lg:px-6 py-10 md:flex-row md:items-center">
      <div className="relative z-10 flex-1 space-y-4">
        <p className="text-sm md:text-base font-semibold uppercase tracking-[0.12em] text-[#1396BB]">
          Deluxe Catering · Plan with confidence
        </p>
        <h1 className="font-heading text-3xl md:text-5xl lg:text-[46px] text-slate-900 leading-tight">
          Find a nearby venue that fits your moment
        </h1>
        <p className="max-w-xl text-slate-600 text-lg md:text-xl">
          Discover hand-picked spaces with photos and distances. Book with one tap or explore nearby options instantly.
        </p>
      </div>
      <div className="relative flex-1">
        <div className="relative z-10 rounded-3xl border border-slate-200 bg-white shadow-xl p-6 md:p-8 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AC2B]/15 text-[#D4AC2B]">
              <MapIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Venue preview</p>
              <p className="text-xs text-slate-500">See locations update as you browse</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-slate-600 text-base min-h-[88px]">
            “Hover venues to highlight pins. Click to focus the map and view details instantly.”
          </div>
        </div>
        <div className="absolute -left-10 -top-8 h-32 w-32 rounded-full bg-[#D4AC2B]/15 blur-3xl" />
        <div className="absolute -right-12 bottom-0 h-28 w-28 rounded-full bg-[#1396BB]/15 blur-3xl" />
      </div>
    </div>
  </section>
);

export default VenueHero;






