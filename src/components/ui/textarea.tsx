import type * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content max-h-80 min-h-32 w-full rounded-4xl border border-filter-control-border bg-filter-control-background px-4 py-3 text-base text-foreground shadow-sm shadow-primary/5 transition-[border-color,box-shadow] corner-squircle placeholder:text-muted hover:border-primary hover:shadow-md hover:shadow-primary/10 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-error aria-invalid:shadow-error/10 supports-[field-sizing:content]:resize-none",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
