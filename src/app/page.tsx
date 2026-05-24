import { profile, skills, projects, values } from "@/lib/data"

export default function HomePage() {
  return (
    <main className="min-h-screen">

      {/* ── HERO ── */}
      <section className="max-w-2xl mx-auto px-6 pt-24 pb-16">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-sm px-3 py-1 rounded-full font-medium mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Disponible pour des missions freelance
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            {profile.name}
          </h1>
          <p className="text-xl text-gray-600 mb-2">{profile.title}</p>
          <p className="text-sm text-gray-500">{profile.subtitle}</p>
        </div>

        <p className="text-gray-700 leading-relaxed mb-8 whitespace-pre-line">
          {profile.bio}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="bg-green-700 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-800 transition-colors"
          >
            Me contacter
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            GitHub →
          </a>
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              LinkedIn →
            </a>
          )}
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-6 space-y-16 pb-24">

        {/* ── VALEURS ── */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
            Principes fondateurs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {values.map((value: typeof values[number]) => (
              <div
                key={value.fr}
                className="border border-gray-200 rounded-xl p-4 hover:border-green-300 hover:bg-green-50 transition-all"
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg font-bold text-green-700 font-mono">
                    {value.ar}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {value.fr}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── COMPÉTENCES ── */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
            Compétences
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((group: typeof skills[number]) => (
              <div key={group.category}>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill: string) => (
                    <span
                      key={skill}
                      className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── PROJETS ── */}
        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
            Projets
          </h2>
          <div className="flex flex-col gap-4">
            {projects.map((project: typeof projects[number]) => (
              <div
                key={project.title}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">{project.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    project.status === "Terminé"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}>
                    {project.status}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech: string) => (
                    <span
                      key={tech}
                      className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Code source →
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-green-700 hover:text-green-800 transition-colors font-medium"
                    >
                      Démo live →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="border-t border-gray-100 pt-12">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Contact
          </h2>
          <p className="text-gray-700 mb-6">
            Vous avez un projet à développer ? Une mission freelance ?
            Contactez-moi directement.
          </p>
          <div className="flex flex-col gap-2 text-sm text-gray-600">
            <span>📧 {profile.email}</span>
            <span>📍 {profile.location}</span>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="border-t border-gray-100 pt-8 flex items-center justify-between text-xs text-gray-400">
          <span>© 2026 {profile.name}</span>
          <span>Construit avec Next.js + Tailwind</span>
        </footer>

      </div>
    </main>
  )
}
