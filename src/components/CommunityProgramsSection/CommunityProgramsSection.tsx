import useDarkMode from "../../hooks/useDarkMode";
import { DARK_COLORS } from "../../utils/constants";
import documentsIcon from "../../assets/icons/documents.svg";
import facebookIcon from "../../assets/icons/facebook.svg";
import megaphoneIcon from "../../assets/icons/megaphone.svg";
import shieldHeartIcon from "../../assets/icons/shieldheart.svg";

const facebookUrl =
  "https://www.facebook.com/BarangaySanIsidroMontalbanRizal";

const activities = [
  {
    title: "Children's Oral Health Activity",
    category: "Health & Wellness",
    date: "November 9, 2026",
    description:
      "The archive records fluoride application and distribution of toothbrushes and toothpaste at Sitio Tanag Covered Court.",
    icon: shieldHeartIcon,
  },
  {
    title: "Birth Registration Assistance Project",
    category: "Civil Registration",
    date: "November 10, 2026",
    description:
      "The archive reports free assistance for selected beneficiaries in obtaining Local and PSA copies of their Certificate of Live Birth, in partnership with PSA and the Local Civil Registry Office.",
    icon: documentsIcon,
  },
  {
    title: "Drug Abuse Prevention and Control Week 2026",
    category: "Community Safety",
    date: "November 12, 2026",
    description:
      "The archive records barangay participation in the campaign promoting a safe and healthy community.",
    icon: megaphoneIcon,
  },
];

export default function CommunityProgramsSection() {
  const isDark = useDarkMode();
  const headingColor = isDark ? DARK_COLORS.heading : "#1f2937";
  const paragraphColor = isDark ? DARK_COLORS.paragraph : "#4b5563";

  return (
    <section
      aria-labelledby="community-programs-title"
      className="px-6 py-16 transition-colors duration-200 sm:px-8 lg:px-12"
      style={{
        backgroundColor: isDark ? DARK_COLORS.ctaBackground : "#ffffff",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.24em]"
            style={{ color: isDark ? DARK_COLORS.primary : "#004E9F" }}
          >
            Community in Action
          </p>
          <h2
            id="community-programs-title"
            className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: headingColor }}
          >
            Community Programs &amp; Initiatives
          </h2>
          <p
            className="mt-4 text-base leading-7"
            style={{ color: paragraphColor }}
          >
            These past activities are summarized from an archive of posts from
            the Barangay San Isidro Montalban Facebook page. The archive is not
            a direct post permalink, so please confirm details with the
            barangay.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity) => (
            <article
              key={activity.title}
              className="h-full rounded-2xl border p-6 shadow-sm transition duration-200 hover:shadow-md sm:p-7"
              style={{
                backgroundColor: isDark ? DARK_COLORS.card : "#ffffff",
                borderColor: isDark ? DARK_COLORS.cardBorder : "#e2e8f0",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: isDark ? DARK_COLORS.surface : "#eff6ff",
                  }}
                >
                  <img
                    src={activity.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: isDark
                      ? "rgba(170, 199, 255, 0.12)"
                      : "#eff6ff",
                    color: isDark ? DARK_COLORS.primary : "#004E9F",
                  }}
                >
                  {activity.category}
                </span>
              </div>

              <p
                className="mt-5 text-sm font-medium"
                style={{ color: paragraphColor }}
              >
                {activity.date}
              </p>
              <h3
                className="mt-2 text-xl font-semibold leading-7"
                style={{ color: headingColor }}
              >
                {activity.title}
              </h3>
              <p
                className="mt-3 text-sm leading-7"
                style={{ color: paragraphColor }}
              >
                {activity.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 max-w-full flex-wrap items-center justify-center gap-2 rounded-lg bg-[#004E9F] px-4 py-3 text-center font-semibold text-white transition-colors hover:bg-[#003d7c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004E9F] sm:px-6"
          >
            <img
              src={facebookIcon}
              alt=""
              aria-hidden="true"
              className="h-5 w-5 shrink-0"
            />
            <span>Follow Barangay San Isidro on Facebook</span>
          </a>
        </div>
      </div>
    </section>
  );
}
