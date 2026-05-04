import { GoogleMap, InfoWindowF, MarkerF } from "@react-google-maps/api";
import { FiX } from "react-icons/fi";

const VenueMapDesktop = ({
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
}) => {
  if (!isLoaded || !apiKey) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-500">
        {!apiKey
          ? "Add VITE_GOOGLE_MAPS_API_KEY in your .env to load the map."
          : "Loading map..."}
      </div>
    );
  }

  return (
    <GoogleMap
      center={mapCenter}
      mapContainerStyle={mapContainerStyle}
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
              <InfoWindowF position={venue.position}>
                <div className="min-w-[220px] max-w-[260px] space-y-3 rounded-xl bg-white text-slate-800 p-3">
                  <div className="flex items-center justify-between ">
                    <p className="font-heading text-base font-semibold text-slate-900">
                      {venue.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedVenueId(null)}
                      className="text-slate-600 relative left-1.5 hover:text-slate-700 transition p-1"
                      aria-label="Close"
                    >
                      <FiX className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="h-24 w-full overflow-hidden rounded-lg bg-slate-100 shadow-sm">
                    <img
                      alt={venue.name}
                      className="h-full w-full object-cover"
                      src={venue.image}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    {venue.type && (
                      <>
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-700">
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
                      className="block w-full rounded-lg bg-[#1396BB] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#0f7da1]"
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
  );
};

export default VenueMapDesktop;

