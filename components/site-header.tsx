import Link from "next/link";
import { FileBarChart, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/report-types", label: "Report Types" },
  { href: "/sample-report", label: "Sample Report" },
  { href: "/request-report", label: "Request Report" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Solar PV Reports">
          <span className="flex size-10 items-center justify-center rounded-md bg-primary text-secondary">
            <FileBarChart className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold leading-tight text-primary">
              Solar PV Reports
            </span>
            <span className="hidden text-xs text-muted-foreground sm:block">
              Generation and simulation documentation
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex" variant="secondary">
            <Link href="/request-report">Request a Solar PV Report</Link>
          </Button>
          <Button
            aria-label="Open navigation"
            className="lg:hidden"
            size="icon"
            variant="outline"
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </div>
      <nav
        className="mx-auto flex max-w-7xl gap-1 overflow-x-auto border-t border-border px-4 py-2 lg:hidden"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-primary"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
