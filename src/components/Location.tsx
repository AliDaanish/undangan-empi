"use client";

import { CalendarPlus, MapPin } from "lucide-react";
import { wedding } from "@/config/wedding";
import { downloadIcs, googleCalendarUrl } from "@/lib/ics";
import { Reveal, SectionTitle } from "./Reveal";

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition";

export default function Location() {
  const { venue } = wedding;
  return (
    <section className="bg-maroon-soft px-6 py-20">
      <div className="mx-auto max-w-xl text-center">
        <SectionTitle eyebrow="Lokasi" title="Tempat Acara" />
        <Reveal>
          <h3 className="font-serif text-2xl font-semibold text-maroon">{venue.name}</h3>
          <p className="mt-1 text-sm text-maroon-dark/80">{venue.address}</p>
          <iframe
            title="Peta lokasi acara" loading="lazy"
            src={`https://maps.google.com/maps?q=${venue.lat},${venue.lng}&z=16&output=embed`}
            className="mt-6 h-64 w-full rounded-xl border-0 shadow-md"
          />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href={venue.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${btn} bg-maroon text-cream hover:bg-maroon-dark`}>
              <MapPin size={16} /> Buka di Google Maps
            </a>
            <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer" className={`${btn} border border-maroon text-maroon hover:bg-maroon hover:text-cream`}>
              <CalendarPlus size={16} /> Google Calendar
            </a>
            <button onClick={downloadIcs} className={`${btn} border border-maroon text-maroon hover:bg-maroon hover:text-cream`}>
              <CalendarPlus size={16} /> File .ics
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
