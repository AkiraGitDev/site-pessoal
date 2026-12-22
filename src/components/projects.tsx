import Image from "next/image";
import { ArrowUpRightIcon, GitHubIcon, InfoIcon } from "./icons";
import { SectionTitle } from "./section-title";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full bg-ink/10 px-2.5 py-1 text-[11px] font-semibold leading-none text-foreground ring-1 ring-ink/20 dark:bg-white/10 dark:ring-white/20"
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

/** Card com o print (2400x2080) em uma janela de navegador, fundido ao card por um degradê. */
function BrowserProject({
  title,
  badge,
  address,
  image,
  alt,
  tags,
  href,
  note,
  children,
}: {
  title: string;
  badge: string;
  address: string;
  image: string;
  alt: string;
  tags: string[];
  href?: string;
  note?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-panel shadow-lg ring-1 ring-line">
      <div className="relative overflow-hidden bg-sand/45 px-4 pt-5 sm:px-12 sm:pt-10 dark:bg-ink">
        <div className="overflow-hidden rounded-t-xl bg-white shadow-xl ring-1 ring-ink/15 transition-transform duration-500 group-hover:-translate-y-1">
          <div
            aria-hidden
            className="flex items-center gap-1.5 bg-ink px-3 py-2 sm:px-4 sm:py-2.5 dark:bg-night"
          >
            <span className="h-2 w-2 rounded-full bg-clay" />
            <span className="h-2 w-2 rounded-full bg-flame" />
            <span className="h-2 w-2 rounded-full bg-sand" />
            <span className="ml-2 text-[10px] leading-none text-paper/80 sm:text-[11px]">
              {address}
            </span>
          </div>
          <Image
            src={image}
            alt={alt}
            width={2400}
            height={2080}
            sizes="(min-width: 768px) 672px, 100vw"
            className="h-auto w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[21%] bg-gradient-to-t from-panel from-20% to-transparent" />
      </div>

      <div className="relative -mt-6 flex flex-col gap-3 p-5 text-foreground sm:-mt-12 sm:p-6">
        {href && (
          <div className="absolute top-5 right-5 sm:top-6 sm:right-6">
            <IconLink href={href} label={`Abrir ${title}`}>
              <ArrowUpRightIcon className="h-[18px] w-[18px]" />
            </IconLink>
          </div>
        )}
        <span className="w-fit rounded-full bg-flame px-2.5 py-1 text-[11px] font-semibold leading-none text-night">
          {badge}
        </span>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="max-w-xl text-sm leading-6 text-foreground/80">{children}</p>
        {note && (
          <p className="flex w-fit max-w-xl items-start gap-2.5 rounded-lg bg-flame/20 px-3.5 py-2.5 text-xs leading-5 ring-1 ring-flame/60 dark:bg-flame/10 dark:ring-flame/40">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{note}</span>
          </p>
        )}
        <Tags items={tags} />
      </div>
    </article>
  );
}

const phones = [
  { src: "/projects/5sinergias-home.png", alt: "Tela inicial do 5Sinergias Scan" },
  { src: "/projects/5sinergias-scanner.png", alt: "Tela de captura do ambiente" },
  { src: "/projects/5sinergias-diagnostico.png", alt: "Diagnóstico gerado pela IA" },
];

/* Saída do modelo para a foto (posição em % da imagem, confiança arredondada). */
const detections = [
  { face: 2, confidence: 87, left: 44.5, top: 19.6, width: 9.1, height: 13.1 },
  { face: 5, confidence: 84, left: 60.9, top: 74.9, width: 9.7, height: 13.3 },
  { face: 5, confidence: 65, left: 54.1, top: 8.1, width: 9.4, height: 13.2 },
  { face: 2, confidence: 63, left: 22.5, top: 78.8, width: 9.2, height: 12.6 },
  { face: 6, confidence: 55, left: 60.3, top: 31.8, width: 9.3, height: 13.1 },
];

