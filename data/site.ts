export const SITE = {
  name: "Surekha P.G.",
  nameDisplay: "SUREKHA P.G.",
  title: "Control Systems Engineer",
  positioning: "Industrial Automation | DCS | HMI | Process Simulation",
  positioningDot: "Industrial Automation • DCS • HMI • Process Simulation",
  location: "Chennai, Tamil Nadu",
  linkedinLabel: "linkedin.com/in/surekha-p-g73371a428",
  linkedinUrl: "https://www.linkedin.com/in/surekha-p-g73371a428",
  emailDisplay: "pgsurekha2002@gmail.com",
  emailMailto: "mailto:pgsurekha2002@gmail.com",
  phoneDisplay: "8610550144",
  phoneHref: "tel:+918610550144",
  resumePath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/surekha%20pg_.pdf`,
  resumeDownloadName: "surekha pg_.pdf",
  yearsExperience: "2 years",
  heroSummary:
    "Control Systems Engineer with experience in industrial automation, DCS engineering, HMI development, Factory Acceptance Testing, and process simulation for industrial and Oil & Gas projects.",
  seoTitle: "Surekha P.G. | Control Systems Engineer",
  seoDescription:
    "Control Systems Engineer specializing in Industrial Automation, Foxboro DCS, AVEVA System Platform, HMI, and Process Simulation.",
} as const;

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
] as const;

export const TECH_STRIP = [
  "Foxboro DCS",
  "AVEVA System Platform",
  "AVEVA InTouch",
  "Triconex",
  "DYNSIM",
  "Modbus TCP",
] as const;
