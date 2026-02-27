import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Trophy,
    Flame,
    MessageSquare,
    Star,
    ChevronRight,
    BookOpen,
    Heart,
    ArrowRight,
} from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import SectionHeader from "@/components/common/SectionHeader"
import TestimonialCard from "@/components/common/TestimonialCard"

/* ─── Real Unsplash food images ─────────────────────────────── */
const HERO_BG = "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1600&q=80"
const FOOD_1 = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80" // salad
const FOOD_2 = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80" // pizza
const FOOD_3 = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80" // sushi
const EGG_IMG = "https://images.unsplash.com/photo-1607690424560-35d967d6ad7a?w=800&q=80" // poached egg
const CHEF_IMG = "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=300&q=80" // woman chef

/* ─── Data ─────────────────────────────────────────────────── */
const stats = [
    { value: "10k+", label: "Recipes shared by real cooks", icon: BookOpen },
    { value: "52k", label: "Home chefs in the community", icon: BookOpen },
    { value: "1.2m", label: "Beautiful food photos posted", icon: Heart },
    { value: "240", label: "Challenges run this year", icon: Flame },
]

const testimonials = [
    {
        name: "Chef Elena", time: "2 hours ago", photo: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=80&q=80",
        recipeImage: FOOD_1,
        text: "Absolutely loved how the avocado toast turned out! Adding a squeeze of lime right at the end — that was the whole secret nobody talks about.",
    },
    {
        name: "Marcus V.", time: "5 hours ago", photo: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&q=80",
        recipeImage: FOOD_2,
        text: "My kids actually ate their veggies with this Thai Red Curry. I've tried for years. This community figured out what I never could. 10/10.",
    },
    {
        name: "Sophie G.", time: "Yesterday", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&q=80",
        recipeImage: FOOD_3,
        text: "The meal prep thread alone has saved my Wednesdays. I used to order out every single week. No more. This place is genuinely life-changing.",
    },
]

const leaderboard = [
    { rank: 1, name: "Chef Marco", likes: "2.4k", medal: "🥇" },
    { rank: 2, name: "Lila Rose", likes: "1.9k", medal: "🥈" },
    { rank: 3, name: "Chef Tom", likes: "1.5k", medal: "🥉" },
]

