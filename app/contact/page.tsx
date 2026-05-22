import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { FaqSection } from "@/components/faq-section";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Solar PV Report Generation Service for EPC, installer, consultant, contractor, and commercial/industrial solar project report support.",
};

const contactCards = [
  {
    title: "Email",
    value: "reports@solarpvreports.in",
    description: "Send project files, Drive links, and report requirements.",
    icon: Mail,
  },
  {
    title: "Phone",
    value: "+91 90000 00000",
    description: "Discuss urgent report timelines and missing input data.",
    icon: Phone,
  },
  {
    title: "Service area",
    value: "Remote report support",
    description: "Reports can be prepared for projects across India and international sites.",
    icon: MapPin,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/35 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            description="Share your report scope, project data, and timeline. This is a report generation service only, not a solar installation service."
            eyebrow="Contact"
            title="Talk to us about your solar PV report"
          />
          <div className="mt-8">
            <Button asChild variant="secondary">
              <Link href="/request-report">
                <MessageSquare className="size-4" />
                Request a Solar PV Report
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {contactCards.map((item) => {
            const Icon = item.icon;

            return (
              <Card key={item.title} className="p-6">
                <Icon className="size-6 text-accent" />
                <h2 className="mt-5 text-lg font-semibold text-primary">{item.title}</h2>
                <p className="mt-1 font-medium text-foreground">{item.value}</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            description="These notes help set expectations before report preparation begins."
            eyebrow="Disclaimers"
            title="Important report assumptions"
          />
          <div className="grid gap-4 text-sm leading-6 text-muted-foreground">
            <p className="rounded-md border border-border bg-background p-4">
              Report accuracy depends on the project details, equipment data, weather data,
              shading information, and assumptions provided by the client.
            </p>
            <p className="rounded-md border border-border bg-background p-4">
              PVsyst report generation requires validated module/inverter details and site data.
            </p>
            <p className="rounded-md border border-border bg-background p-4">
              Final project approval depends on client, consultant, DISCOM, tender, or authority requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading align="center" eyebrow="FAQ" title="Before you send project details" />
          <FaqSection className="mt-8" />
        </div>
      </section>
    </>
  );
}
