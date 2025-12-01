# 🐾 Waffy - Landing Page

Landing page pour **Waffy**, l'application de santé, éducation et social pour chiens.

## 📖 À propos

Waffy est une application complète qui combine :
- **Dossier Santé** : carnet de santé numérique avec vérification de puce, vaccins, pathologies, allergies et export PDF
- **Scan d'Ordonnances IA** : OCR automatique pour extraire médicaments et posologies
- **Rappels Intelligents** : notifications automatiques pour les traitements et vaccins
- **Social & Partage** : partage du dossier santé avec la famille via QR code
- **Éducation Gamifiée** : roadmap d'apprentissage adaptée à l'âge, missions quotidiennes et badges

## 🚀 Démarrage rapide

### Installation

```bash
npm install
```

### Lancement en mode développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) pour voir la landing page.

### Build de production

```bash
npm run build
npm start
```

## 🎨 Palette de couleurs

- **Primary Dark** : `#003C5A`
- **Accent Pink** : `#FF0066`
- **Soft Pink** : `#FFA4C8`
- **Light Green** : `#CDFFC6`

## 🛠 Stack technique

- **Framework** : [Next.js 16](https://nextjs.org/) avec React 19
- **Styling** : Tailwind CSS v4
- **Langage** : TypeScript
- **Fonts** : Geist Sans & Geist Mono

## 📁 Structure du projet

```
├── app/
│   ├── page.tsx           # Page principale
│   ├── layout.tsx         # Layout global
│   └── globals.css        # Styles globaux + config Tailwind
├── components/
│   ├── Navbar.tsx         # Barre de navigation
│   ├── Hero.tsx           # Section hero
│   ├── Features.tsx       # Section fonctionnalités
│   ├── FeatureCard.tsx    # Carte de fonctionnalité
│   ├── Testimonials.tsx   # Section témoignages
│   ├── CallToAction.tsx   # Section CTA
│   └── Footer.tsx         # Pied de page
└── public/                # Assets statiques
```

## 📝 Licence

Ce projet est privé et propriétaire.

---

**Waffy** - Le compagnon digital de votre chien 🐾
