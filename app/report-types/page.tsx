import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ReportCard } from "@/components/report-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { reportTypes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Report Types",
  description:
    "Solar PV report types including Basic Solar PV System Report, PVsyst Simulation Report, Detailed Solar Performance Report, generation estimation, loss analysis, CO2 savings, and P50/P90 energy yield.",
};

const featuredReports = reportTypes.slice(0, 3);

export default function ReportTypesPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/35 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            description="Select the report scope needed for documentation, consultant review, feasibility presentation, or internal engineering checks."
            eyebrow="Report Types"
            title="Solar PV report generation services"
          />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8">
          {featuredReports.map((report) => {
            const Icon = report.icon;

            return (
              <Card key={report.title} className="overflow-hidden">
                <div className="grid gap-0 lg:grid-cols-[0.8fr_1.2fr]">
                  <div className="border-b border-border bg-primary p-8 text-primary-foreground lg:border-b-0 lg:border-r">
                    <div className="flex size-12 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                      <Icon className="size-6" />
                    </div>
                    <h2 className="mt-6 text-2xl font-semibold tracking-normal">{report.title}</h2>
                    <p className="mt-4 leading-7 text-primary-foreground/78">{report.description}</p>
                  </div>
                  <div className="grid gap-3 p-6 sm:grid-cols-2">
                    {report.items.map((item) => (
                      <div key={item} className="flex gap-3 rounded-md border border-border bg-background p-4">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            description="Additional report outputs can be requested as standalone reports or as supporting sections inside a larger PDF."
            eyebrow="Additional Outputs"
            title="Generation, loss, CO2, and P50/P90 support"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {reportTypes.slice(3).map((report) => (
              <ReportCard key={report.title} {...report} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-lg border border-border bg-card p-8 shadow-panel md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-primary">Need help selecting a report type?</h2>
            <p className="mt-2 text-muted-foreground">
              Share your project goal and required deliverable. We can suggest the right report scope.
            </p>
          </div>
          <Button asChild variant="secondary">
            <Link href="/request-report">
              Request a Solar PV Report <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
