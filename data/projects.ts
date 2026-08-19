export type WorkflowKind =
  | "linear"
  | "architecture"
  | "inputs-to-ots"
  | "scenarios";

export type Workflow = {
  kind: WorkflowKind;
  title: string;
  caption?: string;
  nodes: string[];
};

export type Project = {
  slug: string;
  title: string;
  shortName: string;
  industry: string;
  role: string;
  category: string;
  technologies: string[];
  description: string;
  responsibilities: string[];
  overview: string;
  challenge: string;
  testing: string;
  contributions: string[];
  lessons: string;
  workflows: Workflow[];
};

export const projects: Project[] = [
  {
    slug: "green-bay-packaging",
    title: "Green Bay Packaging — DCS Application Engineering",
    shortName: "Green Bay Packaging",
    industry: "Industrial / Packaging",
    role: "Process Automation Engineer",
    category: "Control Systems / DCS",
    technologies: ["Foxboro DCS"],
    description:
      "Developed DCS application logic for Steam and Sootblowing systems using control narratives and Functional Logic Diagrams.",
    responsibilities: [
      "Developed control logic",
      "Implemented sequence logic",
      "Implemented permissives",
      "Implemented interlocks",
      "Configured alarms",
      "Implemented motor control functionalities",
      "Performed logic testing",
      "Debugged control applications",
      "Supported FAT preparation",
      "Implemented engineering modifications based on customer comments",
      "Coordinated with multidisciplinary engineering teams",
    ],
    overview:
      "DCS application engineering for Steam and Sootblowing systems, developed from control narratives and Functional Logic Diagrams using Foxboro DCS.",
    challenge:
      "Based on the available project information, the work required converting control narratives and Functional Logic Diagrams into implementable DCS application logic covering sequences, permissives, interlocks, alarms, and motor control — then verifying that logic through testing and customer review.",
    testing:
      "Based on the available project information, verification included logic testing, debugging of control applications, and support for Factory Acceptance Testing (FAT) preparation. Engineering modifications were implemented from customer comments.",
    contributions: [
      "Control, sequence, permissive, and interlock logic for the assigned Steam and Sootblowing scope",
      "Alarm configuration and motor control functionality",
      "Logic testing, debugging, and FAT preparation support",
      "Customer-comment-driven engineering modifications",
      "Coordination with multidisciplinary engineering teams",
    ],
    lessons:
      "The assignment reinforced a structured path from control narrative and Functional Logic Diagrams through control logic, verification, testing, FAT preparation, and customer review — and the importance of multidisciplinary coordination when implementing DCS application changes.",
    workflows: [
      {
        kind: "linear",
        title: "Engineering workflow",
        caption:
          "Sanitized delivery path from specification documents to customer review. No plant-specific logic or tag data is shown.",
        nodes: [
          "Control Narrative",
          "Functional Logic Diagram",
          "Control Logic",
          "Verification",
          "Testing",
          "FAT",
          "Customer Review",
        ],
      },
    ],
  },
  {
    slug: "tilenga",
    title: "Tilenga — Oil & Gas Automation & HMI Engineering",
    shortName: "Tilenga",
    industry: "Oil & Gas",
    role: "Process Automation Engineer",
    category: "Oil & Gas / Automation / HMI",
    technologies: [
      "AVEVA InTouch HMI",
      "AVEVA System Platform",
      "Foxboro DCS",
      "Modbus TCP",
    ],
    description:
      "HMI and automation engineering for an Oil & Gas project, covering operator graphics, control applications, signal validation, Modbus TCP verification, and FAT support.",
    responsibilities: [
      "Developed operator graphics",
      "Configured control applications",
      "Used AVEVA InTouch HMI",
      "Used AVEVA System Platform IDE",
      "Performed signal validation",
      "Performed system testing",
      "Troubleshot system issues",
      "Verified Modbus TCP communication",
      "Performed signal testing",
      "Participated in FAT with customer representatives",
      "Supported pre-FAT activities",
      "Supported project deliverables",
      "Collaborated with clients and project teams",
      "Supported technical clarifications and issue resolution",
    ],
    overview:
      "Automation and HMI engineering on the Tilenga Oil & Gas project, using AVEVA InTouch HMI, AVEVA System Platform, Foxboro DCS, and Modbus TCP — spanning graphics, control applications, signal work, and FAT participation.",
    challenge:
      "Based on the available project information, the assignment combined operator graphics, control application configuration, signal validation, Modbus TCP verification, and system testing, with participation in FAT alongside customer representatives.",
    testing:
      "Based on the available project information, testing covered signal validation, signal testing, system testing, troubleshooting, Modbus TCP communication verification, pre-FAT support, and FAT participation with customer representatives.",
    contributions: [
      "Operator graphics and control application configuration",
      "Signal validation, signal testing, and system testing",
      "Modbus TCP communication verification",
      "Pre-FAT support and FAT participation with customer representatives",
      "Deliverable support, client collaboration, and technical issue resolution",
    ],
    lessons:
      "The work highlighted how HMI, system platform configuration, DCS applications, and communication checks come together during testing and FAT — and how client collaboration and technical clarification sit alongside engineering execution.",
    workflows: [
      {
        kind: "architecture",
        title: "Sanitized automation architecture",
        caption:
          "Generic signal path for illustration only. No plant architecture, network details, IP addresses, or tag names are shown.",
        nodes: [
          "Process / Field Signals",
          "Control System",
          "AVEVA System Platform",
          "InTouch HMI",
          "Operator",
        ],
      },
    ],
  },
  {
    slug: "haradh",
    title: "Haradh — Operator Training Simulator & Process Simulation",
    shortName: "Haradh",
    industry: "Oil & Gas",
    role: "Process Automation Engineer",
    category: "Process Simulation / OTS",
    technologies: ["DYNSIM", "PRO/II", "Aspen Plus"],
    description:
      "Dynamic simulation and Operator Training Simulator development using process documentation, operating philosophies, and DYNSIM, with steady-state and dynamic validation.",
    responsibilities: [
      "Developed dynamic simulation models using DYNSIM",
      "Developed OTS applications",
      "Analyzed PFDs",
      "Analyzed P&IDs",
      "Analyzed Heat & Mass Balance data",
      "Used operating philosophies for model development",
      "Performed steady-state validation",
      "Performed dynamic testing",
      "Performed troubleshooting",
      "Simulated startup scenarios",
      "Simulated shutdown scenarios",
      "Simulated upset conditions",
      "Simulated emergency scenarios",
      "Used PRO/II",
      "Worked with process equipment such as separators, pumps, and heat exchangers",
      "Collaborated with process and control engineering teams",
    ],
    overview:
      "Process simulation and Operator Training Simulator (OTS) development for the Haradh Oil & Gas project, using DYNSIM, PRO/II, and Aspen Plus, grounded in PFDs, P&IDs, Heat & Mass Balance data, and operating philosophies.",
    challenge:
      "Based on the available project information, the work involved building dynamic models and OTS applications from process documentation and operating philosophies, then validating them in steady-state and dynamic conditions across startup, normal operation, upset, shutdown, and emergency scenarios.",
    testing:
      "Based on the available project information, validation included steady-state validation, dynamic testing, troubleshooting, and scenario simulation (startup, shutdown, upset conditions, and emergency scenarios).",
    contributions: [
      "Dynamic simulation models in DYNSIM and OTS application development",
      "Use of PFDs, P&IDs, Heat & Mass Balance data, and operating philosophies",
      "Steady-state validation, dynamic testing, and troubleshooting",
      "Scenario coverage for startup, shutdown, upset, and emergency conditions",
      "Work with separators, pumps, and heat exchangers",
      "Collaboration with process and control engineering teams",
    ],
    lessons:
      "The assignment connected process documentation and operating philosophy to a usable dynamic model and OTS, and showed why steady-state checks, dynamic tests, and scenario coverage need to sit together before a simulator is useful for training.",
    workflows: [
      {
        kind: "inputs-to-ots",
        title: "Model development workflow",
        caption:
          "Sanitized engineering path from process documents to OTS. No proprietary models or plant data are shown.",
        nodes: [
          "PFD",
          "P&ID",
          "Heat & Mass Balance",
          "Operating Philosophy",
          "Process Model",
          "DYNSIM",
          "Dynamic Validation",
          "OTS",
        ],
      },
      {
        kind: "scenarios",
        title: "Operating scenarios",
        caption:
          "Scenario types covered in simulation and testing, based on the available project information.",
        nodes: [
          "Startup",
          "Normal Operation",
          "Upset",
          "Shutdown",
          "Emergency",
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
