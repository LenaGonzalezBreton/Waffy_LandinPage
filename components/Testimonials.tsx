export default function Testimonials() {
    const testimonials = [
        {
            quote: "Waffy m'a sauvé la vie ! Je n'oublie plus jamais les médicaments de Rex. La notification pour son traitement contre l'arthrite est parfaite.",
            author: "Marie Dubois",
            role: "Propriétaire d'un Golden Retriever",
            avatar: "MD"
        },
        {
            quote: "Pouvoir partager le dossier santé de Luna avec ma famille est génial. Mon père peut voir ses vaccins même s'il habite loin.",
            author: "Thomas Martin",
            role: "Papa de Luna, Border Collie",
            avatar: "TM"
        },
        {
            quote: "Le scan d'ordonnance est magique ! Plus besoin de tout noter à la main. L'app comprend tout toute seule.",
            author: "Sophie Lefevre",
            role: "Maman de 2 Beagles",
            avatar: "SL"
        }
    ];

    return (
        <section id="testimonials" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-center text-primary text-4xl md:text-5xl font-bold mb-4">Ils adorent Waffy ❤️</h2>
                <p className="text-center text-gray-600 text-xl mb-16 max-w-2xl mx-auto">
                    Rejoignez des milliers de propriétaires qui prennent soin de leur chien avec Waffy
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 relative hover:shadow-xl transition-shadow">
                            <div className="text-accent text-6xl absolute top-4 left-6 opacity-20 font-serif">"</div>
                            <p className="text-gray-700 text-lg mb-8 relative z-10 italic leading-relaxed">{testimonial.quote}</p>
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                                    {testimonial.avatar}
                                </div>
                                <div>
                                    <h4 className="font-bold text-primary">{testimonial.author}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
