import { MapPin, Mail, Leaf } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Link } from "react-router-dom"

export default function Footer() {
    const columns = [
        {
            title: "Navigation",
            links: [
                { name: "Home", to: "/" },
                { name: "About Us", to: "/about" },
                { name: "Community", to: "/community" },
            ]
        },
        {
            title: "Explore",
            links: [
                { name: "Recipes", to: "/" },
                { name: "Kitchen Stories", to: "/community" },
                { name: "Meal Prep Tips", to: "/community" },
            ]
        },
    ]

    return (
        <footer className="bg-stone-900 text-stone-400">
            <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
                <div className="md:col-span-1">
                    <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                        <Leaf className="w-5 h-5 text-green-400" /> PureBite
                    </Link>
                    <p className="text-sm leading-relaxed">
                        Whole food recipes for real kitchens. Simple ingredients, honest flavours, and a community that has your back.
                    </p>
                </div>

                {columns.map(col => (
                    <div key={col.title}>
                        <p className="text-white font-semibold mb-4 uppercase tracking-widest text-xs">{col.title}</p>
                        <ul className="space-y-2.5 text-sm">
                            {col.links.map(l => (
                                <li key={l.name}>
                                    <Link to={l.to} className="hover:text-green-400 transition-colors">
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                <div>
                    <p className="text-white font-semibold mb-4 uppercase tracking-widest text-xs">Say hello</p>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-green-400 shrink-0" />123 Green Street</li>
                        <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-green-400 shrink-0" />hello@purebite.com</li>
                    </ul>
                </div>
            </div>

            <Separator className="bg-stone-800" />

            <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest font-bold gap-3 text-stone-500">
                <p>© 2023 PureBite Community · Made for real kitchens.</p>
                <div className="flex gap-5">
                    <a href="#" className="hover:text-green-400 transition-colors">Privacy</a>
                    <a href="#" className="hover:text-green-400 transition-colors">Terms</a>
                </div>
            </div>
        </footer>
    )
}
