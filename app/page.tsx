import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  Sparkles,
} from "lucide-react";
import { FaqSection } from "@/components/faq-section";
import { ReportCard } from "@/components/report-card";
import { RequiredInputChecklist } from "@/components/required-input-checklist";
import { SampleReportSection } from "@/components/sample-report-section";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  audience,
  howItWorks,
  includedItems,
  reportTypes,
  trustPoints,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="technical-grid overflow-hidden border-b border-border bg-muted/30">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-5 border-secondary/40 bg-secondary/20 text-primary">
              Solar PV Report Generation
            </Badge>
            <h1 className="text-balance text-4xl font-semibold tracking-normal text-primary md:text-5xl lg:text-6xl">
              Professional Solar PV Report Generation for EPCs, Installers & Consultants
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Get solar generation reports, PVsyst simulation summaries, performance
              analysis, loss diagrams, monthly energy output, and downloadable PDF reports
              for rooftop and ground-mounted solar PV projects.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary">
                <Link href="/request-report">
                  Request a Solar PV Report <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/sample-report">View Sample Report</Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
              {["Professional PDF output", "Fast turnaround", "White-label option"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-accent" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-lg bg-secondary/25 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-lg border border-border bg-card shadow-panel">
              <Image
                alt="Solar PV report generation workstation with charts and technical report preview"
                className="h-auto w-full"
                height={900}
                priority
                src="/solar-report-hero.png"
                width={1400}
              />
              <div className="grid gap-3 border-t border-border bg-background p-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-muted-foreground">Annual yield</p>
                  <p className="text-lg font-semibold text-primary">2.07M kWh</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">PR estimate</p>
                  <p className="text-lg font-semibold text-primary">80.80%</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Specific prod.</p>
                  <p className="text-lg font-semibold text-primary">1380 kWh/kWp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            description="Choose only the documentation your project needs, from simple generation summaries to detailed PVsyst and P50/P90 reports."
            eyebrow="Report Types"
            title="Solar PV reports for documentation, review, and presentation"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reportTypes.slice(0, 6).map((report) => (
              <ReportCard key={report.title} {...report} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            description="Each report is structured to help EPCs, consultants, and project teams present system assumptions clearly."
            eyebrow="Included"
            title="What’s included in the report"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {includedItems.map((item) => (
              <div key={item} className="flex gap-3 rounded-md border border-border bg-background p-4">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                <span className="text-sm font-medium text-primary">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SampleReportSection />
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            description="Built for teams that need reliable solar PV documentation without adding report preparation load to internal engineering resources."
            eyebrow="Audience"
            title="Who this is for"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map((item) => (
              <div key={item} className="rounded-md border border-border bg-background p-5 text-center font-semibold text-primary">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            description="A practical workflow from client inputs to final PDF delivery."
            eyebrow="Process"
            title="How it works"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-5">
            {howItWorks.map((step, index) => (
              <div key={step.title} className="rounded-lg border border-border bg-card p-5">
                <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground text-sm font-bold">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            description="The better the project inputs, the better the report clarity. Missing data can be reviewed before preparation."
            eyebrow="Inputs"
            title="Required inputs"
          />
          <div className="mt-10">
            <RequiredInputChecklist />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Trust"
              title="Built for professional solar teams"
              description="The service is designed for report generation only, with clear assumptions and practical project documentation."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {trustPoints.slice(0, 4).map((point) => {
                const Icon = point.icon;

                return (
                  <div key={point.title} className="rounded-md border border-border p-4">
                    <Icon className="mb-3 size-5 text-accent" />
                    <p className="font-semibold text-primary">{point.title}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{point.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <FaqSection className="mt-8" />
          </div>
        </div>
      </section>

      <section className="bg-primary px-4 py-16 text-primary-foreground sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-secondary">
              <Sparkles className="size-5" />
              <span className="text-sm font-semibold">Final CTA</span>
            </div>
            <h2 className="text-balance text-3xl font-semibold md:text-4xl">
              Need a professional solar PV report for your next project?
            </h2>
            <p className="mt-3 text-primary-foreground/75">
              Submit the project details and get a clear report scope for generation,
              PVsyst, performance, loss, CO2, or P50/P90 documentation.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary">
            <Link href="/request-report">
              Request a Solar PV Report <FileDown className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
