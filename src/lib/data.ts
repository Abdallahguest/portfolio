export const profile = {
  name: "Abdoulaye Bah",
  title: "Développeur Full-Stack",
  subtitle: "Étudiant L3 Génie Logiciel · Entrepreneur halal",
  location: "Conakry, Guinée",
  email: "abdallahmarly90@gmail.com",
  github: "https://github.com/Abdallahguest",
  linkedin: "https://linkedin.com/in/abdoulaye-bah-9405872b7",
  bio: `Développeur Full-Stack spécialisé en TypeScript, React et Next.js.
Je construis des logiciels utiles, éthiques et durables — sans riba,
sans gharar, sans ghich, sans jahàla. Chaque projet est une amanah.`,
}

export const skills = [
  { category: "Frontend",    items: ["TypeScript", "React 19", "Next.js 15", "Tailwind CSS"] },
  { category: "Backend",     items: ["Node.js", "PostgreSQL", "Drizzle ORM", "Better-Auth"] },
  { category: "Outils",      items: ["Git", "GitHub Actions", "Vercel", "VS Code"] },
  { category: "Méthodes",    items: ["Clean Code", "Conventional Commits", "Agile", "SOLID"] },
]

export const projects = [
  {
    title: "Plateforme Mosquée",
    description: "Application web de gestion pour mosquées — horaires de prière, annonces, événements. Architecture halal by design.",
    stack: ["Next.js 15", "TypeScript", "PostgreSQL", "Drizzle ORM"],
    github: "https://github.com/Abdallahguest/mosquee-platform",
    demo: null,
    status: "En cours" as const,
  },
  {
    title: "React Learn",
    description: "Démonstration des fondamentaux React — composants, hooks, state management, persistance localStorage.",
    stack: ["React 19", "TypeScript", "Vite"],
    github: "https://github.com/Abdallahguest/react-learn",
    demo: "https://react-learn-nine-gamma.vercel.app/",
    status: "Terminé" as const,
  },
]

export const values = [
  { ar: "لا ربا",   fr: "Sans riba",   desc: "Aucun intérêt, aucune dette conventionnelle" },
  { ar: "لا غرر",   fr: "Sans gharar", desc: "Transparence totale sur chaque engagement" },
  { ar: "لا غش",    fr: "Sans ghich",  desc: "Pas de tromperie, pas de dark patterns" },
  { ar: "لا جهالة", fr: "Sans jahàla", desc: "Tout est documenté, rien n'est caché" },
]
