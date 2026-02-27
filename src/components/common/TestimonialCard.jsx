import { Star, Clock, Quote } from "lucide-react"

export default function TestimonialCard({ name, time, photo, text, recipeImage }) {
    return (
        <div className="group bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-300">
            {recipeImage && (
                <div className="relative h-48 overflow-hidden">
                    <img src={recipeImage} alt="Recipe" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <div className="absolute bottom-3 left-4 flex gap-0.5">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />)}
                    </div>
                </div>
            )}
            <div className="p-6">
                <Quote className="w-7 h-7 text-green-200 mb-3" />
                <p className="text-stone-600 text-sm leading-relaxed mb-5">{text}</p>
                <div className="flex items-center gap-3">
                    <img src={photo} alt={name} className="w-10 h-10 rounded-full object-cover ring-2 ring-green-100" />
                    <div>
                        <p className="font-semibold text-sm text-gray-900">{name}</p>
                        <p className="text-xs text-stone-400 flex items-center gap-1"><Clock className="w-3 h-3" />{time}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
