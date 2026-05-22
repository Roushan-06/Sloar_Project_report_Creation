import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, FileCheck2, Leaf, LineChart } from "lucide-react";
import { RequiredInputChecklist } from "@/components/required-input-checklist";
import { SampleReportSection } from "@/components/sample-report-section";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sample Report",
  description:
    "Sample case study for a 1500.40 kWp Solar PV Report - Bodhgaya IIM with annual generation, specific production, PR, monthly production, loss diagram, P50/P90, and CO2 emission balance.",
};

const highlights = [
  {
    title: "Monthly production",
    description: "Month-wise generation table for review, reporting, and presentation.",
    icon: BarChart3,
  },
  {
    title: "Loss diagram",
    description: "System loss summary covering assumptions that affect final energy yield.",
    icon: LineChart,
  },
  {
    title: "P50/P90 evaluation",
    description: "Risk-adjusted yield view when uncertainty and probability reporting is needed.",
    icon: FileCheck2,
  },
  {
    title: "CO2 emission balance",
    description: "Carbon savings summary suitable for sustainability and ESG documentation.",
    icon: Leaf,
  },
];

export default function SampleReportPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/35 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SampleReportSection full />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            description="The sample report highlights a professional structure for project documentation and consultant-facing review."
            eyebrow="Case Study Details"
            title="Report includes monthly production, losses, P50/P90, and CO2 balance"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <Card key={item.title} className="p-6">
                  <Icon className="size-6 text-accent" />
                  <h2 className="mt-5 text-lg font-semibold text-primary">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            description="For a similar report, send the available project details and supporting data."
            eyebrow="Inputs"
            title="Inputs needed for a similar report"
          />
          <div className="mt-10">
            <RequiredInputChecklist compact />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-lg bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Request a report for your own solar PV project</h2>
            <p className="mt-2 text-primary-foreground/75">
              Share your site, system, and equipment details so the report scope can be reviewed.
            </p>
          </div>
          <Button asChild variant="secondary">
            <Link href="/request-report">
              Request Report <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
