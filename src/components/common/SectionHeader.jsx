export default function SectionHeader({ eyebrow, title, description, center = false, light = false }) {
    return (
        <div className={`mb-12 ${center ? "text-center" : ""}`}>
            {eyebrow && (
                <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${light ? "text-green-300" : "text-green-700"}`}>
                    {eyebrow}
                </p>
            )}
            <h2
                className={`text-4xl md:text-5xl font-bold leading-tight ${light ? "text-white" : "text-gray-900"}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
            >
                {title}
            </h2>
            {description && (
                <p className={`mt-4 text-lg max-w-2xl ${center ? "mx-auto" : ""} ${light ? "text-green-100" : "text-stone-500"}`}>
                    {description}
                </p>
            )}
        </div>
    )
}
