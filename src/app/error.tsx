"use client";

import { useEffect } from "react";
import { Button as SharedButton } from "@/components/shared/Button";
import { route } from "@/routes.generated";

// Only a fixed message is shown: the error itself may contain details
// that visitors shouldn't see.
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Something went wrong</h1>
        <p>This page couldn&apos;t be loaded. Please try again.</p>
      </div>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <SharedButton type="button" onClick={() => retry()}>
          Try again
        </SharedButton>
        <SharedButton isLink href={route("home")} variant="outline">
          Go to the home page
        </SharedButton>
      </div>
    </div>
  );
}
