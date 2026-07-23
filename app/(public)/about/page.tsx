import AboutSection from "../../../components/about/AboutSection";
import MissionVision from "@/components/about/MissionVision";
import CompanyStats from "@/components/about/CompanyStats";
import TeamSection from "@/components/about/TeamSection";

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <MissionVision />
      <CompanyStats />
      {/* <TeamSection /> */}
    </>
  );
}