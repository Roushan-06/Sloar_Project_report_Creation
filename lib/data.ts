import {
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  CloudSun,
  FileBarChart,
  FileCheck2,
  FileText,
  Gauge,
  Layers3,
  Leaf,
  LineChart,
  ShieldCheck,
  SunMedium,
  TableProperties,
  Timer,
} from "lucide-react";

export const reportTypes = [
  {
    title: "Basic Solar PV System Report",
    description:
      "Clear project documentation for rooftop and ground-mounted systems with essential generation estimates and assumptions.",
    icon: FileText,
    items: [
      "Project summary",
      "System size",
      "Module details",
      "Inverter details",
      "Estimated annual generation",
      "Monthly generation estimate",
      "Performance ratio estimate",
      "Assumptions",
    ],
  },
  {
    title: "PVsyst Simulation Report",
    description:
      "Simulation-backed report summary for EPC review, consultant submission, and client presentation workflows.",
    icon: FileBarChart,
    items: [
      "Annual generation",
      "Specific production",
      "Performance ratio",
      "Monthly output",
      "Loss diagram",
      "P50/P90 analysis",
      "CO2 emission balance",
      "Weather data",
      "Tilt and azimuth",
      "Module/inverter configuration",
      "System losses",
    ],
  },
  {
    title: "Detailed Solar Performance Report",
    description:
      "Engineering-oriented performance view with loss assumptions, yield summary, degradation, and recommendations.",
    icon: Gauge,
    items: [
      "Generation estimation",
      "Monthly production",
      "Loss assumptions",
      "Degradation assumptions",
      "PR analysis",
      "Energy yield summary",
      "Recommendations",
    ],
  },
  {
    title: "Generation Estimation Report",
    description:
      "Monthly and annual output estimates prepared from site, system, and equipment inputs.",
    icon: BarChart3,
    items: [
      "Annual kWh estimate",
      "Monthly generation table",
      "Specific yield",
      "Location assumptions",
      "Capacity-based summary",
    ],
  },
  {
    title: "Loss Analysis Report",
    description:
      "A focused breakdown of irradiation, temperature, soiling, mismatch, wiring, inverter, and availability losses.",
    icon: Layers3,
    items: [
      "Loss category summary",
      "Loss diagram",
      "Impact on annual yield",
      "Assumption notes",
      "Improvement observations",
    ],
  },
  {
    title: "CO2 Savings Report",
    description:
      "Carbon benefit documentation for ESG, sustainability, and client presentation needs.",
    icon: Leaf,
    items: [
      "Annual CO2 savings",
      "Emission factor basis",
      "Lifetime savings projection",
      "Clean-energy impact summary",
      "PDF-ready visuals",
    ],
  },
  {
    title: "P50/P90 Energy Yield Report",
    description:
      "Energy yield probability summary for projects that need risk-adjusted production numbers.",
    icon: LineChart,
    items: [
      "P50 generation estimate",
      "P90 generation estimate",
      "Uncertainty assumptions",
      "Energy yield comparison",
      "Consultant-ready summary",
    ],
  },
];

export const includedItems = [
  "Executive project summary",
  "System capacity and equipment table",
  "Monthly energy generation output",
  "Annual generation and specific production",
  "Performance ratio and system loss assumptions",
  "PVsyst simulation summary where required",
  "P50/P90 yield evaluation where required",
  "CO2 savings and emission balance",
  "Downloadable professional PDF report",
];

export const audience = [
  "Solar EPC companies",
  "Solar installers",
  "Electrical contractors",
  "Solar consultants",
  "Commercial project owners",
  "Industrial project owners",
];

export const howItWorks = [
  {
    title: "Submit project details",
    description: "Share site, capacity, module, inverter, tilt, azimuth, and shading inputs.",
  },
  {
    title: "Our team reviews inputs",
    description: "We check equipment data, assumptions, missing items, and report scope.",
  },
  {
    title: "Simulation/report is prepared",
    description: "Generation, PR, losses, monthly production, and required sections are built.",
  },
  {
    title: "Report is checked",
    description: "Outputs are reviewed for consistency before the final PDF is prepared.",
  },
  {
    title: "Final PDF report is delivered",
    description: "Receive a professional report ready for presentation or documentation.",
  },
];

