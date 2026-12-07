import { DARK_COLORS } from "../../utils/constants";
import useDarkMode from "../../hooks/useDarkMode";

export default function ServicesHero() {
  const isDark = useDarkMode();
  return (
    <section
      className="px-6 py-16 sm:px-8 lg:px-12"
      style={{ backgroundColor: isDark ? "transparent" : "#ffffff" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h1
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            style={{ color: isDark ? DARK_COLORS.heading : "#1f2937" }}
          >
            Services and information
          </h1>

          <p
            className="mt-5 text-base leading-7"
            style={{ color: isDark ? DARK_COLORS.paragraph : "#4b5563" }}
          >
            Find the barangay information and contact options published on this
            website, including document request information from the supplied
            Citizen&apos;s Charter. The barangay office can confirm current
            requirements and procedures.
          </p>
        </div>
      </div>
    </section>
  );
}
