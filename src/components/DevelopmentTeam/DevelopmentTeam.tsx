import { DARK_COLORS } from "../../utils/constants";
import useDarkMode from "../../hooks/useDarkMode";
import cashImage from "../../assets/images/developer/display/cash.jpg";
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
  const cardStyle = {
    backgroundColor: isDark ? DARK_COLORS.card : "#ffffff",
    borderColor: isDark ? DARK_COLORS.cardBorder : "#e2e8f0",
  };

  return (
    <section className="px-6 py-10 sm:px-8 lg:px-12">
      <div
        className="mx-auto max-w-7xl border-t pt-10"
        style={{ borderColor: isDark ? DARK_COLORS.cardBorder : "#e2e8f0" }}
      >
        <div className="mb-6">
          <h2
            className="text-xl font-semibold"
            style={{ color: isDark ? DARK_COLORS.heading : "#1f2937" }}
          >
            Website Development Credits
          </h2>
          <p
            className="mt-2 text-sm leading-6"
            style={{ color: isDark ? DARK_COLORS.paragraph : "#4b5563" }}
          >
            The team involved in developing this Barangay San Isidro website.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {developers.map((developer) => (
            <li
              key={developer.name}
              className="development-team-card flex items-center gap-4 rounded-2xl border p-4"
              style={cardStyle}
            >
              <img
                src={developer.image}
                alt={`${developer.name}, ${developer.position}`}
                loading="lazy"
                decoding="async"
                draggable={false}
                onContextMenu={(event) => event.preventDefault()}
                onDragStart={(event) => event.preventDefault()}
                className="h-14 w-14 flex-shrink-0 rounded-full object-cover select-none"
                style={{
                  objectPosition: "center",
                  backgroundColor: isDark ? DARK_COLORS.surface : "#f3f4f6",
                }}
              />
              <div className="min-w-0">
                <p
                  className="text-xs font-semibold uppercase tracking-wide"
                  style={{ color: isDark ? DARK_COLORS.primary : "#004E9F" }}
                >
                  {developer.position}
                </p>
                <p
                  className="mt-1 text-sm font-semibold leading-5"
                  style={{ color: isDark ? DARK_COLORS.heading : "#1f2937" }}
                >
                  {developer.name}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
