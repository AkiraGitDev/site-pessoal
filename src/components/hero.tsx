import Image from "next/image";
import { socials } from "./icons";
import { Typewriter } from "./typewriter";

const stack = [
  { name: "React Native", color: "text-sky-700 dark:text-sky-400" },
  { name: "TypeScript", color: "text-blue-700 dark:text-blue-400" },
  { name: "Expo", color: "text-foreground" },
  { name: "Next.js", color: "text-foreground" },
  { name: "Power BI", color: "text-amber-700 dark:text-amber-400" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-8 pt-24 pb-20 lg:min-h-[min(100svh,64rem)] lg:flex-row lg:gap-14 lg:py-0"
    >
      {/* Foto + nome */}
      <div className="animate-fade-up flex shrink-0 flex-row items-center gap-4 sm:flex-col sm:gap-6">
        <Image
          src="/profile-akira.jpg"
          alt="Foto de Thiago Akira"
          width={548}
          height={685}
          sizes="(min-width: 640px) 288px, 96px"
          priority
          className="aspect-[4/5] w-24 rounded-2xl object-cover shadow-md sm:w-72 sm:rounded-3xl sm:shadow-xl"
        />
        <div className="flex flex-col items-start gap-0.5 text-left sm:items-center sm:gap-1 sm:text-center">
          <h1 className="flex flex-col gap-0.5 sm:gap-1">
            <span className="text-xs font-normal text-muted sm:text-sm">
              Oi! Meu nome é{" "}
            </span>
            <span className="text-xl font-bold sm:text-3xl">Akira :)</span>
          </h1>
          <p className="text-sm text-accent sm:text-base">
            <Typewriter
              words={[
                "Engenheiro de Software",
                "Dev Mobile",
                "Analista de Dados",
                "Hackathoner",
                "Nerd",
              ]}
            />
          </p>
          <p className="text-xs text-muted sm:text-sm">📍 São Luís, MA</p>
        </div>
      </div>

      {/* Texto */}
      <div
        className="animate-fade-up flex w-full max-w-xl flex-col items-center gap-8 text-center"
        style={{ animationDelay: "120ms" }}
      >
        <p className="text-sm leading-7 sm:text-base sm:leading-8">
          Desenvolvedor mobile e estudante de Engenharia de Software na UNDB.
          Construo apps com{" "}
          {stack.map((s, i) => (
            <span key={s.name}>
              <span className={`font-semibold whitespace-nowrap ${s.color}`}>
                {s.name}
              </span>
              {i < stack.length - 2 ? ", " : i === stack.length - 2 ? " e " : ""}
            </span>
          ))}
          .
        </p>

        <p className="text-sm leading-7 text-muted sm:text-base sm:leading-8">
          Hoje divido o tempo entre a{" "}
          <span className="font-semibold text-foreground">Software House UNDB</span>,
          onde desenvolvo e lidero entregas, e a{" "}
          <span className="font-semibold text-foreground">SEFAZ-MA</span>, com
          análise de dados. Gosto de resolver problemas reais com tecnologia —
          do hackathon ao produto.
        </p>

        <div className="flex items-center gap-3">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground shadow-sm ring-1 ring-line transition-all hover:-translate-y-0.5 hover:text-accent hover:shadow-md active:scale-95"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
        </div>

        <a
          href="#projetos"
          className="group inline-flex items-center gap-1.5 text-sm text-accent"
        >
          <span className="underline decoration-current/35 underline-offset-4 transition-colors group-hover:decoration-current">
            ver meus projetos
          </span>
          <span aria-hidden className="transition-transform group-hover:translate-y-0.5">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}
