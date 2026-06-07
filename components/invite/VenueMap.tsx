import { MapPin, Navigation } from "lucide-react";

export default function VenueMap({
  venueName,
  address,
  mapUrl,
}: {
  venueName: string;
  address: string;
  mapUrl: string;
}) {
  const query = encodeURIComponent(address || venueName);
  const gmaps = mapUrl || `https://www.google.com/maps/search/?api=1&query=${query}`;
  const twogis = `https://2gis.kz/search/${query}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--inv-accent)]/25 bg-[var(--inv-surface)]">
      {/* faux-map panel (Google embeds block iframing, so we render a styled map preview) */}
      <div className="relative h-40 overflow-hidden">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(var(--inv-accent) 1px, transparent 1px), linear-gradient(90deg, var(--inv-accent) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            color: "var(--inv-accent)",
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 30% 60%, var(--inv-accent), transparent 60%)",
          }}
        />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--inv-accent)] text-[var(--inv-bg)] shadow-lg">
            <MapPin size={22} />
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 shrink-0 text-[var(--inv-accent)]" size={20} />
          <div>
            <p className="font-display text-lg text-[var(--inv-text)]">{venueName}</p>
            {address && (
              <p className="mt-0.5 text-sm text-[var(--inv-muted)]">{address}</p>
            )}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <a
            href={gmaps}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[var(--inv-accent)] py-2.5 text-sm font-semibold text-[var(--inv-bg)]"
          >
            <Navigation size={15} /> Google Maps
          </a>
          <a
            href={twogis}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-[var(--inv-accent)]/40 py-2.5 text-sm font-semibold text-[var(--inv-text)]"
          >
            2GIS-те ашу
          </a>
        </div>
      </div>
    </div>
  );
}