export function Projects() {
  return (
    <section id="projetos" className="mb-24 scroll-mt-10">
      <SectionTitle
        title="Projetos"
        subtitle="Alguns dos projetos que construí — do hackathon ao produto."
      />

      <div className="mt-8 flex flex-col gap-6">
        <BrowserProject
          title="CV Match AI"
          badge="Concluído"
          address="cvmatch-ai.com.br"
          image="/projects/cvmatch-app.png"
          alt="CV Match AI com um currículo anexado e a descrição da vaga preenchida"
          tags={["Next.js", "TypeScript", "IA"]}
          href="https://cvmatch-ai.com.br"
        >
          Analisa a compatibilidade entre currículo e vaga com IA, aponta as
          palavras-chave que faltam e reescreve o CV otimizado para ATS.
        </BrowserProject>

        {/* 5Sinergias Scan — fotos do hackathon ao fundo, telas do app na frente */}
        <article className="group relative overflow-hidden rounded-2xl bg-panel shadow-lg ring-1 ring-line">
          <div className="absolute inset-x-0 top-0 h-60 overflow-hidden sm:h-[26rem]">
            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.02]">
              <div className="absolute inset-y-0 left-0 w-[56%]">
                <Image
                  src="/projects/5sinergias-pitch.jpg"
                  alt="Thiago Akira ao microfone, abrindo o pitch para a plateia"
                  fill
                  sizes="(min-width: 640px) 560px, 80vw"
                  className="object-cover object-[85%_50%]"
                />
              </div>
              {/* A máscara funde as duas fotos no meio do card. */}
              <div className="absolute inset-y-0 right-0 w-[56%] [mask-image:linear-gradient(to_right,transparent,black_22%)]">
                <Image
                  src="/projects/5sinergias-premiacao.jpg"
                  alt="Thiago Akira e um colega segurando juntos o troféu"
                  fill
                  sizes="(min-width: 640px) 560px, 80vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-panel from-5% via-panel/70 via-35% to-transparent to-70%" />
          </div>

          <div className="absolute top-4 left-4 z-10 flex gap-2 lg:right-4 lg:left-auto">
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

          <div className="relative grid gap-6 p-5 pt-44 sm:p-6 sm:pt-72 md:grid-cols-[1fr_auto] md:items-end">
            <div className="flex flex-col gap-3 text-foreground md:pb-2">
              <span className="w-fit whitespace-nowrap rounded-full bg-flame px-2.5 py-1 text-[11px] font-semibold leading-none text-night">
                🏆 2º lugar · Hackathon 2026
              </span>
              <h3 className="text-xl font-semibold">5Sinergias Scan</h3>
              <p className="max-w-sm text-sm leading-6 text-foreground/80">
                MVP construído em 4 dias: fotografe um ambiente de trabalho e a
                IA faz o diagnóstico 5S, com ações práticas em segundos.
              </p>
              <Tags items={["Next.js", "TypeScript", "IA", "Figma"]} />
            </div>

            <div className="flex justify-center gap-3 pt-6 md:pt-0">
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

        {/* Sem link: o painel é de uso privado da cliente. */}
        <BrowserProject
          title="Painel do Ateliê"
          badge="Projeto para cliente"
          address="Ateliê — fila de produção"
          image="/projects/atelie-painel.png"
          alt="Painel do ateliê com as tarefas do dia, os valores a receber e a fila de pedidos"
          tags={["Next.js", "TypeScript", "Supabase"]}
          note={
            <>
              <strong className="font-semibold text-accent">Dados fictícios.</strong>{" "}
              Os pedidos, nomes e valores da imagem são inventados, para preservar
              a cliente.
            </>
          }
        >
          Feito para uma artesã que pinta peças à mão: calcula o prazo de cada
          pedido e mostra, logo na abertura, o que fazer hoje para nada atrasar.
        </BrowserProject>

        {/* DiceVision — detecções reais do modelo sobre uma foto de teste */}
        <article className="group overflow-hidden rounded-2xl bg-panel shadow-lg ring-1 ring-line">
          <div className="relative aspect-[10/7] overflow-hidden">
            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.02]">
              <Image
                src="/projects/dicevision-deteccao.jpg"
                alt="Cinco dados coloridos com a face de cada um identificada pelo DiceVision: 2, 5, 5, 2 e 6"
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
              {detections.map((d) => (
                <div
                  key={`${d.left}-${d.top}`}
                  aria-hidden
                  className="absolute rounded-md border-2 border-clay"
                  style={{
                    left: `${d.left}%`,
                    top: `${d.top}%`,
                    width: `${d.width}%`,
                    height: `${d.height}%`,
                  }}
                >
                  <span className="absolute top-1/2 left-full ml-1.5 -translate-y-1/2 rounded bg-clay px-1.5 py-1 text-[10px] font-semibold leading-none whitespace-nowrap text-white sm:text-xs">
                    {d.face} · {d.confidence}%
                  </span>
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[10%] bg-gradient-to-t from-panel to-transparent" />
          </div>

          <div className="flex flex-col gap-3 p-5 text-foreground sm:p-6">
            <span className="w-fit rounded-full bg-flame px-2.5 py-1 text-[11px] font-semibold leading-none text-night">
              Prova de conceito
            </span>
            <h3 className="text-xl font-semibold">DiceVision</h3>
            <p className="max-w-xl text-sm leading-6 text-foreground/80">
              Aponte a câmera para a mesa e a IA lê, em tempo real, a face de cada
              dado de seis lados. Projeto em grupo da UNDB, com modelo treinado em
              mais de 7 mil imagens.
            </p>
            <Tags items={["Python", "YOLOv8", "OpenCV", "Visão computacional"]} />
          </div>
        </article>
      </div>
    </section>
  );
}
