import { Leaf, Search } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

export default function Navbar() {
    const location = useLocation()

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Recipes", path: "/#recipes" }, // Can jump to a section
        { name: "Community", path: "/community" },
        { name: "About Us", path: "/about" },
    ]

    return (
        <header className="sticky top-0 z-50 bg-[#FAFAF7]/90 backdrop-blur-md border-b border-stone-200">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 font-bold text-xl text-green-700" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <Leaf className="w-5 h-5" /> PureBite
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`transition-colors hover:text-green-700 ${isActive ? "text-green-700 font-semibold" : "text-stone-500"}`}
                            >
                                {link.name}
                            </Link>
                        )
                    })}
                </nav>

                {/* Search */}
                <div className="flex items-center gap-3">
                    <div className="hidden sm:flex items-center gap-2 bg-stone-100 rounded-full px-4 py-2 text-sm text-stone-400 cursor-pointer hover:bg-stone-200 transition-colors">
                        <Search className="w-4 h-4" /> Search recipes…
                    </div>
                </div>
            </div>
        </header>
    )
}
