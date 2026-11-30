import type { Metadata } from "next";

import { Container } from "@/client/components/Container";
import { JsonLd } from "@/client/components/JsonLd";
import { PageTransition } from "@/client/components/PageTransition";
import { Footer } from "@/client/layout/Footer";
import { delay } from "@/client/lib/motion";
import { ContactFaq } from "@/client/sections/contact/ContactFaq";
import { ContactIntro } from "@/client/sections/contact/ContactIntro";
import { DemoRequestForm } from "@/client/sections/contact/DemoRequestForm";
import { contactContent } from "@/content/contact";
import { requestDemo } from "@/server/actions/request-demo";

const { meta, faq } = contactContent;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/contact" },
  openGraph: { title: meta.title, description: meta.description, url: "/contact" },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function ContactPage() {
  return (
    <PageTransition>
      <main id="main" className="flex-1">
        <section aria-labelledby="contact-title">
          <Container className="grid gap-12 pt-14 pb-20 sm:pt-20 md:pt-24 md:pb-28 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1fr)] lg:gap-14">
            <ContactIntro />
            {/* The form card slides in from slightly to the right on load. */}
            <div
              className="anim-from-right h-fit rounded-[24px] border border-line bg-surface p-6 sm:p-8"
              style={delay(200)}
            >
              {/* The Server Action is handed to the form from here (src/app), never imported by client code. */}
              <DemoRequestForm action={requestDemo} />
            </div>
          </Container>
        </section>
        <ContactFaq />
      </main>
      <Footer variant="compact" />
      <JsonLd data={faqStructuredData} />
    </PageTransition>
  );
}
