import { Link } from "react-router-dom";
import useDarkMode from "../../hooks/useDarkMode";
import loginScreenshot from "../../assets/images/guides/Login.jpg";
import loadingScreenshot from "../../assets/images/guides/loading.jpg";
import onboardingOneScreenshot from "../../assets/images/guides/onboarding-1.jpg";
import onboardingTwoScreenshot from "../../assets/images/guides/onboarding-2.jpg";
import onboardingThreeScreenshot from "../../assets/images/guides/onboarding-3.jpg";
import registerScreenshot from "../../assets/images/guides/Register.jpg";
import personalInfoScreenshot from "../../assets/images/guides/personalinfo-step2.jpg";
import residenceInfoScreenshot from "../../assets/images/guides/residenceinfo-step3.jpg";
import uploadIdScreenshot from "../../assets/images/guides/uploadID-step4.jpg";

const apkUrl =
  "https://github.com/BunnyGreat/barangay-website/releases/download/v1.0.0/san-isidro-ebarangay.apk";

type GuideScreenshotData = {
  src: string;
  alt: string;
  caption: string;
};

const openingScreenshots: GuideScreenshotData[] = [
  {
    src: loadingScreenshot,
    alt: "San Isidro eBarangay splash screen with the Barangay San Isidro seal and loading bar",
    caption: "Splash screen",
  },
  {
    src: onboardingOneScreenshot,
    alt: "First onboarding screen about requesting certificates online",
    caption: "1. Request certificates online",
  },
  {
    src: onboardingTwoScreenshot,
    alt: "Second onboarding screen about community announcements",
    caption: "2. Community announcements",
  },
  {
    src: onboardingThreeScreenshot,
    alt: "Third onboarding screen about booking appointments",
    caption: "3. Book appointments",
  },
  {
    src: loginScreenshot,
    alt: "Welcome sign-in screen with Login and Register options",
    caption: "Welcome — tap Register",
  },
];

const installationSteps = [
  {
    title: "Download the application",
    description:
      "Use the official Barangay San Isidro website and tap Download San Isidro eBarangay. Wait for the APK download to finish before opening it.",
  },
  {
    title: "Open the downloaded APK",
    description:
      "Open the browser's download notification, or find the completed APK in your phone's Downloads folder or file manager.",
  },
  {
    title: "Allow installation if Android asks",
    description:
      "If prompted, allow the browser or file manager you used to install unknown apps. The wording and settings location vary by Android phone. Return to the downloaded APK after allowing it.",
  },
  {
    title: "Install the application",
    description:
      "Tap Install and wait for Android to finish installing the app.",
  },
  {
    title: "Open the application",
    description:
      "Tap Open to launch San Isidro eBarangay. You can turn off the install-unknown-apps permission for that browser or file manager after installation.",
  },
];

const preparationItems = [
  "A working email address and a password that meets the app's rules.",
  "Your name, birthplace, date of birth, gender, civil status, and Philippine mobile number.",
  "Your block number, lot number, and phase or subdivision.",
  "A profile photo taken during the app's face check.",
  "An accepted ID and clear photos of both its front and back.",
];

