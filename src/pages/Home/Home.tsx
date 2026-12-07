import Hero from "../../components/Hero/Hero";
import ServicesSection from "../../components/ServicesSection/ServicesSection";
import CommunityProgramsSection from "../../components/CommunityProgramsSection/CommunityProgramsSection";
import CTA from "../../components/CTA/CTA";
import Footer from "../../components/Footer/Footer";
import useDarkMode from "../../hooks/useDarkMode";
import { DARK_COLORS } from "../../utils/constants";

export default function Home() {
  const isDark = useDarkMode();
  return (
    <>
      <Hero />
      <ServicesSection />
      <CommunityProgramsSection />

      <section
        className="px-6 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
        style={{
          backgroundColor: isDark ? DARK_COLORS.ctaBackground : undefined,
        }}
      >
        <div className="mx-auto max-w-7xl">
          <CTA
            title="Get Started with San Isidro eBarangay"
            description="Download the official Android application and follow our step-by-step guide to install the app, register your account, and access barangay services."
            actions={[
              {
                label: "Download Android App",
                href: "https://github.com/BunnyGreat/barangay-website/releases/download/v1.0.0/san-isidro-ebarangay.apk",
                download: "san-isidro-ebarangay.apk",
              },
              {
                label: "View Installation & Registration Guide",
                to: "/app-guide",
                variant: "secondary",
              },
            ]}
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
