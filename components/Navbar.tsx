'use client';

import Link from 'next/link';
import { useState } from 'react';
import WaitlistModal from './WaitlistModal';

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <nav className="flex items-center justify-between px-6 py-4 bg-primary text-white">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <span className="text-3xl">🐾</span>
          <span className="text-highlight">Waffy</span>
        </div>
        <div className="hidden md:flex space-x-8 font-medium">
          <Link href="#features" className="hover:text-highlight transition-colors">
            Fonctionnalités
          </Link>
          <Link href="#testimonials" className="hover:text-highlight transition-colors">
            Témoignages
          </Link>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-accent hover:bg-opacity-90 text-white px-5 py-2 rounded-full font-bold transition-all transform hover:scale-105"
        >
          Liste d'attente
        </button>
      </nav>

      <WaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
