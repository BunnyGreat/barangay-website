import { textClassNames, DARK_COLORS } from "../../utils/constants";
import useDarkMode from "../../hooks/useDarkMode";
import cashImage from "../../assets/images/developer/display/cash.jpg";
import OfficialCard from "../OfficialsCard/OfficialsCard";
import enocImage from "../../assets/images/developer/display/enoc.jpg";
import johnImage from "../../assets/images/developer/display/john.jpg";
import juliusImage from "../../assets/images/developer/display/juius.jpg";
import "./DevelopmentTeam.css";

const developers = [
  {
    image: juliusImage,
    position: "Developer",
    name: "Julius C. Perante",
  },
  {
    image: johnImage,
    position: "Developer",
    name: "John Lloyd L. Nadura",
  },
  {
    image: cashImage,
    position: "Developer",
    name: "Cash S. Mabuti",
  },
  {
    image: enocImage,
    position: "Developer",
    name: "Enoc P. Bocarile",
  },
];

export default function DevelopmentTeam() {
  const isDark = useDarkMode();
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p
            className={`text-sm font-semibold uppercase tracking-[0.35em] ${textClassNames.primaryBlue}`}
            style={{ color: isDark ? DARK_COLORS.primary : undefined }}
          >
            Project Development Team
          </p>
          <p
            className="mt-3 text-base font-normal"
            style={{ color: isDark ? DARK_COLORS.paragraph : "#414753" }}
          >
            The team involved in developing this Barangay San Isidro website.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {developers.map((developer) => (
            <OfficialCard
              key={developer.name}
              image={developer.image}
              position={developer.position}
              name={developer.name}
              className="development-team-card"
              protectImage
            />
          ))}
        </div>
      </div>
    </section>
  );
}
