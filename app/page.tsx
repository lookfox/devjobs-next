export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">DevJobs</h1>

          <nav className="flex gap-4 text-sm">
            <a className="hover:underline" href="/">
              Início
            </a>
            <a className="hover:underline" href="/jobs">
              Vagas
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <div className="rounded-xl border p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Vagas Front-End (React / Next.js)
          </h2>
          <p className="mt-3 text-slate-600">
            Projeto Portal de vagas Front End.
    
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href="/jobs"
              className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-white font-medium hover:opacity-90"
            >
              Ver vagas
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border px-4 py-2 font-medium hover:bg-slate-50"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-5xl px-4 pb-10 text-sm text-slate-500">
        Feito com Next.js + TypeScript + Tailwind
      </footer>
    </main>
  );
}
