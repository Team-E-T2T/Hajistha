import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100 font-sans">
      <main className="relative flex min-h-screen w-full max-w-4xl flex-col gap-10 p-8 sm:p-12">
        <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-500 opacity-20" />
        <header className="flex flex-col items-center gap-3 rounded-3xl bg-white/80 p-8 shadow-lg backdrop-blur-md sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <h1 className="text-4xl font-bold text-slate-900">Hajistha</h1>
            <p className="mt-1 text-lg font-medium text-slate-700">
              Open University of Sri Lanka
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-slate-900/10 px-6 py-4">
            <span className="text-sm font-semibold text-slate-700">Preferred Tech Stack</span>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                Frontend: React + Next.js
              </span>
              <span className="rounded-full bg-emerald-600 px-4 py-1 text-xs font-semibold text-white">
                Backend: Node.js + Python
              </span>
              <span className="rounded-full bg-amber-500 px-4 py-1 text-xs font-semibold text-slate-900">
                Project Mgmt: Agile + Git
              </span>
            </div>
          </div>
        </header>

        <section className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl bg-white/80 p-8 shadow-lg backdrop-blur-md">
            <h2 className="text-2xl font-semibold text-slate-900">Technologies Involved</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-sky-500" />
                <span>
                  <strong>Frontend:</strong> React, Next.js
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                <span>
                  <strong>Backend:</strong> Node.js, Python
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                <span>
                  <strong>Databases:</strong> MongoDB
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-purple-500" />
                <span>
                  <strong>Tools:</strong> Git, Postman
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white/80 p-8 shadow-lg backdrop-blur-md">
            <h2 className="text-2xl font-semibold text-slate-900">Getting Started</h2>
            <p className="mt-4 text-slate-700">
              This is a Next.js project scaffolded with the new App Router. Use this page as your starting point to build a colourful portfolio, dashboard, or project showcase.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                className="rounded-full bg-indigo-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Next.js Documentation
              </a>
              <a
                className="rounded-full bg-emerald-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-700"
                href="https://tailwindcss.com/docs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tailwind CSS Docs
              </a>
            </div>
          </div>
        </section>

        <footer className="flex flex-col items-center justify-center gap-2 rounded-3xl bg-white/50 p-6 text-center text-sm text-slate-600 shadow-inner">
          <p className="font-medium">Built with ❤️ using Next.js + Tailwind CSS</p>
          <p className="text-xs">Update <code className="rounded bg-slate-100 px-1 py-0.5">app/page.tsx</code> to customize this page.</p>
        </footer>
      </main>
    </div>
  );
}
