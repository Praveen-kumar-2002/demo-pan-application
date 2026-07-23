import Container from "@/components/layout/Container";

import Hero from "@/components/track-status/Hero";
import SearchCard from "@/components/track-status/SearchCard";
import StatusCard from "@/components/track-status/StatusCard";
import Timeline from "@/components/track-status/Timeline";
import DownloadCard from "@/components/track-status/DownloadCard";
import HelpCard from "@/components/track-status/HelpCard";

export default function TrackStatusPage() {
  return (
    <>
      <Hero />

      <section className="bg-slate-50 py-16">
        <Container>

          <SearchCard />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <StatusCard />
            <Timeline />
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <DownloadCard />
            <HelpCard />
          </div>

        </Container>
      </section>
    </>
  );
}