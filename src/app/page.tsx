import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Hero } from "@/components/sections/Hero";
import { Freedom } from "@/components/sections/Freedom";
import { Services } from "@/components/sections/Services";
import { PlanToSpace } from "@/components/sections/PlanToSpace";
import { Work } from "@/components/sections/Work";
import { Process } from "@/components/sections/Process";
import { Why } from "@/components/sections/Why";
import { Offer } from "@/components/sections/Offer";
import { Faq } from "@/components/sections/Faq";
import { Final } from "@/components/sections/Final";
import { faq } from "@/config/faq";
import { UPLOAD } from "@/config/lead";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  const uploadsEnabled = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Freedom />
        <Services />
        <PlanToSpace />
        <Work />
        <Process />
        <Why />
        <Offer uploadsEnabled={uploadsEnabled} maxMb={UPLOAD.maxTotalMb} />
        <Faq />
        <Final />
      </main>
      <Footer />
      <FloatingActions />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
