import { DARK_COLORS } from "../../utils/constants";
import useDarkMode from "../../hooks/useDarkMode";
import MissionIcon from "../../assets/icons/mission.svg";
import VisionIcon from "../../assets/icons/vision.svg";

export default function VisionMission() {
  const isDark = useDarkMode();
  const cardStyle = {
    backgroundColor: isDark ? DARK_COLORS.card : "#ffffff",
    borderColor: isDark ? DARK_COLORS.cardBorder : "#e2e8f0",
  };
  const headingStyle = {
    color: isDark ? DARK_COLORS.primary : "#004E9F",
  };
  const paragraphStyle = {
    color: isDark ? DARK_COLORS.paragraph : "#4b5563",
  };

  return (
    <section
      className="px-6 py-16 transition-colors duration-200 sm:px-8 lg:px-12"
      style={{
        backgroundColor: isDark ? "#0C1320" : "#f9fafb",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <article
            className="h-full rounded-[28px] border p-6 shadow-sm transition-colors duration-200 sm:p-8"
            style={cardStyle}
          >
            <div className="flex items-center gap-4">
              <span
                className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#FCD400]/20"
                aria-hidden="true"
              >
                <img src={VisionIcon} alt="" className="h-6 w-6" />
              </span>
              <h2 className="text-xl font-semibold sm:text-2xl" style={headingStyle}>
                Our Vision
              </h2>
            </div>
            <p className="mt-6 text-base leading-7" style={paragraphStyle}>
              A progressive, peaceful, and united barangay with responsible
              citizens, a clean environment, sustainable development, and equal
              opportunities that improve the quality of life for all members of
              the community.
            </p>
          </article>

          <article
            className="h-full rounded-[28px] border p-6 shadow-sm transition-colors duration-200 sm:p-8"
            style={cardStyle}
          >
            <div className="flex items-center gap-4">
              <span
                className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#FCD400]/20"
                aria-hidden="true"
              >
                <img src={MissionIcon} alt="" className="h-6 w-6" />
              </span>
              <h2 className="text-xl font-semibold sm:text-2xl" style={headingStyle}>
                Our Mission
              </h2>
            </div>
            <p className="mt-6 text-base leading-7" style={paragraphStyle}>
              To provide efficient and transparent public service, promote
              peace and order, protect the environment, support education and
              livelihood programs, and encourage active community
              participation in achieving a safe, healthy, and prosperous
              barangay for present and future generations.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
