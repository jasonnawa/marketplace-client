import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Outlet } from "react-router-dom"

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 p-6">
        <Outlet /> 
      </main>
      <Footer />
    </div>
  )
}
