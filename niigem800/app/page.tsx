import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Stats } from "@/components/landing/stats";
import { Features } from "@/components/landing/features";
import { CourseOverview } from "@/components/landing/course-overview";
import { Roles } from "@/components/landing/roles";
import { Pricing } from "@/components/landing/pricing";
import { CTA } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <CourseOverview />
      <Roles />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