const rising = [
    { name: "Julian Blue", count: 85, photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80" },
    { name: "Anna Smith", count: 62, photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80" },
    { name: "Kevin Heart", count: 48, photo: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=80&q=80" },
]

const discussions = [
    {
        title: "Best vegan substitutes for heavy cream in pasta?",
        excerpt: "I'm looking for that rich, velvety texture without dairy. Cashews? Oat milk? What actually works for a proper alfredo? I've tried coconut cream but it's too sweet...",
        tag: "🌱 Vegan", replies: 48, views: "1.2k",
        thumb: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=120&q=80",
    },
    {
        title: "Meal prep hacks for busy 9-to-5ers?",
        excerpt: "I find myself ordering takeout every Wednesday because I run out of motivation by midweek. Share your easiest Sunday prep routines — I need something that actually holds up for 4 days...",
        tag: "⏱️ Meal Prep", replies: 63, views: "2.1k",
        thumb: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=120&q=80",
    },
]

/* ─── Page ──────────────────────────────────────────────────── */
export default function CommunityHub() {
    return (
        <div className="min-h-screen bg-[#FAFAF7] text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

            <Navbar />

            {/* ── Hero ────────────────────────────────────────────── */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                {/* Background food photo */}
                <div className="absolute inset-0">
                    <img src={HERO_BG} alt="Fresh ingredients" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAF7] via-[#FAFAF7]/85 to-[#FAFAF7]/20" />
                </div>

                <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="text-green-700 text-sm font-semibold tracking-widest uppercase mb-5">🌿 A community for home cooks</p>
                        <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.05] mb-6 text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                            Cook.<br />
                            Share.<br />
                            <em className="text-green-700 not-italic">Inspire.</em>
                        </h1>
                        <p className="text-stone-500 text-lg leading-relaxed max-w-md">
                            50,000+ passionate home cooks sharing recipes, swapping tips, and reminding each other that eating well doesn't have to be complicated.
                        </p>
                    </div>

                    {/* Floating stats */}
                    <div className="hidden md:grid grid-cols-2 gap-4">
                        {stats.map((s) => (
                            <div key={s.label} className="bg-white/80 backdrop-blur rounded-2xl p-5 shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
                                <s.icon className="w-5 h-5 text-green-600 mb-3" />
                                <p className="text-4xl font-extrabold text-gray-900 leading-none mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{s.value}</p>
                                <p className="text-xs text-stone-500 leading-snug">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Community Cooks ─────────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="flex items-end justify-between mb-12">
                    <SectionHeader
                        eyebrow="Real kitchens, real people"
                        title={<>What our cooks<br />are saying lately</>}
                    />
                    <Button variant="ghost" className="hidden md:flex items-center gap-1 text-green-700 cursor-pointer text-sm mb-12">
                        See all stories <ArrowRight className="w-4 h-4" />
                    </Button>
                </div>

                <div className="grid md:grid-cols-3 gap-7">
                    {testimonials.map((t) => <TestimonialCard key={t.name} {...t} />)}
                </div>
            </section>

            {/* ── Challenge Banner ─────────────────────────────────── */}
            <section className="relative overflow-hidden bg-stone-900 text-white">
                <img src={EGG_IMG} alt="Poached egg" className="absolute inset-0 w-full h-full object-cover opacity-25" />
                <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/70 to-transparent" />

                <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <Badge className="bg-yellow-400 text-yellow-900 border-0 mb-5 text-sm font-semibold px-3 py-1">🏆 October Challenge</Badge>
                        <h2 className="text-5xl font-extrabold mb-5 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                            The Perfect<br />Poached Egg.
                        </h2>
                        <p className="text-stone-300 text-lg leading-relaxed mb-8 max-w-md">
                            Master one of cooking's most humbling techniques. Submit your best photo and win the <strong className="text-white">Golden Whisk badge</strong> plus a <strong className="text-yellow-400">$100 shop voucher.</strong>
                        </p>
                        <div className="flex gap-8 mb-10">
                            <div>
                                <p className="text-5xl font-extrabold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>14</p>
                                <p className="text-sm text-stone-400 mt-1">days left</p>
                            </div>
                            <div className="w-px bg-stone-700" />
                            <div>
                                <p className="text-5xl font-extrabold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>1,248</p>
                                <p className="text-sm text-stone-400 mt-1">cooks joined</p>
                            </div>
                        </div>
                    </div>

                    {/* Leaderboard + extras */}
                    <div className="space-y-5">
                        {/* Leaderboard */}
                        <div className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10">
                            <p className="font-semibold text-sm mb-4 flex items-center gap-2 text-stone-300 uppercase tracking-wider">
                                <Trophy className="w-4 h-4 text-yellow-400" /> Current Leaders
                            </p>
                            <div className="space-y-4">
                                {leaderboard.map(l => (
                                    <div key={l.name} className="flex items-center gap-3">
                                        <span className="text-xl">{l.medal}</span>
                                        <div className="flex-1">
                                            <p className="font-semibold text-sm">{l.name}</p>
                                        </div>
                                        <div className="flex items-center gap-1 text-stone-400 text-sm">
                                            <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                                            {l.likes}k
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Chef of Month */}
                        <div className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10 flex gap-4">
                            <img src={CHEF_IMG} alt="Chef Elena" className="w-16 h-16 rounded-2xl object-cover shrink-0" />
                            <div>
                                <Badge className="bg-yellow-400/20 text-yellow-300 border-0 text-xs mb-2">⭐ Chef of the Month</Badge>
                                <p className="font-bold text-base">Chef Elena Rodriguez</p>
                                <p className="text-stone-300 text-xs leading-relaxed italic">
                                    "Being part of PureBite has transformed how I cook."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Forum / Discussions ──────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="flex items-end justify-between mb-12">
                    <SectionHeader
                        eyebrow="💬 Forum"
                        title={<>What the community<br />is talking about</>}
                        description="Real questions, real answers. No robots."
                    />
                    <Button variant="outline" className="hidden md:flex rounded-full border-stone-300 gap-2 cursor-pointer text-sm mb-12">
                        Browse all <ChevronRight className="w-4 h-4" />
                    </Button>
                </div>

                <div className="space-y-5">
                    {discussions.map((d, i) => (
                        <div key={d.title} className="group bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex cursor-pointer">
                            <img src={d.thumb} alt={d.title} className="w-32 h-auto object-cover shrink-0 group-hover:scale-105 transition-transform duration-500" />
                            <div className="p-6 flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="text-xs font-semibold bg-green-50 text-green-700 px-3 py-1 rounded-full">{d.tag}</span>
                                    <span className="text-xs text-stone-400 flex items-center gap-1"><MessageSquare className="w-3 h-3" />{d.replies} replies</span>
                                    <span className="text-xs text-stone-400 flex items-center gap-1"><BookOpen className="w-3 h-3" />{d.views} views</span>
                                </div>
                                <h3 className="font-bold text-lg group-hover:text-green-700 transition-colors mb-2 leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>
                                    {d.title}
                                </h3>
                                <p className="text-stone-500 text-sm line-clamp-2 leading-relaxed">{d.excerpt}</p>
                            </div>
                            <div className="flex items-center pr-6">
                                <ArrowRight className="w-5 h-5 text-stone-300 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    )
}
