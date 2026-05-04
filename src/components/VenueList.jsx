const VenueList = ({
  visibleVenues,
  selectedVenueId,
  hoveredVenueId,
  setHoveredVenueId,
  handleVenueFocus,
  renderDistance,
  handleShowAllVenues,
  userLocation,
  hasRadiusFilter,
  venuesLoading,
  venuesError,
  isFetchingAll,
}) => (
  <section className="md:w-[40%] lg:w-[38%] xl:w-[34%]">
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
        <div>
          <p className="text-base md:text-lg font-semibold text-slate-900 font-heading">
            {isFetchingAll
              ? `Fetching all venues...`
              : hasRadiusFilter
              ? visibleVenues.length === 0
                ? "No venues in this area"
                : `${visibleVenues.length} venues within 50 miles`
              : `${visibleVenues.length} venues available`}
          </p>
          <p className="text-sm text-slate-500">Hover a card to highlight the pin.</p>
        </div>
      </div>

      <div className="scrollbar-thin-custom grow overflow-y-auto divide-y divide-slate-100">
        {venuesLoading ? (
          <div className="flex flex-col gap-3 px-4 py-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50 p-3 animate-pulse"
              >
                <div className="h-20 w-28 rounded-xl bg-slate-200" />
                <div className="flex flex-1 flex-col gap-2">
                  <div className="h-4 w-1/2 rounded bg-slate-200" />
                  <div className="h-3 w-1/3 rounded bg-slate-200" />
                  <div className="h-3 w-2/3 rounded bg-slate-200" />
                  <div className="flex gap-2">
                    <div className="h-7 w-20 rounded-full bg-slate-200" />
                    <div className="h-7 w-24 rounded-full bg-slate-200" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : venuesError ? (
          <div className="flex h-full items-center justify-center px-4 py-6 text-sm text-red-600">
            {venuesError}
          </div>
        ) : !venuesLoading && !venuesError && visibleVenues.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-4 py-8 text-center">
            <p className="font-heading text-lg text-slate-900">
              No venues within 50 miles of this area.
            </p>
            <p className="text-sm text-slate-600">
              Try widening your search or view all available venues.
            </p>
            <button
              type="button"
              onClick={handleShowAllVenues}
              className="rounded-full bg-[#1396BB] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f7da1]"
            >
              Show all venues
            </button>
          </div>
        ) : (
          visibleVenues.map((venue) => {
            const isActive =
              venue.id === selectedVenueId || venue.id === hoveredVenueId;
            return (
              <article
                key={venue.id}
                onMouseEnter={() => setHoveredVenueId(venue.id)}
                onMouseLeave={() => setHoveredVenueId(null)}
                onClick={() => handleVenueFocus(venue)}
                className={`flex cursor-pointer gap-4 px-4 py-3 transition ${
                  isActive ? "bg-[#D4AC2B]/10" : "hover:bg-slate-50"
                }`}
              >
                <div className="h-24 w-32 overflow-hidden rounded-xl bg-slate-100">
                  <img
                    alt={venue.name}
                    className="h-full w-full object-cover"
                    src={venue.image}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base md:text-lg font-semibold text-slate-900 font-heading">
                      {venue.name}
                    </h3>
                    {/* <span className="text-sm font-semibold text-[#D4AC2B]">
                      {renderDistance(venue)}
                    </span> */}
                  </div>
                 
                  <p className="text-sm text-slate-600">{venue.address}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <a
                      href={venue.link || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className={`rounded-full bg-[#1396BB] px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f7da1] ${
                        venue.link ? "" : "pointer-events-none opacity-60"
                      }`}
                    >
                      View Venue
                    </a>
                    <span className="text-xs md:text-sm text-slate-500">
                      Click to focus on map
                    </span>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  </section>
);

export default VenueList;

