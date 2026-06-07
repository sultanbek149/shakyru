import type { Invitation } from "@/lib/types";
import { themeVars } from "@/lib/themes";
import { categoryTitle } from "@/lib/categories";
import { songById } from "@/lib/songs";
import { formatDateKz, weekdayKz } from "@/lib/format";
import OrnamentDivider from "@/components/OrnamentDivider";
import CountdownTimer from "./CountdownTimer";
import VenueMap from "./VenueMap";
import PhotoGallery from "./PhotoGallery";
import RsvpForm from "./RsvpForm";
import WishesWall from "./WishesWall";
import MusicToggle from "./MusicToggle";
import { Calendar, Clock } from "lucide-react";

export default function InvitationView({
  invitation: inv,
  preview = false,
}: {
  invitation: Invitation;
  preview?: boolean;
}) {
  const song = songById(inv.songId);

  return (
    <div
      style={themeVars(inv.theme)}
      className="min-h-screen bg-[var(--inv-bg)] py-8"
    >
      <div className="mx-auto max-w-md px-4">
        <div className="overflow-hidden rounded-[2rem] border border-[var(--inv-accent)]/20 bg-[var(--inv-surface)] shadow-2xl">
          {/* Hero */}
          <div className="relative px-6 pb-8 pt-10 text-center">
            <div className="pointer-events-none absolute inset-0 bg-ornament opacity-30" />
            <div className="relative">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--inv-accent)]">
                {categoryTitle(inv.category)}
              </span>
              <p className="mt-4 text-sm text-[var(--inv-muted)]">
                Құрметті қонақ, сізді тойымызға шақырамыз
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-[var(--inv-text)]">
                {inv.honoreeNames}
              </h1>
              {inv.eventTitle && (
                <p className="mt-2 text-base text-[var(--inv-accent-soft)]">
                  {inv.eventTitle}
                </p>
              )}
              <span className="text-[var(--inv-accent)]">
                <OrnamentDivider className="mt-6" tone="light" />
              </span>
            </div>
          </div>

          {/* Greeting */}
          {inv.greeting && (
            <p className="px-8 pb-6 text-center font-display text-lg italic leading-relaxed text-[var(--inv-text)]/90">
              “{inv.greeting}”
            </p>
          )}

          {/* Countdown */}
          <div className="px-6 pb-8">
            <p className="mb-4 text-center text-sm text-[var(--inv-muted)]">
              Тойға дейін қалды
            </p>
            <CountdownTimer date={inv.date} time={inv.time} />
          </div>

          {/* Date & time */}
          <div className="mx-6 mb-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[var(--inv-accent)]/20 bg-[var(--inv-bg)] p-4 text-center">
              <Calendar className="mx-auto text-[var(--inv-accent)]" size={20} />
              <p className="mt-2 font-display text-base text-[var(--inv-text)]">
                {formatDateKz(inv.date)}
              </p>
              <p className="text-xs capitalize text-[var(--inv-muted)]">
                {weekdayKz(inv.date)}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--inv-accent)]/20 bg-[var(--inv-bg)] p-4 text-center">
              <Clock className="mx-auto text-[var(--inv-accent)]" size={20} />
              <p className="mt-2 font-display text-base text-[var(--inv-text)]">
                {inv.time}
              </p>
              <p className="text-xs text-[var(--inv-muted)]">басталуы</p>
            </div>
          </div>

          {/* Gallery */}
          {inv.photos.length > 0 && (
            <div className="px-6 pb-6">
              <PhotoGallery photos={inv.photos} />
            </div>
          )}

          {/* Venue + map */}
          <div className="px-6 pb-6">
            <VenueMap
              venueName={inv.venueName}
              address={inv.address}
              mapUrl={inv.mapUrl}
            />
          </div>

          {/* RSVP */}
          <div className="px-6 pb-6">
            <RsvpForm slug={inv.slug} preview={preview} />
          </div>

          {/* Wishes */}
          <div className="px-6 pb-8">
            <WishesWall slug={inv.slug} preview={preview} />
          </div>

          {/* Hosts + footer */}
          <div className="border-t border-[var(--inv-accent)]/15 px-6 py-6 text-center">
            {inv.hostNames && (
              <>
                <p className="text-xs uppercase tracking-wider text-[var(--inv-muted)]">
                  Ізетпен
                </p>
                <p className="mt-1 font-display text-lg text-[var(--inv-text)]">
                  {inv.hostNames}
                </p>
              </>
            )}
            {inv.phones.length > 0 && (
              <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-[var(--inv-accent-soft)]">
                {inv.phones.map((p) => (
                  <a key={p} href={`tel:${p}`} className="hover:underline">
                    {p}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-[var(--inv-muted)]">
          Бұл шақыру{" "}
          <a href="/" className="font-semibold text-[var(--inv-accent)]">
            Shaqyru.kz
          </a>{" "}
          арқылы жасалды
        </p>
      </div>

      {song && <MusicToggle title={song.title} />}
    </div>
  );
}
