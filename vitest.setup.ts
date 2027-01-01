import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

if (!("IntersectionObserver" in globalThis)) {
  class IntersectionObserverMock implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = "0px";
    readonly thresholds = [0];

    constructor(
      private readonly callback: IntersectionObserverCallback,
      public readonly options?: IntersectionObserverInit,
    ) {}

    disconnect() {}
    observe(target: Element) {
      // Unit tests assert rendered content; scrolling is covered by browser checks.
      this.callback(
        [{ isIntersecting: false, target } as IntersectionObserverEntry],
        this,
      );
    }
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
    unobserve() {}
  }

  globalThis.IntersectionObserver = IntersectionObserverMock;
}

afterEach(() => {
  cleanup();
});
