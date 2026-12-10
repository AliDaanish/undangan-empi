import InvitationShell from "@/components/InvitationShell";
import Hero from "@/components/Hero";
import Couple from "@/components/Couple";
import LoveStory from "@/components/LoveStory";
import Countdown from "@/components/Countdown";
import Rundown from "@/components/Rundown";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import Rsvp from "@/components/Rsvp";
import Wishes from "@/components/Wishes";
import Footer from "@/components/Footer";
import GiftSection from "@/components/GiftSection";

// "Budi-Santoso" -> "Budi Santoso"
function prettifyGuest(raw?: string) {
  if (!raw) return "Tamu Undangan";
  try {
    return decodeURIComponent(raw).replace(/[-_+]+/g, " ").trim().slice(0, 60) || "Tamu Undangan";
  } catch {
    return "Tamu Undangan";
  }
}

export default async function Page({ searchParams }: { searchParams: Promise<{ to?: string }> }) {
  const { to } = await searchParams;

  return (
    <InvitationShell guestName={prettifyGuest(to)}>
      <Hero />
      <LoveStory />
      <Couple />
      <Countdown />
      <Rundown />
      <Gallery />
      <Location />
      <GiftSection />
      <Rsvp guestName={prettifyGuest(to)} />
      <Wishes guestName={prettifyGuest(to)} />
      <Footer />
    </InvitationShell>
  );
}
