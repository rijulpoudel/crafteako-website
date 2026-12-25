import { pageMetadata } from "@/data/site";
import Link from "next/link";
import PortraitWall from "./PortraitWall";
import { GRADUATION_PACKAGES } from "@/data/packages";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SESSION_STEPS = [
  {
    num: "01",
    title: "Simple direction on location",
    body: "You do not need posing experience. I guide you through how to stand and move so the photographs stay natural.",
  },
  {
    num: "02",
    title: "Your campus spots",
    body: "Tell me which places on campus mean the most to you, or let me map a route around the best afternoon light.",
  },
  {
    num: "03",
    title: "Edited by me, delivered online",
    body: "I grade and edit every image myself and deliver a private high-resolution gallery with a personal print release.",
  },
];

export const metadata = pageMetadata(
  "Graduation photography & packages | Crafteako",
  "Explore graduation portraits at the University of Kansas and Washington University in St. Louis. Compare KU session lengths, rates and delivery times.",
  "/graduations",
  "/albums/bhattu/previews/c9895.jpg",
);

export default function GraduationsPage() {
  return (
    <>
      <Navbar active="Graduation" />
      <main className="bg-white text-[#141413]">
        <PortraitWall />

        <section
          id="packages"
          className="bg-warm-stone py-16 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E5E2DB]"
        >
          <div className="max-w-[1320px] mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#344D66]">
                  University of Kansas
                </p>
                <h2 className="font-serif text-[2.4rem] sm:text-[3.5rem] leading-[1.06] font-normal mt-2 text-[#141413]">
                  Find your session.
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-[1.7] text-[#5B5A55]">
                Every package includes a private online gallery, personal print
                release, and a pre-shoot style consultation. No deposit required
                to hold your date.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {GRADUATION_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className={`border p-8 sm:p-9 flex flex-col justify-between ${
                    pkg.featured
                      ? "bg-white border-[#344D66]/60"
                      : "bg-white border-[#E5E2DB]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#E5E2DB]">
                      <span className="text-[13px] font-medium text-[#141413]">
                        {pkg.number} · {pkg.name}
                      </span>
                      {pkg.featured && (
                        <span className="text-[11px] font-medium text-[#344D66]">
                          Includes a print
                        </span>
                      )}
                    </div>

                    <div className="mt-6">
                      <p
                        className={`font-serif italic text-[3.1rem] leading-none ${
                          pkg.featured ? "text-[#344D66]" : "text-[#141413]"
                        }`}
                      >
                        {pkg.price}
                      </p>
                      {pkg.priceNote && (
                        <p className="text-[12px] text-[#5B5A55] mt-2">
                          {pkg.priceNote}
                        </p>
                      )}
                      <p className="text-[15px] text-[#5B5A55] mt-4 leading-relaxed">
                        {pkg.tagline}
                      </p>
                    </div>

                    <div className="mt-6 py-3 border-t border-b border-[#E5E2DB] text-[13px] font-medium text-[#141413]">
                      {pkg.duration} · {pkg.location}
                    </div>

                    <ul className="mt-6 space-y-3 text-[14px] text-[#141413]">
                      {pkg.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="text-[#5B5A55] select-none">-</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 pt-4">
                    <Link
                      href={`/contact?type=Graduation&package=${pkg.id}`}
                      className={`flex items-center justify-between w-full rounded-full px-6 py-3.5 text-[13px] font-medium transition-colors ${
                        pkg.featured
                          ? "bg-[#1C3048] text-white hover:bg-[#344D66]"
                          : "border border-[#1C3048]/30 text-[#1C3048] hover:bg-[#1C3048] hover:text-white"
                      }`}
                    >
                      <span>Ask about {pkg.name}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How a Session Works */}
        <section className="bg-[#F6F4F0] py-20 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E5E2DB]">
          <div className="max-w-[1320px] mx-auto">
            <h2 className="font-serif text-[2.25rem] sm:text-[3.1rem] leading-[1.08] font-normal text-[#141413]">
              Simple direction,{" "}
              <span className="italic text-[#344D66]">honest portraits.</span>
            </h2>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E5E2DB] pt-10">
              {SESSION_STEPS.map((step) => (
                <div key={step.num}>
                  <span className="text-[12px] font-medium text-[#344D66]">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-[1.5rem] font-normal text-[#141413] mt-2">
                    {step.title}
                  </h3>
                  <p className="text-[15px] text-[#5B5A55] leading-[1.7] mt-2.5">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-white py-20 sm:py-24 px-5 sm:px-8 text-center">
          <div className="max-w-xl mx-auto">
            <h2 className="font-serif text-[2.4rem] sm:text-[3.5rem] leading-[1.06] font-normal text-[#141413]">
              Reserve your{" "}
              <span className="italic text-[#344D66]">graduation date.</span>
            </h2>
            <p className="mt-4 text-[15px] text-[#5B5A55] leading-[1.7]">
              No deposit required to hold a date. I reply within 24 hours.
            </p>
            <div className="mt-8">
              <Link
                href="/contact?type=Graduation"
                className="inline-block rounded-full bg-[#1C3048] text-white hover:bg-[#344D66] transition-colors px-8 py-3.5 text-[13px] font-medium"
              >
                Check availability →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
