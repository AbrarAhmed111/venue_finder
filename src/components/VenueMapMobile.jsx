import { GoogleMap, InfoWindowF, MarkerF } from "@react-google-maps/api";
import { FiX } from "react-icons/fi";

const VenueMapMobile = ({
  isLoaded,
  apiKey,
  mapCenter,
  mapContainerStyle,
  onMapLoad,
  mapOptions,
  mapVenues,
  selectedVenueId,
  hoveredVenueId,
  setSelectedVenueId,
  markerIcon,
  renderDistance,
  userLocation,
  makeUserIcon,
  isMobile,
  mobileMapRef,
}) => {
  if (!isLoaded || !apiKey) {
    return (
      <div className="flex h-80 items-center justify-center text-sm text-slate-500">
        {!apiKey
          ? "Add VITE_GOOGLE_MAPS_API_KEY in your .env to load the map."
          : "Loading map..."}
      </div>
    );
  }

  return (
    <section
      ref={mobileMapRef}
      className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:hidden"
    >
      <GoogleMap
        center={mapCenter}
        mapContainerStyle={{ ...mapContainerStyle, height: "480px" }}
        onLoad={onMapLoad}
        options={mapOptions}
        zoom={13}
      >
        {userLocation && (
          <MarkerF position={userLocation} icon={makeUserIcon(isMobile)} zIndex={999} />
        )}
        {mapVenues.map((venue) => {
          if (!venue.position) return null;
          const isActive =
            venue.id === selectedVenueId || venue.id === hoveredVenueId;
          return (
            <MarkerF
              key={venue.id}
              position={venue.position}
              onClick={() => setSelectedVenueId(venue.id)}
              icon={markerIcon(isActive)}
            >
            {selectedVenueId === venue.id && (
              <InfoWindowF
                position={venue.position}
                options={{
                  maxWidth: 230,
                  pixelOffset: new window.google.maps.Size(0, -22),
                }}
              >
                <div className="min-w-[200px] max-w-[230px] max-h-[220px] space-y-2 rounded-xl bg-white text-slate-800 p-2.5 overflow-auto">
                  <div className="flex items-center justify-between ">
                    <p className="font-heading text-sm font-semibold text-slate-900 md:text-base leading-snug">
                      {venue.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedVenueId(null)}
                      className="text-slate-500 relative left-1.5 hover:text-slate-700 transition text-sm p-1"
                      aria-label="Close"
                    >
                      <FiX className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="h-18 md:h-22 w-full overflow-hidden rounded-lg bg-slate-100 shadow-sm">
                    <img
                      alt={venue.name}
                      className="h-full w-full object-cover"
                      src={venue.image}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[10px] md:text-xs text-slate-600">
                    {venue.type && (
                      <>
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-700">
                          {venue.type}
                        </span>
                        <span className="text-slate-500">•</span>
                      </>
                    )}
                    <span>{venue.address}</span>
                  </div>
                  {venue.link && (
                    <a
                      href={venue.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full rounded-lg bg-[#1396BB] px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-[#0f7da1]"
                    >
                      View Venue
                    </a>
                  )}
                </div>
              </InfoWindowF>
            )}
            </MarkerF>
          );
        })}
      </GoogleMap>
    </section>
  );
};

export default VenueMapMobile;

