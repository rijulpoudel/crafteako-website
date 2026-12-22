import { pageMetadata } from "@/data/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { asSession } from "@/data/sessions";
import { GRADUATION_PACKAGES } from "@/data/packages";
import Inquiry from "./Inquiry";

export const metadata = pageMetadata(
  "Inquire | Crafteako",
  "Talk to Rijul about photography or a music video in Lawrence, Kansas City or further afield.",
  "/contact",
  "/about-me.jpg",
);

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ type?: string; package?: string }>;
}) {
  const params = await searchParams;
  const session = asSession(params.type);
  const selection = session === "Graduation"
    ? GRADUATION_PACKAGES.find(pkg => pkg.id === params.package)
    : undefined;

  return (
    <>
      <Navbar contact active={session} />
      <main className="studio-wrap contact-page">
        <p className="eyebrow">Inquiries · Rijul Poudel</p>
        <h1 className="display-title">What are you <em>planning?</em></h1>
        <p className="mt-2 text-graphite">I’ll reply within 24 hours. A rough idea is enough to start.</p>
        <Inquiry key={session + ":" + selection?.id} initialType={session} initialPackage={selection?.id} />
      </main>
      <Footer />
    </>
  );
}
