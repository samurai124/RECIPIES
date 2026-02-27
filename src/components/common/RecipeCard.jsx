import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Star, Heart, Utensils } from "lucide-react"
import { Link } from "react-router-dom"

export default function RecipeCard({ title, category, time, difficulty, rating, image, to = "/recipe/avocado-toast" }) {
    return (
        <div className="group cursor-pointer">
            <Link to={to}>
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-5">
                    <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Overlay details */}
                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="flex items-center gap-2 mb-2">
                            {category && <Badge className="bg-white/90 text-gray-900 border-0 text-xs font-bold">{category}</Badge>}
                            {rating && (
                                <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md rounded-full px-2 py-0.5 text-[10px] text-white font-bold">
                                    <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" /> {rating}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Wishlist button (stop propagation to not trigger link) */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white hover:bg-white/40 h-10 w-10 rounded-full transition-all active:scale-95 z-10"
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                        }}
                    >
                        <Heart className="w-5 h-5" />
                    </Button>
                </div>
            </Link>

            <Link to={to}>
                <h3 className="text-xl font-bold mb-2 group-hover:text-green-700 transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
            </Link>
            <div className="flex items-center gap-4 text-sm text-stone-500 font-medium font-jakarta">
                {time && <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-green-600" /> {time}</span>}
                {difficulty && <span className="flex items-center gap-1.5"><Utensils className="w-4 h-4 text-green-600" /> {difficulty}</span>}
            </div>
        </div>
    )
}
