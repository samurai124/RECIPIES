import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Utensils } from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import RecipeCard from "@/components/common/RecipeCard"

/* ─── Recipe Data ─────────────────────────────────────────── */
const trendingRecipes = [
    {
        title: "Avocado Toast & Poached Egg Supreme",
        category: "Breakfast",
        time: "15 min",
        difficulty: "Easy",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80",
    },
    {
        title: "Spicy Thai Red Chicken Curry",
        category: "Dinner",
        time: "40 min",
        difficulty: "Medium",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80",
    },
    {
        title: "Fresh Summer Berry Fruit Salad",
        category: "Side Dish",
        time: "10 min",
        difficulty: "Easy",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
    },
    {
        title: "Grilled Sirloin Steak with Herbs",
        category: "Main Course",
        time: "25 min",
        difficulty: "Medium",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    },
    {
        title: "Rustic Tomato Basil Pasta",
        category: "Dinner",
        time: "20 min",
        difficulty: "Easy",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=800&q=80",
    },
    {
        title: "Decadent Dark Chocolate Cake",
        category: "Dessert",
        time: "55 min",
        difficulty: "Hard",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    },
]

const quickHealthRecipes = [
    {
        title: "Roasted Lemon Garlic Asparagus",
        time: "12 min",
        image: "https://images.unsplash.com/photo-1515471204579-f16326454c5a?w=400&q=80",
    },
    {
        title: "Spinach Strawberry Salad",
        time: "8 min",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
    },
    {
        title: "Creamy Ginger Carrot Soup",
        time: "30 min",
        image: "https://images.unsplash.com/photo-1547592110-803653ef82bc?w=400&q=80",
    },
    {
        title: "Creamy Spring Pea Risotto",
        time: "35 min",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80",
    },
    {
        title: "Ultimate Green Power Bowl",
        time: "15 min",
        image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=400&q=80",
    },
]

/* ─── Page ──────────────────────────────────────────────────── */
export default function HomeScreen() {
    return (
        <div className="min-h-screen bg-[#FAFAF7] text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <Navbar />

            {/* ── Hero ────────────────────────────────────────────── */}
            <section className="relative px-6 py-20 bg-green-700 text-white overflow-hidden">
                {/* Subtle background pattern/image */}
                <div className="absolute inset-0 opacity-10">
                    <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600&q=80" alt="Kitchen" className="w-full h-full object-cover" />
                </div>

                <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center">
                    <Badge className="bg-white/20 text-white border-0 px-4 py-1 mb-6 text-sm">✨ Pure & Simple Cooking</Badge>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-8 max-w-4xl leading-[1.1]" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Delicious Recipes For The <br /> <span className="italic text-green-200">Modern Kitchen.</span>
                    </h1>
                    <p className="text-green-100 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
                        Discover thousands of hand-crafted recipes, cooking tips, and meal prep guides that make healthy living effortless and delicious.
                    </p>
                    <div className="flex gap-4">
                        <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 rounded-full px-8 font-bold shadow-xl shadow-black/10 transition-transform active:scale-95">
                            Explore Recipes
                        </Button>
                        <Button size="lg" variant="ghost" className="text-white hover:bg-white/10 rounded-full px-8 border border-white/30 backdrop-blur-sm">
                            <Play className="w-4 h-4 mr-2 fill-current" /> Watch Tutorials
                        </Button>
                    </div>
                </div>
            </section>

            {/* ── Trending This Week ──────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <p className="text-sm font-semibold text-green-700 uppercase tracking-widest mb-3">What's Hot</p>
                        <h2 className="text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Trending This Week</h2>
                    </div>
                    <Button variant="ghost" className="hidden md:flex items-center gap-1 text-green-700 group hover:bg-green-50 rounded-full py-2 px-4 transition-all">
                        Browse all trending <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {trendingRecipes.map((recipe) => (
                        <RecipeCard key={recipe.title} {...recipe} />
                    ))}
                </div>
            </section>

            {/* ── Quick & Healthy ─────────────────────────────────── */}
            <section className="bg-stone-100/50 py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-12">
                        <p className="text-sm font-semibold text-green-700 uppercase tracking-widest mb-3 inline-block border-b-2 border-green-700/20 pb-1">Under 30 Minutes</p>
                        <h2 className="text-4xl font-bold mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>Quick & Healthy</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {quickHealthRecipes.map((recipe) => (
                            <div key={recipe.title} className="group cursor-pointer text-center">
                                <div className="aspect-square rounded-full overflow-hidden mb-4 border-4 border-white shadow-sm ring-1 ring-stone-200 transition-all duration-300 group-hover:shadow-lg group-hover:ring-green-400 group-hover:-translate-y-1">
                                    <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                </div>
                                <h4 className="text-sm font-bold group-hover:text-green-700 transition-colors px-2 leading-tight">{recipe.title}</h4>
                                <p className="text-[11px] text-stone-400 font-bold mt-1 uppercase tracking-wider">{recipe.time}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Newsletter Section ── */}
            <section className="max-w-5xl mx-auto px-6 py-24 text-center">
                <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-xl shadow-stone-200/50 border border-stone-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 transform rotate-12 opacity-5 scale-150">
                        <Utensils className="w-40 h-40 text-green-700" />
                    </div>
                    <p className="text-green-700 text-sm font-extrabold uppercase tracking-widest mb-6">Weekly Inspiration</p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 italic" style={{ fontFamily: "'Playfair Display', serif" }}>Get new recipes delivered<br />to your inbox.</h2>
                    <p className="text-stone-500 max-w-lg mx-auto mb-10 text-lg">Join our newsletter to receive curated recipe collections, seasonal tips, and exclusive cooking hacks.</p>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 px-6 py-4 rounded-full bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all text-sm"
                        />
                        <Button className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-4 font-bold h-auto shadow-lg shadow-green-200 transition-transform active:scale-95">Subscribe</Button>
                    </div>
                    <p className="text-[10px] text-stone-400 mt-6 uppercase tracking-widest font-bold">No spawn. Only deliciousness. Guaranteed.</p>
                </div>
            </section>

            <Footer />
        </div>
    )
}
