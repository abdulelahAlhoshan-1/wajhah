import type { ReactNode } from "react"
import { BrowserRouter } from "react-router-dom"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"

interface AppProvidersProps {
  children: ReactNode
}

/**
 * Centralizes all top-level providers (theme, routing, tooltips, toasts)
 * so `main.tsx` stays declarative and new providers have a single home.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider defaultTheme="system" storageKey="wajhah-ui-theme">
      <BrowserRouter>
        <TooltipProvider delayDuration={200}>
          {children}
          <Toaster richColors position="top-center" />
        </TooltipProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
