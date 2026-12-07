import useDarkMode from "../../hooks/useDarkMode";
import { DARK_COLORS } from "../../utils/constants";
import chevronDownIcon from "../../assets/icons/chevron-down.svg";

type DocumentRequest = {
  name: string;
  purpose: string;
  requirements: string[];
  note?: string;
};

const documentRequests: DocumentRequest[] = [
  {
    name: "Barangay Clearance",
    purpose:
      "The Charter lists uses including residency, employment, school or OJT requirements, NBI and police-clearance applications, travel, utility applications, loans, and other listed purposes.",
    requirements: [
      "COMELEC registration or an HOA certificate if not yet registered",
      "Personal appearance",
    ],
  },
  {
    name: "Certificate of Indigency",
    purpose:
      "Listed for billing, educational, financial, legal, or medical assistance; late registration; scholarships; school requirements; and sponsorship programs.",
    requirements: [
      "COMELEC registration or an HOA certificate if not yet registered",
      "Personal appearance",
    ],
  },
  {
    name: "Certificate for Late Registration of Live Birth",
    purpose: "For late registration of a live birth.",
    requirements: [
      "COMELEC registration",
      "HOA certificate if not yet registered",
      "Certificate of No Record from PSA",
      "Personal appearance",
    ],
  },
  {
    name: "Certificate of Cohabitation",
    purpose: "The Charter lists this certificate as a frontline service.",
    requirements: [
      "COMELEC registration",
      "HOA certificate",
      "Certificate of No Marriage (CENOMAR)",
      "Personal appearance",
    ],
  },
  {
    name: "Barangay Certification",
    purpose:
      "Listed purposes include 4Ps, business status, good moral, residency or non-residency, and self-employment requirements.",
    requirements: [
      "COMELEC registration or an HOA certificate if not yet registered",
      "Supporting documents according to the purpose of the certification",
      "Personal appearance",
    ],
    note: "The supporting documents depend on the purpose of the certification.",
  },
  {
    name: "Community Tax Certificate (CTC) / Cedula",
    purpose: "Request a CTC, also called a cedula.",
    requirements: ["Photocopy of a valid ID", "Personal appearance"],
    note: "The Charter says fees follow municipal rates set per quarter. Confirm the current amount at the office.",
  },
  {
    name: "Barangay ID for Residency",
    purpose: "For a Barangay ID for residency.",
    requirements: [
      "COMELEC registration or an HOA certificate if not yet registered",
      "One 1x1 picture with a white background",
      "Personal appearance",
    ],
  },
  {
    name: "Barangay ID for Sanitary Landfill Recyclers",
    purpose: "For recyclers at the Rizal Provincial Sanitary Landfill.",
    requirements: [
      "COMELEC registration",
      "HOA certificate if not yet registered",
      "Certificate from the applicant's association",
      "One 1x1 picture with a white background",
      "Personal appearance",
    ],
  },
  {
    name: "Barangay Business Clearance",
    purpose:
      "The Charter lists new and renewal clearances for businesses, with categories based on business type.",
    requirements: [],
    note: "The supplied Charter's renewal checklist refers to a 2023 clearance. Ask the office for the current requirements and fees.",
  },
  {
    name: "Padyak (PODA) or TODA Franchise Clearance",
    purpose: "For Padyak (PODA) or TODA franchise applications and renewals.",
    requirements: [
      "HOA certificate",
      "Photocopy of the vehicle's O.R. and C.R.",
      "TODA or PODA certificate",
      "Tricycle or padyak unit",
      "Personal appearance",
    ],
  },
  {
    name: "Building, Fencing, or Survey Clearance",
    purpose:
      "The Charter lists municipal building permit applications, municipal fencing permit applications, and survey clearance.",
    requirements: [
      "HOA certificate",
      "Real property tax declaration",
      "Land title or contract to sell if the property is not titled yet",
      "Updated receipt for real property tax (amelyar)",
      "NHA certificate for housing only",
      "Personal appearance",
    ],
  },
];

export default function DocumentRequestSection() {
  const isDark = useDarkMode();
  const cardStyle = {
    backgroundColor: isDark ? DARK_COLORS.card : "#ffffff",
    borderColor: isDark ? DARK_COLORS.cardBorder : "#e2e8f0",
  };
  const headingStyle = {
    color: isDark ? DARK_COLORS.heading : "#1f2937",
  };
  const textStyle = {
    color: isDark ? DARK_COLORS.paragraph : "#4b5563",
  };

  return (
    <section
      className="px-6 py-16 sm:px-8 lg:px-12"
      style={{ backgroundColor: isDark ? "#0C1320" : "#f9fafb" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-3xl">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em]"
            style={{ color: isDark ? DARK_COLORS.primary : "#004E9F" }}
          >
            Citizen&apos;s Charter
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            style={headingStyle}
          >
            Barangay document requests
          </h2>
          <p className="mt-4 text-base leading-7" style={textStyle}>
            Browse the document types, purposes, and requirements listed in the
            Charter supplied to the website. These are information only:
            requests are handled in person at the barangay office, not through
            this website. Confirm current details with the office before
            visiting.
          </p>
        </div>

        <div className="grid items-start gap-4 md:grid-cols-2">
          {documentRequests.map((document) => (
            <details
              key={document.name}
              className="group rounded-2xl border shadow-sm"
              style={cardStyle}
            >
              <summary
                className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-2xl p-5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#004E9F] [&::-webkit-details-marker]:hidden"
              >
                <span>
                  <span
                    className="block text-lg font-semibold"
                    style={headingStyle}
                  >
                    {document.name}
                  </span>
                  <span
                    className="mt-2 block text-sm leading-6"
                    style={textStyle}
                  >
                    {document.purpose}
                  </span>
                </span>
                <img
                  src={chevronDownIcon}
                  alt=""
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 flex-none transition-transform group-open:rotate-180"
                />
              </summary>

              <div
                className="border-t px-5 pb-5 pt-4"
                style={{
                  borderColor: isDark
                    ? DARK_COLORS.cardBorder
                    : "#e2e8f0",
                }}
              >
                <h3
                  className="text-sm font-semibold"
                  style={headingStyle}
                >
                  Requirements listed in the Charter
                </h3>
                {document.requirements.length > 0 ? (
                  <ul
                    className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6"
                    style={textStyle}
                  >
                    {document.requirements.map((requirement) => (
                      <li key={requirement}>{requirement}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm leading-6" style={textStyle}>
                    Current requirements are not listed here because the
                    supplied renewal checklist refers to 2023. Confirm the
                    current checklist with the barangay office.
                  </p>
                )}

                {document.note && (
                  <p className="mt-3 text-sm leading-6" style={textStyle}>
                    {document.note}
                  </p>
                )}

                <p className="mt-4 text-sm leading-6" style={textStyle}>
                  <span className="font-semibold" style={headingStyle}>
                    Where to request:
                  </span>{" "}
                  The Charter directs residents to start at the Information
                  Desk, then proceed to the Clearance Department (Windows 1 and
                  2).
                </p>
              </div>
            </details>
          ))}
        </div>

        <p
          className="mt-6 rounded-xl border p-4 text-sm leading-6"
          style={{
            ...cardStyle,
            color: isDark ? DARK_COLORS.paragraph : "#4b5563",
          }}
        >
          The supplied Charter includes a 2023 reference in its business
          clearance renewal checklist. Fees, requirements, and procedures can
          change, so confirm them directly with the barangay office before
          preparing your documents.
        </p>
      </div>
    </section>
  );
}
