"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const projectTypes = ["Rooftop", "Ground-mounted", "Commercial", "Industrial", "Other"];
const reportTypeOptions = [
  "Basic PV Report",
  "PVsyst Report",
  "Performance Report",
  "P50/P90 Report",
  "CO2 Report",
];

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}

export function RequestReportForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Card className="shadow-panel">
      <CardHeader>
        <CardTitle>Request a Solar PV Report</CardTitle>
        <p className="text-sm leading-6 text-muted-foreground">
          Share the project information available now. Missing inputs can be clarified during review.
        </p>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <div className="rounded-md border border-accent/30 bg-accent/10 p-4 text-sm text-primary">
            Thank you. Your request details are ready for review. Connect this form to your CRM,
            email, or automation tool when moving to production.
          </div>
        ) : null}
        <form
          className="mt-4 grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Field id="full-name" label="Full name">
              <Input id="full-name" name="fullName" placeholder="Your full name" required />
            </Field>
            <Field id="company-name" label="Company name">
              <Input id="company-name" name="companyName" placeholder="Company or firm" required />
            </Field>
            <Field id="phone" label="Phone number">
              <Input id="phone" name="phone" placeholder="+91 XXXXX XXXXX" required />
            </Field>
            <Field id="email" label="Email">
              <Input id="email" name="email" placeholder="name@company.com" required type="email" />
            </Field>
            <Field id="project-location" label="Project location">
              <Input id="project-location" name="projectLocation" placeholder="City, state, country" required />
            </Field>
            <Field id="project-type" label="Project type">
              <Select id="project-type" name="projectType" options={projectTypes} placeholder="Select project type" />
            </Field>
            <Field id="capacity" label="Project capacity in kW/MW">
              <Input id="capacity" name="capacity" placeholder="Example: 1500.40 kWp" required />
            </Field>
            <Field id="module-brand" label="Module brand/model">
              <Input id="module-brand" name="moduleBrand" placeholder="Brand and model" />
            </Field>
            <Field id="module-wattage" label="Module wattage">
              <Input id="module-wattage" name="moduleWattage" placeholder="Example: 550 Wp" />
            </Field>
            <Field id="modules" label="Number of modules">
              <Input id="modules" name="modules" placeholder="Example: 2728" type="number" />
            </Field>
            <Field id="inverter-brand" label="Inverter brand/model">
              <Input id="inverter-brand" name="inverterBrand" placeholder="Brand and model" />
            </Field>
            <Field id="inverter-capacity" label="Inverter capacity">
              <Input id="inverter-capacity" name="inverterCapacity" placeholder="Example: 1400 kW AC" />
            </Field>
            <Field id="tilt" label="Tilt angle">
              <Input id="tilt" name="tilt" placeholder="Example: 20 degrees" />
            </Field>
            <Field id="azimuth" label="Azimuth">
              <Input id="azimuth" name="azimuth" placeholder="Example: 180 degrees" />
            </Field>
            <Field id="shading" label="Shading details">
              <Input id="shading" name="shading" placeholder="No shade / parapet / trees / nearby buildings" />
            </Field>
            <Field id="report-type" label="Required report type">
              <Select id="report-type" name="reportType" options={reportTypeOptions} placeholder="Select report type" />
            </Field>
            <Field id="deadline" label="Deadline">
              <Input id="deadline" name="deadline" type="date" />
            </Field>
            <Field id="upload-link" label="Upload file or Google Drive link">
              <Input id="upload-link" name="uploadLink" placeholder="Paste file link or Drive folder URL" />
            </Field>
          </div>
          <Field id="message" label="Message">
            <Textarea
              id="message"
              name="message"
              placeholder="Add scope notes, tender requirements, consultant comments, or delivery expectations."
            />
          </Field>
          <Button className="w-full sm:w-fit" type="submit" variant="secondary">
            Submit report request <Send className="size-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
