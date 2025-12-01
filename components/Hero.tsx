'use client';

import { useState } from 'react';
import WaitlistModal from './WaitlistModal';

export default function Hero() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const scrollToFeatures = () => {
        const featuresSection = document.getElementById('features');
        featuresSection?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <section className="relative bg-primary text-white overflow-hidden pt-20 pb-32 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-10 md:mb-0 z-10">
                        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                            Le compagnon digital de votre chien <span className="text-highlight">🐾</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-lg">
                            Suivez la santé de votre chien, gérez ses traitements et partagez ses progrès avec votre communauté.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="bg-accent hover:bg-opacity-90 text-white text-lg px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-accent/20"
                            >
                                Rejoindre la liste d'attente
                            </button>
                            <button
                                onClick={scrollToFeatures}
                                className="bg-transparent border-2 border-highlight text-highlight hover:bg-highlight hover:text-primary text-lg px-8 py-4 rounded-full font-bold transition-all"
                            >
                                Découvrir le projet
                            </button>
                        </div>
                    </div>
                    <div className="md:w-1/2 relative">
                        {/* Dog health app mockup */}
                        <div className="relative w-full aspect-square max-w-md mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-tr from-accent to-secondary rounded-full opacity-20 blur-3xl animate-pulse"></div>
                            <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                {/* App mockup header */}
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-16 h-16 rounded-full bg-highlight flex items-center justify-center text-4xl">
                                        🐕
                                    </div>
                                    <div>
                                        <div className="h-3 w-24 bg-white/30 rounded mb-2"></div>
                                        <div className="h-2 w-16 bg-white/20 rounded"></div>
                                    </div>
                                </div>

                                {/* Health stats */}
                                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4">
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-sm font-semibold">Dossier Santé</span>
                                        <span className="text-2xl">💊</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-2 w-full bg-highlight/50 rounded"></div>
                                        <div className="h-2 w-3/4 bg-secondary/50 rounded"></div>
                                    </div>
                                </div>

                                {/* Action buttons */}
                                <div className="flex gap-2">
                                    <div className="flex-1 h-12 rounded-xl bg-accent/80 flex items-center justify-center text-sm font-bold">
                                        Scanner
                                    </div>
                                    <div className="flex-1 h-12 rounded-xl bg-secondary/80 flex items-center justify-center text-sm font-bold">
                                        Rappels
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-accent rounded-full opacity-10 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-highlight rounded-full opacity-10 blur-3xl"></div>
            </section>

            <WaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
