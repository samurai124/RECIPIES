import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import SectionHeader from "@/components/common/SectionHeader"
import { Leaf, Target, Users, ShieldCheck, Clock, Utensils } from "lucide-react"

/* ─── Images ────────────────────────────────────────────────── */
const STORY_IMG = "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&q=80"
const TEAM_1 = "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&q=80" // Elena
const TEAM_2 = "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&q=80" // Marcus
const TEAM_3 = "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" // Sarah
const TEAM_4 = "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&q=80" // David

/* ─── Data ─────────────────────────────────────────────────── */
const philosophy = [
    {
        title: "Natural Ingredients",
        desc: "We prioritize whole, unprocessed foods that grow in the ground, not in a lab.",
        icon: Leaf
    },
    {
        title: "Simple Methods",
        desc: "Our recipes use techniques that any home cook can master without professional gear.",
        icon: Utensils
    },
    {
        title: "Community First",
        desc: "We listen to our users, constantly refining our approach based on real feedback.",
        icon: Users
    },
]

const team = [
    { name: "Elena Rodriguez", role: "Head of Culinary", desc: "Elena brings 15 years of Michelin-star experience to our healthy, home-cooked philosophy.", photo: TEAM_1 },
    { name: "Marcus Chen", role: "Nutrition Specialist", desc: "A registered dietitian who ensures every meal is macro-balanced and nutrient-dense.", photo: TEAM_2 },
    { name: "Sarah Jenkins", role: "Recipe Developer", desc: "Sarah specializes in 15-minute meals for the modern family on the go.", photo: TEAM_3 },
    { name: "David Miller", role: "Pastry Expert", desc: "David proves that 'healthy' and 'dessert' can belong in the same sentence.", photo: TEAM_4 },
]

export default function AboutUs() {
    return (
        <div className="min-h-screen bg-[#FAFAF7] text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <Navbar />

            {/* ── Hero ────────────────────────────────────────────── */}
            <section className="relative pt-24 pb-32 px-6">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <Badge className="bg-green-100 text-green-700 border-0 mb-6 px-4 py-1 text-sm font-semibold uppercase tracking-widest">Est. 2018</Badge>
                        <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.05] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                            Healthy Eating, <br />
                            <span className="text-green-700 italic">Simplified.</span>
                        </h1>
                        <p className="text-stone-500 text-xl leading-relaxed max-w-lg mb-10">
                            We believe that eating well shouldn't be a chore. PureBite was founded to strip away the complexity of nutrition and bring the joy of cooking back to your kitchen.
                        </p>
                        <div className="flex items-center gap-6">
                            <div className="text-center">
                                <p className="text-4xl font-extrabold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>5y+</p>
                                <p className="text-sm text-stone-400 font-bold uppercase tracking-widest">Experience</p>
                            </div>
                            <Separator orientation="vertical" className="h-12 bg-stone-200" />
                            <div className="text-center">
                                <p className="text-4xl font-extrabold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>10k+</p>
                                <p className="text-sm text-stone-400 font-bold uppercase tracking-widest">Recipes</p>
                            </div>
                            <Separator orientation="vertical" className="h-12 bg-stone-200" />
                            <div className="text-center">
                                <p className="text-4xl font-extrabold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>52k</p>
                                <p className="text-sm text-stone-400 font-bold uppercase tracking-widest">Cooks</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                            <img src={STORY_IMG} alt="Cozy kitchen" className="w-full h-full object-cover" />
                        </div>
                        {/* Decorative background shapes */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-green-100 rounded-full blur-3xl -z-0 opacity-50" />
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-stone-200 rounded-full blur-3xl -z-0 opacity-50" />
                    </div>
                </div>
            </section>

            {/* ── Story ───────────────────────────────────────────── */}
            <section className="bg-stone-900 text-white py-24 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Our Story"
                        title="It started in a small apartment kitchen."
                        description="PureBite was born from a simple frustration: why are healthy recipes always so complicated? Our founders spent months experimenting with traditional ingredients to find the perfect balance between nutritional density and effortless preparation."
                        light={true}
                    />

                    <div className="grid md:grid-cols-2 gap-16 mt-20">
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[2.5rem] p-12 hover:bg-white/10 transition-colors">
                            <ShieldCheck className="w-12 h-12 text-green-400 mb-6" />
                            <h3 className="text-3xl font-bold mb-6 italic" style={{ fontFamily: "'Playfair Display', serif" }}>Rigorous testing, <br />delicious results.</h3>
                            <p className="text-stone-400 text-lg leading-relaxed">
                                Every single recipe on PureBite undergoes a 7-step testing process. We don't just care about the taste; we care about how the food makes you feel two hours later.
                                Our team of nutritionists and chefs work side-by-side to ensure that every "PureBite" is as healthy as it is flavorful.
                            </p>
                        </div>
                        <div className="space-y-12 py-12">
                            <h3 className="text-3xl font-bold italic" style={{ fontFamily: "'Playfair Display', serif" }}>The PureBite Philosophy</h3>
                            <div className="space-y-8">
                                {philosophy.map(p => (
                                    <div key={p.title} className="flex gap-6">
                                        <div className="w-12 h-12 rounded-full bg-green-400/20 flex items-center justify-center shrink-0">
                                            <p.icon className="w-6 h-6 text-green-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold mb-2">{p.title}</h4>
                                            <p className="text-stone-400 leading-relaxed">{p.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Team ────────────────────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-6 py-24 text-center">
                <SectionHeader
                    eyebrow="The Minds Behind The Food"
                    title="Meet the Chefs"
                    center={true}
                />
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map(member => (
                        <div key={member.name} className="group cursor-pointer">
                            <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 filter grayscale group-hover:grayscale-0 transition-all duration-500 shadow-sm group-hover:shadow-2xl">
                                <img src={member.photo} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <h4 className="text-xl font-bold leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>{member.name}</h4>
                            <p className="text-xs text-green-700 font-extrabold uppercase tracking-widest mt-1 mb-3">{member.role}</p>
                            <p className="text-sm text-stone-500 leading-relaxed max-w-[200px] mx-auto opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                                {member.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    )
}
