import type { Metadata } from "next";

type Job = {
  id: string;
  title: string;
  company: string;
  level: "Júnior" | "Pleno" | "Sênior";
  location: "Remoto" | "Híbrido" | "Presencial";
};

const jobs: Job[] = [
  {
    id: "nextjs-01",
    title: "Dev Front-End (Next.js)",
    company: "Startup X",
    level: "Pleno",
    location: "Remoto",
  },
  {
    id: "react-02",
    title: "Dev React",
    company: "Tech Corp",
    level: "Júnior",
    location: "Híbrido",
  },
  {
    id: "frontend-03",
    title: "Front-End Engineer",
    company: "NerdsAndGeeks (Lab)",
    level: "Sênior",
    location: "Presencial",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return {
      title: "Vaga não encontrada | DevJobs",
      description: "A vaga solicitada não foi encontrada.",
    };
  }

  return {
    title: `${job.title} | DevJobs`,
    description: `${job.company} • ${job.level} • ${job.location}`,
  };
}


export default function JobsPage() {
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

      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Vagas</h2>
            <p className="text-slate-600 text-sm mt-1">
              Clique em uma vaga para ver os detalhes.
            </p>
          </div>

          <a
            href="/"
            className="text-sm font-medium underline underline-offset-4"
          >
            Voltar
          </a>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {jobs.map((job) => (
            <li key={job.id} className="rounded-xl border p-5 hover:bg-slate-50">
              <a href={`/jobs/${job.id}`} className="block">
                <h3 className="font-semibold">{job.title}</h3>
                <p className="text-slate-600 text-sm mt-1">{job.company}</p>

                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full border px-2 py-1">
                    {job.level}
                  </span>
                  <span className="rounded-full border px-2 py-1">
                    {job.location}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
