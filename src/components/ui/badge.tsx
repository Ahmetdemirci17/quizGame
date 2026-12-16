import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        accent: "border-transparent bg-primary/12 text-primary",
        secondary: "border-transparent bg-surface-well text-muted-foreground",
        outline: "border-border bg-transparent text-foreground",
        exact:
          "border-status-exact-border bg-status-exact-bg text-status-exact",
        close:
          "border-status-close-border bg-status-close-bg text-status-close",
        miss: "border-status-fail-border bg-status-fail-bg text-status-fail",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
