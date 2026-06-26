import { SiteNav } from "@/components/customer/site-nav";
import { Hero } from "@/components/customer/hero";
import { ProofBar } from "@/components/customer/proof-bar";
import { QueueSection } from "@/components/customer/queue-section";
import { CourtsSection } from "@/components/customer/courts-section";
import { BookingSection } from "@/components/customer/booking-section";
import { Features } from "@/components/customer/features";
import { Testimonials } from "@/components/customer/testimonials";
import { CtaBanner } from "@/components/customer/cta-banner";
import { SiteFooter } from "@/components/customer/site-footer";
import { AnnouncementOpener } from "@/components/modals/announcement-opener";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <Hero />
      <ProofBar />
      <QueueSection />
      <CourtsSection />
      <BookingSection />
      <Features />
      <Testimonials />
      <CtaBanner />
      <SiteFooter />
      <AnnouncementOpener />
    </>
  );
}
