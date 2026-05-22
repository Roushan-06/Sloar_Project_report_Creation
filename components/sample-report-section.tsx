import Link from "next/link";
import { ArrowRight, Download, FileBarChart, Leaf, LineChart, TableProperties } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { reportPreviewRows, sampleMetrics } from "@/lib/data";

export function SampleReportSection({ full = false }: { full?: boolean }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div>
        <Badge className="mb-4 border-secondary/40 bg-secondary/15 text-primary">
          Sample Report
        </Badge>
        <h2 className="text-balance text-3xl font-semibold tracking-normal text-primary md:text-4xl">
          1500.40 kWp Solar PV Report - Bodhgaya IIM
        </h2>
        <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
          A case-study style report preview covering monthly production, loss diagram,
          P50/P90 evaluation, CO2 emission balance, and professional PDF-ready summaries.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {sampleMetrics.map(([label, value]) => (
            <div key={label} className="rounded-md border border-border bg-background p-4">
              <p className="text-xs font-semibold uppercase text-muted-foreground">{label}</p>
              <p className="mt-1 text-lg font-semibold text-primary">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="secondary">
            <Link href="/request-report">
              Request similar report <ArrowRight className="size-4" />
            </Link>
          </Button>
          {!full ? (
            <Button asChild variant="outline">
              <Link href="/sample-report">View Sample Report</Link>
            </Button>
          ) : null}
        </div>
      </div>

      <Card className="overflow-hidden shadow-panel">
        <div className="border-b border-border bg-primary px-5 py-4 text-primary-foreground">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                <FileBarChart className="size-5" />
              </span>
              <div>
                <p className="font-semibold">PVsyst Summary Extract</p>
                <p className="text-xs text-primary-foreground/75">Client-ready PDF preview</p>
              </div>
            </div>
            <Download className="size-5 text-secondary" />
          </div>
        </div>
        <div className="space-y-5 p-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-md bg-muted p-4">
              <LineChart className="mb-3 size-5 text-accent" />
              <p className="text-xs text-muted-foreground">Specific yield</p>
              <p className="text-xl font-semibold text-primary">1380</p>
              <p className="text-xs text-muted-foreground">kWh/kWp/year</p>
            </div>
            <div className="rounded-md bg-muted p-4">
              <TableProperties className="mb-3 size-5 text-accent" />
              <p className="text-xs text-muted-foreground">PR</p>
              <p className="text-xl font-semibold text-primary">80.80%</p>
              <p className="text-xs text-muted-foreground">Performance Ratio</p>
            </div>
            <div className="rounded-md bg-muted p-4">
              <Leaf className="mb-3 size-5 text-accent" />
              <p className="text-xs text-muted-foreground">Annual generation</p>
              <p className="text-xl font-semibold text-primary">2.07M</p>
              <p className="text-xs text-muted-foreground">kWh/year</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-md border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted text-left text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-3 py-3 font-semibold">Month</th>
                  <th className="px-3 py-3 font-semibold">Production kWh</th>
                  <th className="px-3 py-3 font-semibold">PR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {reportPreviewRows.map((row) => (
                  <tr key={row[0]}>
                    <td className="px-3 py-3 font-medium text-primary">{row[0]}</td>
                    <td className="px-3 py-3 text-muted-foreground">{row[1]}</td>
                    <td className="px-3 py-3 text-muted-foreground">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
}
