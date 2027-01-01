import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Search } from "lucide-react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

/**
 * Tests the shared Button component across native buttons and navigation links.
 * Covers visual variants, sizing, form behaviour, accessibility and DOM attributes.
 */
describe("Button", () => {
  /* Verify the default visual variant, size and native button type. */
  it("renders a primary button with the default size", () => {
    render(<Button>Apply filters</Button>);

    const button = screen.getByRole("button", { name: "Apply filters" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveAttribute("data-size", "default");
    expect(button).toHaveClass("btn");
    expect(button).not.toHaveClass("btn-outline");
  });

  /* Ensure custom utility classes are preserved alongside the selected variant. */
  it("keeps custom classes alongside the outline variant", () => {
    render(
      <Button variant="outline" className="w-full px-8">
        Reset filters
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Reset filters" });
    expect(button).toHaveClass("btn-outline", "w-full", "px-8");
    expect(button).not.toHaveClass("btn");
  });

  /* Prevent unintended form submissions whilst supporting explicit submit buttons. */
  it("only submits the form when explicitly given a submit button", async () => {
    const user = userEvent.setup();

    /* Prevent default browser behaviour whilst tracking form submissions. */
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
    });

    render(
      <form onSubmit={onSubmit}>
        <Button>Preview</Button>
        <Button type="submit">Submit project</Button>
      </form>,
    );

    /* A standard button should leave the form untouched. */
    await user.click(screen.getByRole("button", { name: "Preview" }));
    expect(onSubmit).not.toHaveBeenCalled();

    /* An explicit submit button should trigger a single form submission. */
    await user.click(screen.getByRole("button", { name: "Submit project" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  /* Ensure disabled buttons prevent interaction and suppress click handlers. */
  it("ignores clicks on a disabled button", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Apply filters
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Apply filters" });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  /* Verify that icon-only buttons remain accessible to keyboard users. */
  it("supports keyboard activation and an accessible name for icon-only buttons", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button size="icon" aria-label="Search projects" onClick={onClick}>
        <Search aria-hidden="true" />
      </Button>,
    );

    /* Locate the button by its accessible name whilst ignoring the decorative icon. */
    const button = screen.getByRole("button", { name: "Search projects" });

    /* Confirm that keyboard navigation moves focus to the button. */
    await user.tab();
    expect(button).toHaveFocus();

    /* Pressing Enter should activate the button exactly once. */
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  /* Preserve native link semantics whilst retaining the shared button styling. */
  it("renders a navigation link with the requested destination and classes", () => {
    render(
      <Button isLink href="/projects" variant="outline" className="w-full">
        Browse projects
      </Button>,
    );

    const link = screen.getByRole("link", { name: "Browse projects" });
    expect(link).toHaveAttribute("href", "/projects");
    expect(link).toHaveClass("btn-outline", "w-full");

    /* Ensure navigation links do not inherit native button behaviour. */
    expect(link).not.toHaveAttribute("type");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  /* Test every supported size against both native buttons and navigation links. */
  it.each([
    "xs",
    "sm",
    "default",
    "lg",
    "icon-xs",
    "icon-sm",
    "icon",
    "icon-lg",
  ] as const)("applies the %s size to both buttons and links", (size) => {
    /* Render representative content for text and icon-only controls. */
    const iconOnly = size.startsWith("icon");
    render(
      <>
        <Button size={size} aria-label="Search">
          {iconOnly ? <Search aria-hidden="true" /> : "Search"}
        </Button>
        <Button
          isLink
          href="/projects"
          size={size}
          aria-label="Browse projects"
        >
          {iconOnly ? <Search aria-hidden="true" /> : "Browse projects"}
        </Button>
      </>,
    );

    /* Apply the same sizing and DOM attribute checks to both element types. */
    for (const control of [
      screen.getByRole("button"),
      screen.getByRole("link"),
    ]) {
      /* Expose the selected size through the styling attribute. */
      expect(control).toHaveAttribute("data-size", size);

      /* Prevent internal component properties from leaking into the DOM. */
      expect(control).not.toHaveAttribute("size");
      expect(control).not.toHaveAttribute("islink");
    }
  });
});
