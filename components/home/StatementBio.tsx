import Link from "next/link";
import StudioImage from "@/components/StudioImage";

export default function StatementBio() {
  return (
    <section id="about" className="studio-wrap grid md:grid-cols-2 gap-9 lg:gap-24 items-center py-20 lg:py-32">
      <div className="relative aspect-[3/2]">
        <StudioImage src="/about-me.jpg" alt="Rijul mid-jump on the coast with his camera" fill
          sizes="(max-width: 767px) 92vw, 44vw" className="object-cover" />
      </div>
      <div>
        <p className="eyebrow">Behind the camera</p>
        <h2 className="display-title">I’m <em>Rijul.</em></h2>
        <p className="mt-5 max-w-lg font-serif text-[clamp(1.35rem,2vw,1.8rem)] leading-snug">
          I love the seconds before someone realizes they’re being photographed. The nervous laugh before a proposal.
          The glance across a crowded room. One last walk across campus.
        </p>
        <p className="mt-5 max-w-lg text-graphite">
          Those are the photographs I keep coming back to. I run Crafteako on my own,
          so you’ll work directly with me from the first email to the final edit.
        </p>
        <Link href="/contact" className="story-link mt-5">Tell me your plans ↗</Link>
      </div>
    </section>
  );
}
