import { MapPin, Navigation, Search } from "lucide-react";

const SearchPanel = ({
  selectedVenue,
  handleVenueFocus,
  handleUseMyLocation,
  searchTerm,
  setSearchTerm,
  handleSearch,
  searchInputRef,
  locationMessage,
  states,
  regions,
  stateFilter,
  setStateFilter,
  regionFilter,
  setRegionFilter,
  capacityMin,
  setCapacityMin,
}) => (
  <section className="mx-auto max-w-7xl lg:max-w-[1400px] px-4 lg:px-6 pb-8 pt-8">
    <div className="rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200/50 p-4 md:p-6 flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <h2 className="font-heading text-xl md:text-2xl text-slate-900">Find a venue</h2>
        <p className="text-sm md:text-base text-slate-600">
          Enter a venue name to start, or use your current location.
        </p>
      </div>
      <form
        className="flex flex-col gap-3 md:flex-row md:items-center"
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
      >
        <div className="flex w-full flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            ref={searchInputRef}
            className="w-full bg-transparent text-base outline-none placeholder:text-slate-400"
            placeholder="Venue name"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1396BB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f7da1]"
          type="submit"
        >
          <MapPin className="h-4 w-4" />
          Find venues
        </button>
      </form>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:items-end">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-600">State</label>
          <select
            className="w-full rounded-lg capitalize border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
          >
            <option value="">All states</option>
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-600">Region</label>
          <select
            className="w-full rounded-lg capitalize   border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
          >
            <option value="">All regions</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-600">Min capacity</label>
          <input
            type="number"
            min="0"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
            value={capacityMin}
            onChange={(e) => setCapacityMin(e.target.value)}
            placeholder="e.g. 300"
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
        <button
          onClick={handleUseMyLocation}
          type="button"
          className="inline-flex items-center gap-2 text-[#1396BB] font-semibold hover:underline"
        >
          <Navigation className="h-4 w-4" />
          Use my current location
        </button>
        <button
          type="button"
          onClick={() => window.open("https://deluxecatering.com/venues/", "_blank")}
          className="inline-flex items-center gap-2 text-slate-600 hover:underline"
        >
          View venue directory
        </button>
        {locationMessage ? (
          <span className="text-xs text-slate-500">{locationMessage}</span>
        ) : null}
      </div>
    </div>
  </section>
);

export default SearchPanel;

