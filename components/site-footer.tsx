import Link from "next/link";
import { FileBarChart } from "lucide-react";

const links = [
  { href: "/report-types", label: "Report Types" },
  { href: "/sample-report", label: "Sample Report" },
  { href: "/request-report", label: "Request Report" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/45">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-md bg-primary text-secondary">
              <FileBarChart className="size-5" />
            </span>
            <div>
              <p className="font-semibold text-primary">Solar PV Reports</p>
              <p className="text-sm text-muted-foreground">
                Professional report generation for EPCs, installers, and consultants.
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-muted-foreground">
            Report accuracy depends on project details, equipment data, weather data,
            shading information, and assumptions provided by the client.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 md:justify-self-end">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        Solar PV Report Generation Service. Not a solar installation service.
      </div>
    </footer>
  );
}
