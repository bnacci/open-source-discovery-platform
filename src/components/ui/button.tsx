import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        default: "btn",
        outline: "btn-outline",
        ghost:
          "btn border-transparent bg-transparent text-foreground hover:bg-chip-background",
        link: "link min-h-11 border-0 bg-transparent px-2 text-sm",
      },
      size: {
        default: "",
        xs: "min-h-11 px-3 text-sm",
        sm: "min-h-11 px-3 text-sm",
        lg: "min-h-12 px-6",
        icon: "size-11 min-h-11 min-w-11 shrink-0 p-0",
        "icon-xs": "size-11 min-h-11 min-w-11 shrink-0 p-0",
        "icon-sm": "size-11 min-h-11 min-w-11 shrink-0 p-0",
        "icon-lg": "size-12 min-h-12 min-w-12 shrink-0 p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-size={size ?? "default"}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
