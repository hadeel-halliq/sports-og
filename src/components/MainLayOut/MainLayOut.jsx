import ScrollToTop from "../layout/ScrollToTop"
import Header from "../layout/Header"
import Footer from "../layout/Footer"
import { Outlet } from "react-router-dom"

export default function MainLayOut() {
    return (
        <div className="min-h-screen flex flex-col">
            <ScrollToTop />
            <Header />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}