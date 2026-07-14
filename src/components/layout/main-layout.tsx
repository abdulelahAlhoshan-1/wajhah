import { Outlet, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export function MainLayout() {
  const { pathname } = useLocation()

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <Header />
      {/* Keyed by pathname so every navigation fades/slides the new page
          in — a light, app-wide page transition without the fragility
          of trying to freeze `Outlet`'s content for a true exit crossfade. */}
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="flex-1"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  )
}
