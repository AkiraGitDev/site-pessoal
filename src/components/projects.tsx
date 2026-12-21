import Image from "next/image";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";
import { SectionTitle } from "./section-title";

function Tags({ items, onDark = false }: { items: string[]; onDark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none ring-1 ${
            onDark
              ? "bg-white/10 text-white/90 ring-white/20"
              : "bg-ink/10 text-foreground ring-ink/20 dark:bg-paper/10 dark:ring-paper/20"
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-md ring-1 ring-sand/60 backdrop-blur-sm transition hover:scale-110 hover:bg-white"
    >
      {children}
    </a>
  );
}

const phones = [
  { src: "/projects/5sinergias-home.png", alt: "Tela inicial do 5Sinergias Scan" },
  { src: "/projects/5sinergias-scanner.png", alt: "Tela de captura do ambiente" },
  { src: "/projects/5sinergias-diagnostico.png", alt: "Diagnóstico gerado pela IA" },
];

export function Projects() {
  return (
    <section id="projetos" className="mb-24 scroll-mt-10">
      <SectionTitle
        title="Projetos"
        subtitle="Alguns dos projetos que construí — do hackathon ao produto."
      />

      <div className="mt-8 flex flex-col gap-6">
        {/* CV Match AI — print desktop */}
        <article className="group relative overflow-hidden rounded-2xl bg-night shadow-lg ring-1 ring-line">
          <div className="relative aspect-[4/5] sm:aspect-[16/10]">
            <Image
              src="/projects/cvmatch-desktop.png"
              alt="Página inicial do CV Match AI"
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night from-15% via-night/80 via-45% to-transparent to-75%" />
          </div>

          <div className="absolute top-4 right-4 flex gap-2">
            <IconLink href="https://cvmatch-ai.com.br" label="Abrir CV Match AI">
              <ArrowUpRightIcon className="h-[18px] w-[18px]" />
            </IconLink>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 text-white sm:p-6">
            <span className="w-fit rounded-full bg-flame px-2.5 py-1 text-[11px] font-semibold leading-none text-night">
              Em produção
            </span>
            <h3 className="text-xl font-semibold">CV Match AI</h3>
            <p className="max-w-xl text-sm leading-6 text-white/80">
              Analisa a compatibilidade entre currículo e vaga com IA, aponta as
              palavras-chave que faltam e reescreve o CV otimizado para ATS.
            </p>
            <Tags items={["Next.js", "TypeScript", "IA"]} onDark />
          </div>
        </article>

        {/* 5Sinergias Scan — app mobile em molduras de celular */}
        <article className="group relative overflow-hidden rounded-2xl bg-night ring-1 ring-line">
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <IconLink
              href="https://github.com/AkiraGitDev/5sinergias-scan"
              label="Código do 5Sinergias Scan no GitHub"
            >
              <GitHubIcon className="h-[18px] w-[18px]" />
            </IconLink>
            <IconLink
              href="https://5sinergias-scan.vercel.app"
              label="Abrir 5Sinergias Scan"
            >
              <ArrowUpRightIcon className="h-[18px] w-[18px]" />
            </IconLink>
          </div>

          <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[1fr_auto] md:items-end">
            <div className="flex flex-col gap-3 pt-12 text-white md:pt-0 md:pb-2">
              <span className="w-fit whitespace-nowrap rounded-full bg-flame px-2.5 py-1 text-[11px] font-semibold leading-none text-night">
                🏆 2º lugar · Hackathon 2026
              </span>
              <h3 className="text-xl font-semibold">5Sinergias Scan</h3>
              <p className="max-w-sm text-sm leading-6 text-white/80">
                MVP construído em 4 dias: fotografe um ambiente de trabalho e a
                IA faz o diagnóstico 5S, com ações práticas em segundos.
              </p>
              <Tags items={["Next.js", "TypeScript", "IA", "Figma"]} onDark />
            </div>

            <div className="flex justify-center gap-3 pt-10 md:pt-16">
              {phones.map((p, i) => (
                <div
                  key={p.src}
                  className={`relative w-[30%] max-w-[150px] overflow-hidden rounded-[1.4rem] border-4 border-[#0f161f] shadow-xl transition-transform duration-500 md:w-[130px] ${
                    i === 1
                      ? "-translate-y-4 group-hover:-translate-y-6"
                      : "group-hover:-translate-y-1"
                  }`}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={390}
                    height={844}
                    sizes="150px"
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
