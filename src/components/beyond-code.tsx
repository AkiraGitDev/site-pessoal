import Image from "next/image";
import { YouTubeIcon } from "./icons";
import { SectionTitle } from "./section-title";

const topics = ["RPG de mesa", "Dicas de mestre", "Análises de sistemas"];

export function BeyondCode() {
  return (
    <section id="fora-do-codigo" className="mb-24 scroll-mt-10">
      <SectionTitle
        title="Fora do código"
        subtitle="Quando não estou programando, estou narrando aventuras."
      />

      <article className="group relative mt-8 overflow-hidden rounded-2xl bg-panel shadow-lg ring-1 ring-line">
        {/* Foto no topo (celular) ou à direita (telas maiores), fundida ao card. */}
        <div className="relative aspect-[4/5] overflow-hidden sm:absolute sm:inset-y-0 sm:right-0 sm:aspect-auto sm:w-1/2">
          <Image
            src="/mestre-akira.jpg"
            alt="Thiago Akira de braços cruzados sob a escultura de um dragão"
            fill
            sizes="(min-width: 640px) 384px, 100vw"
            className="object-cover object-[50%_25%] transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-panel from-5% to-transparent to-50% sm:bg-gradient-to-r sm:from-0% sm:to-45%" />
        </div>

        <div className="relative -mt-20 flex flex-col items-start gap-4 p-5 text-foreground sm:mt-0 sm:min-h-[30rem] sm:w-[52%] sm:justify-center sm:p-8">
          <h3 className="text-xl font-semibold">Mestre Akira</h3>
          <p className="text-sm leading-7 text-foreground/80">
            Jogo RPG de mesa há mais de 10 anos e criei um canal no YouTube para
            espalhar o hobby: guias para quem está começando, dicas para mestrar
            e análises de sistemas.
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {topics.map((t) => (
              <li
                key={t}
                className="rounded-full bg-ink/10 px-2.5 py-1 text-[11px] font-semibold leading-none text-foreground ring-1 ring-ink/20 dark:bg-white/10 dark:ring-white/20"
              >
                {t}
              </li>
            ))}
          </ul>
          <a
            href="https://www.youtube.com/@eumestreakira"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-95 dark:bg-flame dark:text-night"
          >
            <YouTubeIcon className="h-[18px] w-[18px]" />
            Ver canal no YouTube
          </a>
        </div>
      </article>
    </section>
  );
}
