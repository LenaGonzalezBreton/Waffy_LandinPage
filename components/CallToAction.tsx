'use client';

import { useState } from 'react';
import WaitlistModal from './WaitlistModal';

export default function CallToAction() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <section className="py-24 px-6">
                <div className="max-w-5xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Intéressé par le projet Waffy ? 🐾
                        </h2>
                        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                            Inscrivez-vous à la liste d'attente pour être parmi les premiers informés du lancement de Waffy.
                        </p>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-highlight text-primary hover:bg-white text-xl px-10 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg"
                        >
                            Être notifié du lancement
                        </button>
                    </div>

                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 -mt-20 -ml-20 w-80 h-80 bg-accent rounded-full opacity-20 blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 -mb-20 -mr-20 w-80 h-80 bg-secondary rounded-full opacity-20 blur-3xl"></div>
                </div>
            </section>

            <WaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