export const requiredInputs = [
  "Project location",
  "Project type",
  "Project capacity in kW/MW",
  "Module brand/model",
  "Module wattage",
  "Number of modules",
  "Inverter brand/model",
  "Inverter capacity",
  "Tilt angle",
  "Azimuth",
  "Shading details",
  "Required report type",
  "Deadline",
  "Upload file or Google Drive link",
];

export const trustPoints = [
  {
    title: "Rooftop and ground-mounted",
    description: "Reports can be prepared for C&I rooftops, open-access sites, and ground-mounted PV projects.",
    icon: SunMedium,
  },
  {
    title: "EPC and consultant ready",
    description: "Structured outputs for documentation, client presentations, engineering review, and tender support.",
    icon: Building2,
  },
  {
    title: "Professional PDF output",
    description: "Clean tables, production charts, assumptions, and report-ready summaries.",
    icon: FileCheck2,
  },
  {
    title: "White-label option",
    description: "EPCs can request white-label report formatting for client-facing submissions.",
    icon: ShieldCheck,
  },
  {
    title: "Fast turnaround",
    description: "Clear inputs help us prepare reports quickly for active project deadlines.",
    icon: Timer,
  },
  {
    title: "Input-based assumptions",
    description: "Reports are based on client data, weather data, equipment details, and stated assumptions.",
    icon: ClipboardCheck,
  },
];

export const faqs = [
  {
    question: "Do you install solar plants?",
    answer:
      "No. This service focuses only on Solar PV Report Generation for EPCs, installers, consultants, contractors, and project owners.",
  },
  {
    question: "Can you prepare PVsyst simulation summaries?",
    answer:
      "Yes. PVsyst report generation requires validated module and inverter details, accurate site data, tilt, azimuth, and system assumptions.",
  },
  {
    question: "Can the report be white-labeled?",
    answer:
      "Yes. EPCs and consultants can request white-label formatting so the report can align with their client documentation process.",
  },
  {
    question: "How accurate are the reports?",
    answer:
      "Report accuracy depends on project details, equipment data, weather data, shading information, and assumptions provided by the client.",
  },
  {
    question: "Is P50/P90 included in every report?",
    answer:
      "P50/P90 energy yield analysis is included when required. It is generally used for projects that need risk-adjusted yield expectations.",
  },
  {
    question: "Can this be used for final authority approval?",
    answer:
      "Final approval depends on client, consultant, DISCOM, tender, or authority requirements. We provide professional report support based on the provided scope.",
  },
];

export const sampleMetrics = [
  ["Project capacity", "1500.40 kWp"],
  ["Number of modules", "2728"],
  ["Module capacity", "550 Wp"],
  ["AC capacity", "1400 kW"],
  ["Annual generation", "2,070,454 kWh/year"],
  ["Specific production", "1380 kWh/kWp/year"],
  ["Performance Ratio", "80.80%"],
];

export const seoKeywords = [
  "Solar PV report generation",
  "PVsyst report service",
  "Solar generation report",
  "Solar performance report",
  "Solar energy yield report",
  "Solar PV system report",
  "Solar loss analysis report",
  "Solar PR report",
  "Solar EPC report support",
  "Solar rooftop generation report",
];

export const reportPreviewRows = [
  ["Jan", "154,200", "78.4%"],
  ["Feb", "162,740", "80.1%"],
  ["Mar", "191,520", "81.8%"],
  ["Apr", "186,990", "80.6%"],
  ["May", "184,330", "79.9%"],
  ["Jun", "156,800", "78.7%"],
];

export const inputGroups = [
  {
    title: "Site",
    icon: CloudSun,
    items: ["Project location", "Project type", "Tilt angle", "Azimuth", "Shading details"],
  },
  {
    title: "System",
    icon: TableProperties,
    items: ["Project capacity", "Module brand/model", "Module wattage", "Number of modules"],
  },
  {
    title: "Electrical",
    icon: CheckCircle2,
    items: ["Inverter brand/model", "Inverter capacity", "Required report type", "Deadline"],
  },
];
