import { Link } from "react-router-dom";
import megaphoneIcon from "../../assets/icons/megaphone.svg";
import phoneIcon from "../../assets/icons/phone.svg";
import documentsIcon from "../../assets/icons/documents.svg";
import useDarkMode from "../../hooks/useDarkMode";
import { DARK_COLORS } from "../../utils/constants";

type Service = {
  title: string;
  description: string;
  icon: string;
  action: string;
  to?: string;
  href?: string;
  download?: boolean;
};

const services: Service[] = [
  {
    title: "Barangay Information",
    description:
      "Read the barangay's Vision and Mission, and view its officials and their listed committee assignments.",
    icon: documentsIcon,
    action: "About the Barangay",
    to: "/about",
  },
  {
    title: "Contact and Emergency Hotlines",
    description:
      "View the barangay's published contact options, inquiry form, and emergency hotline numbers.",
    icon: megaphoneIcon,
    action: "View Contact Information",
    to: "/contact",
  },
  {
    title: "Android Application",
    description:
      "Download the Android application package. A compatible Android device is required to install APK files.",
    icon: phoneIcon,
    action: "Download APK",
    href: "https://github.com/BunnyGreat/barangay-website/releases/download/v1.0.0/san-isidro-ebarangay.apk",
    download: true,
  },
];

export default function ServiceGridSection() {
  const isDark = useDarkMode();

  return (
    <section className="px-6 pb-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <h2
          className="mb-6 text-2xl font-semibold tracking-tight"
          style={{ color: isDark ? DARK_COLORS.heading : "#1f2937" }}
        >
          Explore the available information
        </h2>
        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const isDownload = service.download === true;
            const card = (
              <article
                className="flex h-full flex-col justify-between rounded-3xl border p-6 shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:shadow-md"
                style={{
                  backgroundColor: isDownload
                    ? isDark
                      ? "#00458E"
                      : "#004E9F"
                    : isDark
                      ? DARK_COLORS.card
                      : "#ffffff",
                  borderColor: isDownload
                    ? "transparent"
                    : isDark
                      ? DARK_COLORS.cardBorder
                      : "#e2e8f0",
                  color: isDownload
                    ? "#ffffff"
                    : isDark
                      ? DARK_COLORS.heading
                      : "#0f172a",
                }}
              >
                <div>
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: isDownload
                        ? "rgba(255,255,255,0.12)"
                        : isDark
                          ? DARK_COLORS.surface
                          : "#f1f5f9",
                    }}
                  >
                    <img
                      src={service.icon}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5"
                    />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">
                    {service.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-7"
                    style={{
                      color: isDownload
                        ? "rgba(255,255,255,0.82)"
                        : isDark
                          ? DARK_COLORS.paragraph
                          : "#4b5563",
                    }}
                  >
                    {service.description}
                  </p>
                </div>
                <span
                  className="mt-6 inline-flex self-start rounded-lg px-4 py-2 text-sm font-semibold"
                  style={{
                    backgroundColor: isDownload
                      ? "#ffffff"
                      : isDark
                        ? `${DARK_COLORS.primary}18`
                        : "#eaf3ff",
                    color: isDownload
                      ? "#004E9F"
                      : isDark
                        ? DARK_COLORS.primary
                        : "#004E9F",
                  }}
                >
                  {service.action}
                </span>
              </article>
            );
            const linkClassName =
              "group block rounded-3xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#004E9F]";

            return service.to ? (
              <Link
                key={service.title}
                to={service.to}
                className={linkClassName}
              >
                {card}
              </Link>
            ) : (
              <a
                key={service.title}
                href={service.href}
                download={
                  service.download ? "san-isidro-ebarangay.apk" : undefined
                }
                className={linkClassName}
                aria-label="Download the Barangay San Isidro Android application"
              >
                {card}
              </a>
            );
          })}
        </div>
      </div>
      <div
        className={`mx-auto mt-6 flex max-w-7xl flex-col items-start gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
          isDark
            ? "border-slate-700 bg-[#070E1B]"
            : "border-slate-200 bg-white"
        }`}
      >
        <div>
          <h2
            className={`font-semibold ${isDark ? "text-slate-100" : "text-slate-900"}`}
          >
            Need help installing or registering?
          </h2>
          <p
            className={`mt-1 text-sm leading-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}
          >
            Read the step-by-step guide before installing the APK or creating
            your account.
          </p>
        </div>
        <Link
          to="/app-guide"
          className={`inline-flex min-h-11 flex-none items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004E9F] ${
            isDark
              ? "bg-blue-300 text-slate-950 hover:bg-blue-200"
              : "bg-[#004E9F] text-white hover:bg-[#003d7c]"
          }`}
        >
          View App Guide
        </Link>
      </div>
    </section>
  );
}
