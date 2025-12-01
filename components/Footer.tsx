import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-primary text-white pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-1 md:col-span-1">
                    <div className="text-3xl font-bold tracking-tighter mb-2 flex items-center gap-2">
                        <span>🐾</span>
                        <span className="text-highlight">Waffy</span>
                    </div>
                    <p className="text-blue-100 mb-6">
                        Le compagnon digital de votre chien.
                    </p>
                    <div className="flex space-x-4">
                        {/* Social icons */}
                        <a
                            href="#"
                            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors cursor-pointer backdrop-blur-sm border border-white/20"
                            aria-label="Twitter"
                        >
                            <span className="text-xl">𝕏</span>
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors cursor-pointer backdrop-blur-sm border border-white/20"
                            aria-label="Instagram"
                        >
                            <span className="text-xl">📷</span>
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors cursor-pointer backdrop-blur-sm border border-white/20"
                            aria-label="Facebook"
                        >
                            <span className="text-xl">f</span>
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-highlight mb-6">Fonctionnalités</h4>
                    <ul className="space-y-4 text-blue-100">
                        <li><Link href="#features" className="hover:text-highlight transition-colors">Dossier Santé</Link></li>
                        <li><Link href="#features" className="hover:text-highlight transition-colors">Scan d'Ordonnances</Link></li>
                        <li><Link href="#features" className="hover:text-highlight transition-colors">Rappels</Link></li>
                        <li><Link href="#features" className="hover:text-highlight transition-colors">Social</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-highlight mb-6">Projet</h4>
                    <ul className="space-y-4 text-blue-100">
                        <li><Link href="#" className="hover:text-highlight transition-colors">À propos</Link></li>
                        <li><Link href="#" className="hover:text-highlight transition-colors">Blog</Link></li>
                        <li><Link href="#" className="hover:text-highlight transition-colors">Contact</Link></li>
                        <li><Link href="#" className="hover:text-highlight transition-colors">FAQ</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-highlight mb-6">Légal</h4>
                    <ul className="space-y-4 text-blue-100">
                        <li><Link href="#" className="hover:text-highlight transition-colors">Confidentialité</Link></li>
                        <li><Link href="#" className="hover:text-highlight transition-colors">CGU</Link></li>
                        <li><Link href="#" className="hover:text-highlight transition-colors">Mentions légales</Link></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto pt-8 border-t border-white/20 text-center text-blue-200 text-sm">
                © {new Date().getFullYear()} Waffy. Fait avec ❤️ pour nos amis à quatre pattes.
            </div>
        </footer>
    );
}
