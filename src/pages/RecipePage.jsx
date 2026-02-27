import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
    Clock,
    Utensils,
    Flame,
    CheckCircle2,
    ChefHat,
    ArrowRight,
    Heart,
    Share2,
    Printer,
    ChevronRight
} from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import SectionHeader from "@/components/common/SectionHeader"
import TestimonialCard from "@/components/common/TestimonialCard"

/* ─── Images ────────────────────────────────────────────────── */
const MAIN_IMG = "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=1200&q=80"
const FOOD_1 = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80"
const FOOD_2 = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80"

/* ─── Data ─────────────────────────────────────────────────── */
const ingredients = [
    { item: "Ripe Avocado", qty: "1 large, pitted and peeled" },
    { item: "Sourdough Bread", qty: "2 thick slices" },
    { item: "Fresh Eggs", qty: "2 large, free-range" },
    { item: "Microgreens & Chili", qty: "For garnish" },
]

const gear = ["Toaster / Pan", "Saucepan", "Small Bowl", "Fork"]

const steps = [
    {
        title: "Toast the Bread",
        desc: "Slice your sourdough bread into thick, hearty pieces. Toast them until they are golden brown and crispy on the edges but still slightly soft in the middle."
    },
    {
        title: "Prepare the Avocado Smash",
        desc: "Scoop the avocado into a bowl. Add a squeeze of lemon juice, salt, and pepper. Mash with a fork until chunky-smooth.",
        tip: "Don't over-mash! Leaving some chunks adds great texture."
    },
    {
        title: "The Perfect Poach",
        desc: "Bring a pot of water to a gentle simmer. Create a vortex with a spoon and gently slide the egg into the center. Cook for 3-4 minutes for a runny yolk."
    },
    {
        title: "Assembly & Garnish",
        desc: "Spread the avocado generously on the toast. Top with the poached egg. Season with chili flakes and microgreens for that professional finish."
    }
]

const testimonials = [
    {
        name: "Chef Elena", time: "2 hours ago", photo: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=80&q=80",
        recipeImage: FOOD_1,
        text: "Absolutely loved how the avocado toast turned out! Adding a bit of lime was the secret.",
    },
    {
        name: "Marcus V.", time: "5 hours ago", photo: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&q=80",
        recipeImage: FOOD_2,
        text: "My kids actually ate their veggies with this Thai Red Curry recipe! 10/10.",
    },
]

