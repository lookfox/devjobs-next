type Job = {
  id: string;
  title: string;
  company: string;
  description: string;
  level: string;
  location: string;
};

const jobs: Job[] = [
  {
    id: "nextjs-01",
    title: "Dev Front-End (Next.js)",
    company: "Startup X",
    description:
      "Atuar no desenvolvimento de aplicações web modernas usando Next.js, React e TypeScript.",
    level: "Pleno",
    location: "Remoto",
  },
  {
    id: "react-02",
    title: "Dev React",
    company: "Tech Corp",
    description:
      "Manutenção e criação de interfaces com React, consumo de APIs e boas práticas de código.",
    level: "Júnior",
    location: "Híbrido",
  },
  {
    id: "frontend-03",
    title: "Front-End Engineer",
    company: "NerdsAndGeeks (Lab)",
    description:
      "Desenvolvimento de soluções front-end focadas em performance, SEO e experiência do usuário.",
    level: "Sênior",
    location: "Presencial",
  },
];

type Props = {
  params: Promise<{ id: string }>;
};

export default async function JobDetails({ params }: Props) {
  const { id } = await params;

  const job = jobs.find((job) => job.id === id);

  if (!job) {
    return (
      <main className="p-6">
        <h1 className="text-xl font-bold">Vaga não encontrada</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="mx-auto max-w-3xl px-4 py-10">
        <a href="/jobs" className="text-sm underline underline-offset-4">
          ← Voltar para vagas
        </a>

        <div className="mt-6 rounded-xl border p-6">
          <h1 className="text-2xl font-bold">{job.title}</h1>
          <p className="text-slate-600 mt-1">{job.company}</p>

          <div className="mt-4 flex gap-3 text-sm">
            <span className="rounded-full border px-3 py-1">{job.level}</span>
            <span className="rounded-full border px-3 py-1">{job.location}</span>
          </div>

          <p className="mt-6 text-slate-700 leading-relaxed">{job.description}</p>
        </div>
      </section>
    </main>
  );
}
