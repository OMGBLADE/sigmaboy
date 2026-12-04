import Hero from "@/components/Hero";
import Bio from "@/components/Bio";
import Gallery from "@/components/Gallery";
import Closing from "@/components/Closing";
import MotionBoot from "@/components/MotionBoot";

export default function Page() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <main id="page">
        <Hero />
        <Bio />
        <Gallery />
        <Closing />
      </main>
      <MotionBoot />
    </>
  );
}