export default function RecipePage() {
    return (
        <div className="min-h-screen bg-[#FAFAF7] text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <Navbar />

            {/* ── Breadcrumbs ── */}
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-400">
                <a href="#" className="hover:text-green-700">Home</a>
                <ChevronRight className="w-3 h-3" />
                <a href="#" className="hover:text-green-700">Recipes</a>
                <ChevronRight className="w-3 h-3" />
                <span className="text-stone-900 underline decoration-green-500/30 underline-offset-4">Avocado Toast</span>
            </div>

            {/* ── Main Layout ── */}
            <main className="max-w-7xl mx-auto px-6 pt-8 pb-24 grid lg:grid-cols-12 gap-16">

                {/* ── Left Column: Content ── */}
                <div className="lg:col-span-8">
                    <div className="mb-10">
                        <div className="flex flex-wrap gap-2 mb-4">
                            <Badge className="bg-green-100 text-green-700 border-0 text-xs font-bold">Breakfast</Badge>
                            <Badge className="bg-stone-100 text-stone-500 border-0 text-xs font-bold">🌿 Vegetarian</Badge>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.1] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                            Avocado Toast & <br />Poached Egg Supreme
                        </h1>
                        <p className="text-stone-500 text-lg leading-relaxed max-w-2xl italic">
                            "A perfectly poached egg atop creamy avocado spread on artisan sourdough, finished with chili flakes and a hint of lime."
                        </p>
                    </div>

                    <div className="flex gap-8 mb-12 overflow-x-auto pb-4 no-scrollbar">
                        <div className="shrink-0">
                            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Total Time</p>
                            <p className="font-bold flex items-center gap-1.5"><Clock className="w-4 h-4 text-green-600" /> 15 MIN</p>
                        </div>
                        <Separator orientation="vertical" className="h-10 bg-stone-200" />
                        <div className="shrink-0">
                            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Difficulty</p>
                            <p className="font-bold flex items-center gap-1.5"><ChefHat className="w-4 h-4 text-green-600" /> EASY</p>
                        </div>
                        <Separator orientation="vertical" className="h-10 bg-stone-200" />
                        <div className="shrink-0">
                            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Calories</p>
                            <p className="font-bold flex items-center gap-1.5"><Flame className="w-4 h-4 text-green-600" /> 320 KCAL</p>
                        </div>
                    </div>

                    {/* Main Image */}
                    <div className="aspect-[16/9] rounded-[3rem] overflow-hidden shadow-2xl mb-12">
                        <img src={MAIN_IMG} alt="Avocado Toast" className="w-full h-full object-cover" />
                    </div>

                    {/* Ingredients & Steps */}
                    <div className="grid md:grid-cols-2 gap-12 mb-20">
                        <div>
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                                <Utensils className="w-6 h-6 text-green-700" /> Ingredients
                            </h3>
                            <ul className="space-y-4">
                                {ingredients.map(ing => (
                                    <li key={ing.item} className="pb-4 border-b border-stone-100 last:border-0 group">
                                        <p className="font-bold text-gray-900 group-hover:text-green-700 transition-colors">{ing.item}</p>
                                        <p className="text-sm text-stone-500">{ing.qty}</p>
                                    </li>
                                ))}
                            </ul>
                            <h3 className="text-base font-bold mt-8 mb-4 uppercase tracking-widest text-stone-400">Essential Gear</h3>
                            <div className="flex flex-wrap gap-2">
                                {gear.map(g => <Badge key={g} variant="outline" className="border-stone-200 rounded-full text-xs font-bold text-stone-600 px-3">{g}</Badge>)}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                                <ArrowRight className="w-6 h-6 text-green-700" /> Method
                            </h3>
                            <div className="space-y-8">
                                {steps.map((s, i) => (
                                    <div key={s.title} className="relative pl-8">
                                        <span className="absolute left-0 top-0.5 w-6 h-6 rounded-full bg-green-100 text-green-700 text-[10px] font-black flex items-center justify-center">0{i + 1}</span>
                                        <h4 className="font-bold mb-2">{s.title}</h4>
                                        <p className="text-sm text-stone-500 leading-relaxed mb-3">{s.desc}</p>
                                        {s.tip && (
                                            <div className="bg-orange-50/50 border-l-2 border-orange-200 p-3 text-xs leading-relaxed text-orange-800">
                                                <span className="font-bold uppercase tracking-widest mr-2 text-[9px]">Pro Tip:</span> {s.tip}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Right Column: Sidebar Actions ── */}
                <aside className="lg:col-span-4">
                    <div className="sticky top-24 space-y-6">
                        <div className="bg-white rounded-[2.5rem] border border-stone-100 p-8 shadow-sm">
                            <h4 className="font-bold text-xs uppercase tracking-widest text-stone-400 mb-6">Recipe Actions</h4>
                            <div className="space-y-4">
                                <Button className="w-full bg-green-700 hover:bg-green-800 text-white rounded-full py-6 font-bold text-base shadow-lg shadow-green-200 cursor-pointer">
                                    Save to Favorites
                                </Button>
                                <div className="grid grid-cols-2 gap-3">
                                    <Button variant="outline" className="rounded-full border-stone-200 h-12 gap-2 text-stone-600 cursor-pointer">
                                        <Share2 className="w-4 h-4" /> Share
                                    </Button>
                                    <Button variant="outline" className="rounded-full border-stone-200 h-12 gap-2 text-stone-600 cursor-pointer">
                                        <Printer className="w-4 h-4" /> Print
                                    </Button>
                                </div>
                            </div>
                            <Separator className="my-8 bg-stone-100" />
                            <div className="flex items-center gap-4">
                                <img src={TEAM_1} alt="Elena" className="w-12 h-12 rounded-full object-cover" />
                                <div>
                                    <p className="text-xs font-extrabold text-stone-400 uppercase tracking-widest">Recipe by</p>
                                    <p className="font-bold text-green-700">Chef Elena R.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-stone-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
                            <Flame className="absolute -bottom-10 -right-10 w-40 h-40 text-white/5" />
                            <Badge className="bg-yellow-400 text-yellow-900 border-0 mb-4 text-[10px] font-black uppercase tracking-[0.2em]">Live Challenge</Badge>
                            <h4 className="text-xl font-bold mb-4 italic" style={{ fontFamily: "'Playfair Display', serif" }}>Cooking this soon?</h4>
                            <p className="text-stone-400 text-sm leading-relaxed mb-6">Join 1,248 other participants in the <strong>October Poached Egg Challenge</strong> and win prizes!</p>
                            <Button variant="ghost" className="p-0 h-auto text-yellow-400 font-bold text-sm flex items-center gap-2 hover:bg-transparent cursor-pointer">
                                View Challenge <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </aside>
            </main>

            {/* ── Community Cooks ── */}
            <section className="bg-stone-100/50 py-24 px-6 border-t border-stone-200">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="The Feed"
                        title="Community Cooks"
                        description="Real food from real kitchens. See how others made this recipe."
                    />
                    <div className="grid md:grid-cols-2 gap-8">
                        {testimonials.map(t => <TestimonialCard key={t.name} {...t} />)}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