const registrationSteps = [
  {
    id: "open-app",
    title: "Open the app and finish onboarding",
    details: [
      "Wait for the splash screen. On first launch, the app shows three slides about certificates, community announcements, and appointments.",
      "Tap Next to move through the slides, Skip to go straight to Welcome!, or Get Started on the last slide. On Welcome!, tap Register to begin.",
    ],
    screenshots: openingScreenshots,
  },
  {
    id: "create-account",
    title: "Start registration",
    details: [
      "On Welcome!, tap Register. On Create Account (Step 1 of 4), enter your email, password, and password confirmation.",
      "Your password must be at least 8 characters and contain an uppercase letter, a lowercase letter, a number, and a special character. Enter the same password in both fields.",
      "Tap Verify email and continue. The app also offers Google registration; a new Google registration still requires the registration code and the remaining form steps.",
    ],
    screenshots: [
      {
        src: registerScreenshot,
        alt: "Create Account form with email, password, and password confirmation fields",
        caption: "Create Account — Step 1 of 4",
      },
    ],
  },
  {
    id: "verify-email",
    title: "Verify your email",
    details: [
      "Check the email inbox you entered for a six-digit code. The app advises allowing at least 3 minutes and checking spam or junk.",
      "Enter the code on One-Time Code Sent and tap Verify & Continue. The server-configured code expires after 5 minutes. Resend Code is available after a 60-second cooldown.",
      "This code verifies your email address. It is not the barangay's approval of your account. Never share the code. If it expires or is invalid, request another code and use the latest one before it expires.",
    ],
  },
  {
    id: "personal-information",
    title: "Complete Personal Information",
    details: [
      "Enter your first name, required middle name, last name, birthplace, date of birth, gender, civil status, and contact number. Suffix is optional.",
      "First and last names must each be at least 2 characters. Date of birth cannot be in the future. Gender choices are Male, Female, and Other. Civil-status choices are Single, Married, Widowed, Separated, and Divorced.",
      "The form displays +63 and expects 10 digits beginning with 9 after it. The mobile reference notes a mismatch with an unused exported schema; confirm the intended format if the form rejects your number.",
      "Tap Capture & Verify Photo or the camera button to start the required profile-photo check. Tap Next Step after the photo has been captured.",
    ],
    screenshots: [
      {
        src: personalInfoScreenshot,
        alt: "Personal Information form with the Capture and Verify Photo button and resident detail fields",
        caption: "Personal Information — Step 2 of 4",
      },
    ],
  },
  {
    id: "residence-details",
    title: "Complete Residence Details",
    details: [
      "Enter your required block number, lot number, and phase or subdivision, then tap Next Step.",
      "The app fills in the barangay as San Isidro, the municipality as Rodriguez (Montalban), and the province as Rizal.",
    ],
    screenshots: [
      {
        src: residenceInfoScreenshot,
        alt: "Residence Details form showing address fields and fixed barangay, municipality, and province",
        caption: "Residence Details — Step 3 of 4",
      },
    ],
  },
  {
    id: "identification",
    title: "Upload identification and agree to the declarations",
    details: [
      "The app lists National ID, Passport, Driver's License, and Barangay ID. It requires a front-side and back-side photo for the selected ID.",
      "Choose Gallery or Camera for each side. Submit clear JPG or PNG images; each processed image must be 5 MB or less.",
      "Tick the statement that your information is true and accurate, and agree to the Terms and Conditions and Privacy Policy.",
    ],
    screenshots: [
      {
        src: uploadIdScreenshot,
        alt: "Upload Identification form with front and back ID upload fields and declaration",
        caption: "Upload Identification — Step 4 of 4",
      },
    ],
  },
  {
    id: "submit-registration",
    title: "Submit your registration",
    details: [
      "After completing all four registration steps, tap Create Account.",
      "If submission succeeds, the app shows Registration Submitted Successfully, a reference ID, Pending Verification, and Return to Login. Keep the reference ID private for follow-up.",
      "Submitting the form does not immediately open the dashboard.",
    ],
  },
  {
    id: "account-review",
    title: "Wait for the account review",
    details: [
      "Pending means the registration is still under review. Approved accounts can sign in and access the dashboard. Rejected accounts see a registration-rejected message.",
      "The mobile reference does not verify a review timeframe or a dedicated approval-notification flow. The success screen mentions a notification, but confirm with the barangay how and when applicants will be told.",
      "The Status tab is for service requests; it is not an account-approval tracker. The app does not show a rejection reason or a resubmission process.",
    ],
  },
  {
    id: "login",
    title: "Log in after approval",
    details: [
      "Open the app, enter the registered email and password, and tap Login. Pending or rejected accounts cannot enter the dashboard.",
      "Use Google Sign-In for an account registered with Google. An approved resident is directed to the Home dashboard.",
    ],
  },
];

