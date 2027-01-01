import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      defaultTheme="system"
      enableColorScheme
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
