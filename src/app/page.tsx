import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { ProductsSection } from "@/components/products-section";
import { TechnologySection } from "@/components/technology-section";
import { BenefitsSection } from "@/components/benefits-section";
import { ProcessSection } from "@/components/process-section";
import { FaqSection } from "@/components/faq-section";
import { CtaBand } from "@/components/cta-band";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { faqs, products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      name: siteConfig.legalName,
      description: siteConfig.description,
      url: siteConfig.url,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      address: { "@type": "PostalAddress", streetAddress: siteConfig.address },
      openingHours: "Mo-Sa 08:00-18:00",
    },
    ...products.map((product) => ({
      "@type": "Product",
      name: product.name,
      description: product.description,
      image: `${siteConfig.url}${product.image}`,
      category: product.category,
      additionalProperty: product.specs.map((spec) => ({
        "@type": "PropertyValue",
        name: spec.label,
        value: spec.value,
      })),
    })),
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ProductsSection />
        <TechnologySection />
        <BenefitsSection />
        <ProcessSection />
        <FaqSection />
        <CtaBand />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
