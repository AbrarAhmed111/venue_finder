import React, { useMemo, useRef, useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { useJsApiLoader } from "@react-google-maps/api";
import VenueHero from "../components/VenueHero";
import SearchPanel from "../components/SearchPanel";
import VenueList from "../components/VenueList";
import VenueMapDesktop from "../components/VenueMapDesktop";
import VenueMapMobile from "../components/VenueMapMobile";
import SiteFooter from "../components/SiteFooter";

const defaultCenter = { lat: 37.7790262, lng: -122.4199061 }; // fallback center (San Francisco)

const cleanMapStyle = [
  {
    featureType: "poi",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "transit",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road",
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative",
    elementType: "labels.text.fill",
    stylers: [{ color: "#94a3b8" }],
  },
  {
    featureType: "landscape",
    stylers: [{ color: "#f8fafc" }],
  },
  {
    featureType: "water",
    stylers: [{ color: "#dbeafe" }],
  },
];

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

const findTerm = (item, taxonomy) => {
  // Check new taxonomies structure first
  const taxArray = item?.taxonomies?.[taxonomy];
  if (Array.isArray(taxArray) && taxArray.length > 0) {
    return taxArray[0]; // Return first item from array
  }
  
  // Fallback to old _embedded structure
  const embeddedTerms = item?._embedded?.["wp:term"];
  if (Array.isArray(embeddedTerms)) {
    for (const group of embeddedTerms) {
      const term = group?.find?.((t) => t?.taxonomy === taxonomy);
      if (term) return term;
    }
  }
  return null;
};

const extractState = (item) => {
  const term = findTerm(item, "state");
  if (term?.name) return term.name;
  if (term?.slug) return term.slug.replace(/-/g, " ");
  return null;
};

const extractRegion = (item) => {
  const term = findTerm(item, "region");
  if (term?.name) return term.name;
  if (term?.slug) return term.slug.replace(/-/g, " ");
  return null;
};

const extractCapacity = (item) => {
  const metaCap = item?.meta?.capacity;
  if (metaCap) return `Wedding Reception Capacity: Up to ${metaCap}`.replace(/\s+/g, " ").trim();

  const html = item?.content?.rendered;
  if (!html) return null;
  const stripped = html.replace(/<\/?[^>]+(>|$)/g, " ");
  const match = stripped.match(/(Wedding\s+Reception\s+Capacity[^.:\n]*[:\-]?\s*[^.\n]+)/i);
  if (match && match[1]) {
    return match[1].replace(/\s+/g, " ").trim();
  }
  return null;
};

const extractCapacityValue = (capacityText) => {
  if (!capacityText) return null;
  const m = capacityText.match(/(\d[\d,]*)/);
  if (m && m[1]) {
    const num = parseInt(m[1].replace(/,/g, ""), 10);
    return Number.isNaN(num) ? null : num;
  }
  return null;
};

const extractAddress = (item) => {
  if (!item) return "";
  const metaAddress = item?.meta?.address;
  if (metaAddress) return String(metaAddress).trim();

  const html = item?.content?.rendered;
  if (!html) return "";
  if (/<[a-z][\s\S]*>/i.test(html)) {
    const match = html.match(/<p>(.*?)<\/p>/i);
    return match ? match[1].replace(/<[^>]*>/g, "").trim() : "";
  }
  return String(html).trim();
};

const extractImage = (item) =>
  item?.featured_image ||
  item?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80";

const toRad = (value) => (value * Math.PI) / 180;

const slugifyName = (text) =>
  (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getSlugFromLink = (link) => {
  if (!link) return "";
  try {
    const path = new URL(link).pathname;
    const parts = path.split("/").filter(Boolean);
    return parts.pop() || "";
  } catch {
    return "";
  }
};

const normalizeWords = (text) =>
  (text || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .filter(Boolean);

// Improved: match on individual words regardless of order; allows partial word matches.
const matchesSearchWords = (name, term) => {
  const searchWords = normalizeWords(term);
  if (!searchWords.length) return false;
  const nameWords = normalizeWords(name);
  return searchWords.every((w) => nameWords.some((nw) => nw.includes(w)));
};

const distanceInMiles = (from, to) => {
  if (!from || !to) return null;
  const R = 3958.8; // Earth radius in miles
  const dLat = toRad(to.lat - from.lat);
  const dLon = toRad(to.lng - from.lng);
  const lat1 = toRad(from.lat);
  const lat2 = toRad(to.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const markerIcon = (isActive) => ({
  path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z",
  fillColor: isActive ? "#16a34a" : "#2563eb",
  fillOpacity: 1,
  strokeWeight: 1.2,
  strokeColor: "#0f172a",
  scale: isActive ? 1.35 : 1.05,
  anchor: { x: 12, y: 22 },
});

const laptopPath =
  "M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v8a2.5 2.5 0 0 1-2.5 2.5H5.5A2.5 2.5 0 0 1 3 13.5v-8Zm1.5 0v8a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Zm-1 11h18v1a1 1 0 0 1-1 1h-16a1 1 0 0 1-1-1v-1Z";
const phonePath =
  "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm0 2v16h8V4H8Zm3 14h2v1h-2v-1Z";

const makeUserIcon = (isMobile) => {
  const innerPath = isMobile ? phonePath : laptopPath;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="15" fill="#D4AC2B" stroke="#0f172a" stroke-width="2"/>
      <path d="${innerPath}" fill="#0f172a" transform="translate(4 4)" />
    </svg>
  `;
  const url = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  return {
    url,
    scaledSize: new window.google.maps.Size(36, 36),
    anchor: new window.google.maps.Point(18, 18),
  };
};

const VenueFinder = () => {
  const [venues, setVenues] = useState([]);
  const [venuesLoading, setVenuesLoading] = useState(false);
  const [venuesError, setVenuesError] = useState(null);
  const [isFetchingAll, setIsFetchingAll] = useState(false);
  const [selectedVenueId, setSelectedVenueId] = useState(null);
  const [hoveredVenueId, setHoveredVenueId] = useState(null);
  const [center, setCenter] = useState(defaultCenter);
  const [userLocation, setUserLocation] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  const [capacityMin, setCapacityMin] = useState("");
  const [locationMessage, setLocationMessage] = useState("");
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const searchInputRef = useRef(null);
  const mapRef = useRef(null);
  const mobileMapRef = useRef(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";
  const location = useLocation();

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: apiKey,
  });

  const refocusSearchInput = () => {
    // Double RAF to let popups render before restoring focus/selection.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (searchInputRef.current) {
          const el = searchInputRef.current;
          el.focus({ preventScroll: true });
          const len = el.value.length;
          try {
            el.setSelectionRange(len, len);
          } catch {
            // ignore selection errors
          }
        }
      });
    });
  };

  const mapOptions = useMemo(
    () => ({
      styles: cleanMapStyle,
      disableDefaultUI: true,
      zoomControl: true,
      streetViewControl: false,
      mapTypeControl: false,
      fullscreenControl: false,
      gestureHandling: "greedy",
    }),
    []
  );

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const geocodeAddress = useCallback(async (address) => {
    if (!address) return null;

    // Prefer Maps JS Geocoder (avoids CORS issues)
    if (window.google?.maps?.Geocoder) {
      try {
        const geocoder = new window.google.maps.Geocoder();
        const result = await new Promise((resolve) => {
          geocoder.geocode({ address }, (results, status) => {
            if (status === "OK" && results?.[0]?.geometry?.location) {
              const loc = results[0].geometry.location;
              resolve({ lat: loc.lat(), lng: loc.lng() });
            } else {
              resolve(null);
            }
          });
        });
        if (result) return result;
      } catch (err) {
        // ignore geocode errors
      }
    }

    // Fallback to HTTP geocoding if API key exists
    if (!apiKey) return null;
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          address
        )}&key=${apiKey}`
      );
      const json = await res.json();
      const loc = json.results?.[0]?.geometry?.location;
      if (loc?.lat && loc?.lng) return { lat: loc.lat, lng: loc.lng };
    } catch (err) {
      // ignore geocode errors
    }
    return null;
  }, [apiKey]);

  // Deep-link: if path is /:slug, open that venue and popup.
  const handledSlugRef = useRef("");
  const pathSlug = useMemo(
    () => location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase(),
    [location.pathname]
  );

  useEffect(() => {
    if (!pathSlug || venues.length === 0) return;
    if (handledSlugRef.current === pathSlug) return;

    const match = venues.find((v) => {
      const linkSlug = getSlugFromLink(v.link).toLowerCase();
      const nameSlug = slugifyName(v.name);
      return linkSlug === pathSlug || nameSlug === pathSlug;
    });

    if (!match) return;
    handledSlugRef.current = pathSlug;

    const activate = async () => {
      let targetPosition = match.position;
      if (!targetPosition && match.address) {
        const coords = await geocodeAddress(match.address);
        if (coords) {
          targetPosition = coords;
          setVenues((prev) =>
            prev.map((v) => (v.id === match.id ? { ...v, position: coords } : v))
          );
        }
      }

      setSelectedVenueId(match.id);

      if (targetPosition) {
        setCenter(targetPosition);
        if (mapRef.current) {
          mapRef.current.panTo(targetPosition);
          mapRef.current.setZoom(13);
        }
      }
    };

    activate();
  }, [pathSlug, venues, geocodeAddress]);

  useEffect(() => {
    setVenuesLoading(true);
    setVenuesError(null);
    setVenues([]);
    setIsFetchingAll(true);
    (async () => {
      try {
        const perPage = 50; // fetch in smaller chunks to show venues sooner
        const baseUrl = "https://deluxecatering.com/wp-json/wp/v2/venue";

        // Fetch first page to know how many pages exist
        const firstRes = await fetch(`${baseUrl}?per_page=${perPage}&page=1&_embed`);
        if (!firstRes.ok) throw new Error("Failed to load venues");
        const headerPages = parseInt(firstRes.headers.get("X-WP-TotalPages") || "1", 10);
        const totalPages = Number.isNaN(headerPages) || headerPages < 1 ? 1 : headerPages;
        const firstData = await firstRes.json();

        const mapItems = async (items) =>
          Promise.all(
            items.map(async (item) => {
              const address = extractAddress(item);
              const capacity = extractCapacity(item);
              const capacityValue = extractCapacityValue(capacity);
              const state = extractState(item);
              const region = extractRegion(item);
              const position = await geocodeAddress(address);
              const name = item?.title?.rendered || item?.title || "Venue";
              const slug = slugifyName(name);
              const link = item?.link || `https://deluxecatering.com/venue/${slug}/`;
              return {
                id: String(item.id),
                name,
                position,
                address,
                capacity,
                capacityValue,
                state,
                region,
                image: extractImage(item),
                link,
              };
            })
          );

        // Process first page
        const firstMapped = await mapItems(firstData);
        setVenues((prev) => [...prev, ...firstMapped]);
        setVenuesLoading(false); // hide skeleton after first chunk
        const first = firstMapped[0];
        if (first) {
          setSelectedVenueId(first.id);
          if (first.position) {
            setCenter(first.position);
          }
        }

        // Fetch remaining pages in parallel to speed up loading.
        if (totalPages > 1) {
          const pagePromises = [];
          for (let page = 2; page <= totalPages; page += 1) {
            pagePromises.push(
              fetch(`${baseUrl}?per_page=${perPage}&page=${page}&_embed`).then((res) => {
                if (!res.ok) throw new Error("Failed to load venues");
                return res.json();
              })
            );
          }
          const remainingData = await Promise.all(pagePromises);
          for (const chunk of remainingData) {
            if (!Array.isArray(chunk) || chunk.length === 0) continue;
            const mappedChunk = await mapItems(chunk);
            setVenues((prev) => [...prev, ...mappedChunk]);
          }
        }
      } catch (err) {
        setVenuesError(err.message || "Unable to load venues");
        setVenuesLoading(false);
      } finally {
        setIsFetchingAll(false);
      }
    })();
  }, [apiKey, geocodeAddress]);

  const filterCenter = userLocation;
  const origin = filterCenter || center;

  const states = useMemo(
    () =>
      Array.from(new Set(venues.map((v) => (v.state || "").toLowerCase()).filter(Boolean))).sort(),
    [venues]
  );

  const regions = useMemo(
    () =>
      Array.from(new Set(venues.map((v) => (v.region || "").toLowerCase()).filter(Boolean))).sort(),
    [venues]
  );

  const visibleVenues = useMemo(() => {
    const isSearchActive = Boolean(searchTerm.trim());
    let list = venues;

    if (isSearchActive) {
      const term = searchTerm.trim();
      list = list.filter((v) => matchesSearchWords(v.name, term));
    }

    // Apply the 50-mile radius only when not actively searching by name
    if (filterCenter && !isSearchActive) {
      list = list.filter((v) => {
        if (!v.position) return false;
        const dist = distanceInMiles(filterCenter, v.position);
        return dist !== null && dist <= 50;
      });
    }

    if (stateFilter) {
      list = list.filter((v) => v.state && v.state.toLowerCase() === stateFilter.toLowerCase());
    }
    if (regionFilter) {
      list = list.filter(
        (v) => v.region && v.region.toLowerCase() === regionFilter.toLowerCase()
      );
    }
    if (capacityMin) {
      const minVal = parseInt(capacityMin, 10);
      list = list.filter((v) => v.capacityValue && v.capacityValue >= minVal);
    }
    return list;
  }, [filterCenter, venues, stateFilter, regionFilter, capacityMin, searchTerm]);

  const nearestVenueId = useMemo(() => {
    const centerRef = filterCenter || userLocation;
    if (!centerRef || visibleVenues.length === 0) return null;
    return visibleVenues
      .map((v) => ({
        id: v.id,
        dist: v.position ? distanceInMiles(centerRef, v.position) || Infinity : Infinity,
      }))
      .sort((a, b) => a.dist - b.dist)[0].id;
  }, [filterCenter, userLocation, visibleVenues]);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage("Geolocation is not supported in this browser.");
      return;
    }
    setLocationMessage("Detecting your location...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        const inRange = venues.filter((v) => {
          if (!v.position) return false;
          const dist = distanceInMiles(coords, v.position);
          return dist !== null && dist <= 50;
        });
        const closest =
          inRange
            .map((v) => ({
              id: v.id,
              dist: distanceInMiles(coords, v.position) || Infinity,
            }))
            .sort((a, b) => a.dist - b.dist)[0]?.id || null;

        setUserLocation(coords);
        setLocationMessage(
          inRange.length > 0
            ? `Showing venues within 50 miles of your location`
            : `No venues within 50 miles of your location`
        );
        setCenter(coords);
        if (closest) {
          setSelectedVenueId(closest);
        }
        if (mapRef.current) {
          mapRef.current.panTo(coords);
          mapRef.current.setZoom(10);
        }
      },
      () => {
        setLocationMessage("Unable to access your location. Please allow permission.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  };

  const handleVenueFocus = (venue) => {
    setSelectedVenueId(venue.id);
    if (venue.position && mapRef.current) {
      mapRef.current.panTo(venue.position);
      mapRef.current.setZoom(14);
    }
    if (window.innerWidth < 768 && mobileMapRef.current) {
      const top =
        mobileMapRef.current.getBoundingClientRect().top +
        window.pageYOffset -
        80; // offset to avoid overshooting
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleSearch = async () => {
    const term = searchTerm.trim();
    if (!term || venues.length === 0) return;

    // Word-based matching (order-agnostic, partial-friendly)
    const matchedVenues = venues.filter((v) => matchesSearchWords(v.name, term));
    const exactMatch = matchedVenues.find(
      (v) => v.name?.trim().toLowerCase() === term.toLowerCase()
    );
    const primary = exactMatch || matchedVenues[0];

    if (!primary) {
      setLocationMessage("No venues match your search.");
      return;
    }

    refocusSearchInput();

    // Do not open popup on search; just center on the best match.
    let targetPosition = primary.position;
    if (!targetPosition && primary.address) {
      const coords = await geocodeAddress(primary.address);
      if (coords) {
        targetPosition = coords;
        setVenues((prev) =>
          prev.map((v) => (v.id === primary.id ? { ...v, position: coords } : v))
        );
      }
    }

    setSelectedVenueId(null);
    if (targetPosition) {
      setCenter(targetPosition);
      if (mapRef.current) {
        mapRef.current.panTo(targetPosition);
        mapRef.current.setZoom(12);
      }
    }

    refocusSearchInput();
  };

  // Live search: run venue search as the user types (no button needed)
  useEffect(() => {
    const term = searchTerm.trim();
    if (!term) return;
    handleSearch();
  }, [searchTerm]);

  const selectedVenue =
    visibleVenues.find((venue) => venue.id === selectedVenueId) ||
    visibleVenues[0] ||
    venues.find((venue) => venue.id === selectedVenueId) ||
    venues[0];

  // Keep map center stable; don’t re-center to another venue when popup closes.
  // Center is updated explicitly when we focus/search/use location.
  const mapCenter = center;
  const hasRadiusFilter = Boolean(filterCenter);

  const handleShowAllVenues = () => {
    setUserLocation(null);
    setSearchTerm("");
    setStateFilter("");
    setRegionFilter("");
    setCapacityMin("");

    const firstWithPosition = venues.find((v) => v.position);
    const fallbackCenter = firstWithPosition?.position || defaultCenter;

    setCenter(fallbackCenter);
    if (venues[0]) setSelectedVenueId(venues[0].id);

    if (mapRef.current) {
      mapRef.current.panTo(fallbackCenter);
      mapRef.current.setZoom(11);
    }
  };

  const renderDistance = (venue) => {
    const miles = distanceInMiles(origin, venue.position);
    if (!miles) return "—";
    return `${miles.toFixed(1)} mi`;
  };

  // Show all pins on the map so users can pan/zoom without losing markers,
  // even when the list is filtered by location.
  const mapVenues = venues;

  return (
    <div className="bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 font-body text-[16px] md:text-[17px] lg:text-[18px]">
    

      <SearchPanel
        selectedVenue={selectedVenue}
        handleVenueFocus={handleVenueFocus}
        handleUseMyLocation={handleUseMyLocation}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearch={handleSearch}
        searchInputRef={searchInputRef}
        locationMessage={locationMessage}
        states={states}
        regions={regions}
        stateFilter={stateFilter}
        setStateFilter={setStateFilter}
        regionFilter={regionFilter}
        setRegionFilter={setRegionFilter}
        capacityMin={capacityMin}
        setCapacityMin={setCapacityMin}
      />

      <main className="mx-auto max-w-7xl lg:max-w-[1400px] px-4 lg:px-6 pb-10">
        <div className="flex flex-col gap-4 md:h-[calc(100vh-112px)] md:flex-row">
          <VenueList
            visibleVenues={visibleVenues}
            selectedVenueId={selectedVenueId}
            hoveredVenueId={hoveredVenueId}
            setHoveredVenueId={setHoveredVenueId}
            handleVenueFocus={handleVenueFocus}
            renderDistance={renderDistance}
            handleShowAllVenues={handleShowAllVenues}
            userLocation={userLocation}
            hasRadiusFilter={hasRadiusFilter}
            venuesLoading={venuesLoading}
            venuesError={venuesError}
          isFetchingAll={isFetchingAll}
          />

          <section className="hidden min-h-[520px] flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
            <VenueMapDesktop
              isLoaded={isLoaded}
              apiKey={apiKey}
              mapCenter={mapCenter}
              mapContainerStyle={mapContainerStyle}
              onMapLoad={(map) => (mapRef.current = map)}
              mapOptions={mapOptions}
              mapVenues={mapVenues}
              selectedVenueId={selectedVenueId}
              hoveredVenueId={hoveredVenueId}
              setSelectedVenueId={setSelectedVenueId}
              markerIcon={markerIcon}
              renderDistance={renderDistance}
              userLocation={userLocation}
              makeUserIcon={makeUserIcon}
              isMobile={isMobile}
            />
          </section>
        </div>

        {/* Mobile map always visible */}
        <VenueMapMobile
          isLoaded={isLoaded}
          apiKey={apiKey}
          mapCenter={mapCenter}
          mapContainerStyle={mapContainerStyle}
          onMapLoad={(map) => (mapRef.current = map)}
          mapOptions={mapOptions}
          mapVenues={mapVenues}
          selectedVenueId={selectedVenueId}
          hoveredVenueId={hoveredVenueId}
          setSelectedVenueId={setSelectedVenueId}
          markerIcon={markerIcon}
          renderDistance={renderDistance}
          userLocation={userLocation}
          makeUserIcon={makeUserIcon}
          isMobile={isMobile}
          mobileMapRef={mobileMapRef}
        />
      </main>

    
    </div>
  );
};

export default VenueFinder;