const troubleshootingItems = [
  {
    problem: "The APK will not install",
    solution:
      "Reopen the completed download and, if Android asks, allow the browser or file manager used to open it to install unknown apps. The mobile project is configured for Android 8.0 (API 26), but the minimum for this exact release APK still needs confirmation.",
  },
  {
    problem: "The verification email has not arrived",
    solution:
      "Check that the email address is correct, wait at least 3 minutes, and check spam or junk. Tap Resend Code after its 60-second countdown ends.",
  },
  {
    problem: "The code is incorrect or expired",
    solution:
      "The app may show “Invalid or expired verification code. Please try again.” or “OTP has expired. Please request a new code.” Request a new code and enter the latest six digits before they expire.",
  },
  {
    problem: "The email is already registered",
    solution:
      "The app says, “This email is already registered. Please sign in or use a different email address.” Return to Login for that account, or use another email if appropriate.",
  },
  {
    problem: "The password is not accepted",
    solution:
      "Use at least 8 characters with an uppercase letter, lowercase letter, number, and special character. Make sure both password fields match.",
  },
  {
    problem: "Camera or Gallery access is denied",
    solution:
      "For the profile photo, allow Camera access when Android asks. If you previously denied it, open Android Settings > Apps > San Isidro eBarangay > Permissions > Camera and allow access; menu names may vary. For ID photos, choose Camera or Gallery and allow only the access requested for the option you use.",
  },
  {
    problem: "An ID photo cannot be uploaded",
    solution:
      "Provide clear front and back photos in JPG or PNG format, each processed image 5 MB or less. Both sides, the truth declaration, and both policy agreements are required.",
  },
  {
    problem: "Registration submission fails",
    solution:
      "The app may show Registration Failed or advise checking the internet connection. Check your connection and retry. If it continues, use the contact options on the website Contact page; confirm those details with the barangay.",
  },
  {
    problem: "The account is still pending",
    solution:
      "The app says, “Your registration is still under review.” The website has no verified review timeframe or account-status tracker. Check with the barangay using confirmed contact details.",
  },
  {
    problem: "The registration is rejected",
    solution:
      "The app says, “Your registration has been rejected.” It does not show a reason or provide an appeal or resubmission flow. Ask the barangay for its confirmed next step; do not assume you can edit and resubmit.",
  },
];

const guideContents = [
  { label: "Download the APK", href: "#download" },
  { label: "Install the application", href: "#installation" },
  { label: "Prepare before registering", href: "#prepare" },
  { label: "Open the app and onboarding", href: "#open-app" },
  { label: "Create an account", href: "#create-account" },
  { label: "Verify your email", href: "#verify-email" },
  { label: "Complete personal information", href: "#personal-information" },
  { label: "Complete residence details", href: "#residence-details" },
  { label: "Upload identification", href: "#identification" },
  { label: "Submit registration", href: "#submit-registration" },
  { label: "Wait for account approval", href: "#account-review" },
  { label: "Log in", href: "#login" },
];

