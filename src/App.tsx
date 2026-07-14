import { Route, Routes } from "react-router-dom"
import { MainLayout } from "@/components/layout/main-layout"
import { HomePage } from "@/pages/home"
import { SearchPage } from "@/pages/search"
import { RestaurantDetailsPage } from "@/pages/restaurant-details"
import { NotFoundPage } from "@/pages/not-found"

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="restaurants/:id" element={<RestaurantDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
