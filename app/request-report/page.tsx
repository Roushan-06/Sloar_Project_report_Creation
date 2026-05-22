import type { Metadata } from "next";
import { RequestReportForm } from "@/components/request-report-form";
import { RequiredInputChecklist } from "@/components/required-input-checklist";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Request Report",
  description:
    "Request a Solar PV report by submitting project location, project type, capacity, module, inverter, tilt, azimuth, shading, required report type, deadline, and supporting files.",
};

export default function RequestReportPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/35 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            description="Use this form for Basic PV Reports, PVsyst Reports, Performance Reports, P50/P90 Reports, and CO2 Reports."
            eyebrow="Request Report"
            title="Submit project details for report preparation"
          />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <aside className="rounded-lg border border-border bg-muted/35 p-6">
            <h2 className="text-xl font-semibold text-primary">Before you submit</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Report quality depends on the accuracy of the project inputs, equipment data,
              weather data, shading information, and assumptions shared by the client.
            </p>
            <div className="mt-6">
              <RequiredInputChecklist compact />
            </div>
          </aside>
          <RequestReportForm />
        </div>
      </section>
    </>
  );
}