function GuideSection({
  id,
  title,
  children,
  isDark,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  isDark: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2
        className={`text-2xl font-semibold sm:text-3xl ${isDark ? "text-slate-100" : "text-slate-900"}`}
      >
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function GuideStep({
  id,
  number,
  title,
  children,
  isDark,
  screenshots,
}: {
  id?: string;
  number: number;
  title: string;
  children: React.ReactNode;
  isDark: boolean;
  screenshots?: GuideScreenshotData[];
}) {
  return (
    <li
      id={id}
      className={`flex gap-4 rounded-2xl border p-5 sm:p-6 ${isDark ? "border-slate-700 bg-[#070E1B]" : "border-slate-200 bg-white"}`}
    >
      <span
        className={`flex h-9 w-9 flex-none items-center justify-center rounded-full text-sm font-bold ${isDark ? "bg-blue-300 text-slate-950" : "bg-[#004E9F] text-white"}`}
      >
        {number}
      </span>
      <div className="min-w-0">
        <h3
          className={`text-lg font-semibold ${isDark ? "text-slate-100" : "text-slate-900"}`}
        >
          {title}
        </h3>
        <div
          className={`mt-2 space-y-3 text-sm leading-7 sm:text-base ${isDark ? "text-slate-300" : "text-slate-600"}`}
        >
          {children}
        </div>
        {screenshots && screenshots.length > 0 && (
          <div className="mt-5 flex flex-wrap items-start gap-4">
            {screenshots.map((screenshot) => (
              <figure
                key={screenshot.caption}
                className={`w-full max-w-[230px] rounded-xl border p-2 ${
                  isDark
                    ? "border-slate-700 bg-slate-900"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto h-auto max-h-[34rem] w-auto max-w-full rounded-lg object-contain"
                />
                <figcaption
                  className={`px-1 pt-2 text-center text-xs font-medium leading-5 ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {screenshot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

export default function AppDownloadGuide() {
  const isDark = useDarkMode();
  const cardClass = isDark
    ? "border-slate-700 bg-[#070E1B]"
    : "border-slate-200 bg-white";
  const paragraphClass = isDark ? "text-slate-300" : "text-slate-600";

  return (
    <div
      className={`min-h-screen px-6 py-12 sm:px-8 sm:py-16 lg:px-12 ${isDark ? "bg-[#000814]" : "bg-slate-50"}`}
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 sm:mb-14">
          <p
            className={`text-sm font-semibold uppercase tracking-[0.24em] ${isDark ? "text-blue-300" : "text-[#004E9F]"}`}
          >
            Android application
          </p>
          <h1
            className={`mt-4 text-3xl font-bold tracking-tight sm:text-4xl ${isDark ? "text-slate-100" : "text-slate-950"}`}
          >
            Download and registration guide
          </h1>
          <p className={`mt-4 max-w-3xl leading-7 ${paragraphClass}`}>
            Follow these steps to install San Isidro eBarangay, prepare your
            registration, and understand what happens while your account is
            reviewed.
          </p>
          <nav
            aria-label="Guide contents"
            className={`mt-7 rounded-2xl border p-5 sm:p-6 ${cardClass}`}
          >
            <h2
              className={`text-sm font-semibold uppercase tracking-wide ${isDark ? "text-slate-100" : "text-slate-900"}`}
            >
              On this page
            </h2>
            <ol className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {guideContents.map((item, index) => (
                <li key={item.href}>
                  <a
                    className={`flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004E9F] ${
                      isDark
                        ? "text-blue-300 hover:bg-slate-800"
                        : "text-[#004E9F] hover:bg-blue-50"
                    }`}
                    href={item.href}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-bold ${
                        isDark
                          ? "bg-slate-800 text-slate-100"
                          : "bg-blue-100 text-[#004E9F]"
                      }`}
                    >
                      {index + 1}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        <div className="space-y-14 sm:space-y-16">
          <GuideSection
            id="download"
            title="San Isidro eBarangay"
            isDark={isDark}
          >
            <div className={`rounded-3xl border p-6 sm:p-8 ${cardClass}`}>
              <p className={`max-w-3xl leading-7 ${paragraphClass}`}>
                The Android application lets residents register for an account
                and access its available barangay features after approval. The
                APK is hosted on GitHub Releases; it is not bundled with this
                website.
              </p>
              <a
                href={apkUrl}
                download="san-isidro-ebarangay.apk"
                className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition hover:brightness-110 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#004E9F] ${isDark ? "bg-blue-300 text-slate-950" : "bg-[#004E9F] text-white"}`}
              >
                Download San Isidro eBarangay
              </a>
              <p className={`mt-4 text-sm leading-6 ${paragraphClass}`}>
                Only install an APK downloaded from the official Barangay San
                Isidro website. The mobile project is configured for Android 8.0
                (API 26), but compatibility with this exact release APK still
                needs confirmation.
              </p>
              <p className={`mt-3 text-sm leading-6 ${paragraphClass}`}>
                The installed app version/build and minimum Android version have
                not been independently confirmed from the APK artifact.
              </p>
            </div>
          </GuideSection>

          <GuideSection
            id="installation"
            title="Install the APK on Android"
            isDark={isDark}
          >
            <ol className="space-y-4">
              {installationSteps.map((step, index) => (
                <GuideStep
                  key={step.title}
                  number={index + 1}
                  title={step.title}
                  isDark={isDark}
                >
                  <p>{step.description}</p>
                </GuideStep>
              ))}
            </ol>
          </GuideSection>

          <GuideSection
            id="prepare"
            title="Before you register"
            isDark={isDark}
          >
            <div className={`rounded-3xl border p-6 sm:p-8 ${cardClass}`}>
              <ul
                className={`space-y-3 text-sm leading-7 sm:text-base ${paragraphClass}`}
              >
                {preparationItems.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-2 w-2 flex-none rounded-full ${isDark ? "bg-blue-300" : "bg-[#004E9F]"}`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GuideSection>

          <GuideSection
            id="registration"
            title="Register and submit your details"
            isDark={isDark}
          >
            <ol className="space-y-4">
              {registrationSteps.map((step, index) => (
                <GuideStep
                  key={step.title}
                  id={step.id}
                  number={index + 1}
                  title={step.title}
                  isDark={isDark}
                  screenshots={step.screenshots}
                >
                  {step.details.map((detail) => (
                    <p key={detail}>{detail}</p>
                  ))}
                  {step.id === "personal-information" && (
                    <div
                      className={`mt-5 rounded-xl border p-4 sm:p-5 ${
                        isDark
                          ? "border-blue-900 bg-slate-900"
                          : "border-blue-100 bg-blue-50"
                      }`}
                    >
                      <h4
                        className={`font-semibold ${
                          isDark ? "text-slate-100" : "text-slate-900"
                        }`}
                      >
                        Camera permission and face verification
                      </h4>
                      <p>
                        The camera is needed to capture and verify your face.
                        If Android asks for Camera permission, tap Allow. If
                        you denied it earlier, open Android Settings, find
                        San Isidro eBarangay under Apps, then allow Camera in
                        Permissions. Settings names may vary by phone.
                      </p>
                      <p>
                        The app checks that a real person is in front of the
                        camera. Follow its on-screen prompts:
                      </p>
                      <ol className="list-decimal space-y-2 pl-5">
                        <li>
                          <strong>Center your face:</strong> place your face
                          inside the circle, look straight at the camera, and
                          keep your face visible and centered.
                        </li>
                        <li>
                          <strong>Look left:</strong> slowly turn your face to
                          the left when instructed.
                        </li>
                        <li>
                          <strong>Look right:</strong> slowly turn your face to
                          the right when instructed.
                        </li>
                        <li>
                          <strong>Blink:</strong> blink when the app asks you
                          to.
                        </li>
                        <li>
                          <strong>Return to the center:</strong> look straight
                          at the camera again and stay centered until the
                          on-screen check finishes.
                        </li>
                        <li>
                          <strong>Successful capture:</strong> after the checks
                          pass, the app captures your photo. Wait for the
                          face-check to finish, then check the profile area for
                          the captured photo before tapping Next Step.
                        </li>
                      </ol>
                    </div>
                  )}
                </GuideStep>
              ))}
            </ol>
          </GuideSection>

          <GuideSection
            id="troubleshooting"
            title="Common problems"
            isDark={isDark}
          >
            <div className="space-y-4">
              {troubleshootingItems.map((item) => (
                <details
                  key={item.problem}
                  className={`group rounded-2xl border p-5 sm:p-6 ${cardClass}`}
                >
                  <summary
                    className={`cursor-pointer font-semibold ${isDark ? "text-slate-100" : "text-slate-900"}`}
                  >
                    {item.problem}
                  </summary>
                  <p
                    className={`mt-3 text-sm leading-7 sm:text-base ${paragraphClass}`}
                  >
                    {item.solution}
                  </p>
                </details>
              ))}
            </div>
            <p className={`mt-6 text-sm leading-7 ${paragraphClass}`}>
              For help, see the website's{" "}
              <Link
                className={`font-semibold underline underline-offset-4 ${isDark ? "text-blue-300" : "text-[#004E9F]"}`}
                to="/contact"
              >
                Contact page
              </Link>
              . Confirm contact details and any next steps with the barangay; no
              review timeframe, appeal process, or resubmission procedure is
              confirmed here.
            </p>
          </GuideSection>
        </div>

        <p
          className={`mt-14 border-t pt-6 text-sm leading-7 ${isDark ? "border-slate-700 text-slate-400" : "border-slate-200 text-slate-500"}`}
        >
          Keep your reference ID after submitting. Email verification confirms
          your email address; barangay review is a separate step.
        </p>
      </div>
    </div>
  );
}
