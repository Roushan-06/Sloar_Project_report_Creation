import { CheckCircle2 } from "lucide-react";
import { inputGroups, requiredInputs } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function RequiredInputChecklist({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {requiredInputs.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-md border border-border bg-background p-3 text-sm text-muted-foreground"
          >
            <CheckCircle2 className="size-4 shrink-0 text-accent" />
            {item}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {inputGroups.map((group) => {
        const Icon = group.icon;

        return (
          <Card key={group.title}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-md bg-secondary/20 text-primary">
                  <Icon className="size-5" />
                </span>
                <CardTitle className="text-lg">{group.title} inputs</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-3 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
