import Image from "next/image";
import { SectionTitle } from "./section-title";

const experiences = [
  {
    company: "Software House UNDB",
    period: "Jul 2024 — Atual",
    location: "São Luís, MA · Híbrido",
    photo: {
      src: "/experience/software-house-undb.jpg",
      alt: "Thiago Akira com três colegas no Laboratório de Tecnologia da UNDB",
    },
    roles: [
      {
        title: "Estagiário de Engenharia de Software",
        bullets: [
          "Desenvolvimento e manutenção de aplicações mobile em React Native e TypeScript.",
          "Gestão do time como Scrum Master.",
          "Interface direta com clientes, do levantamento de requisitos à homologação.",
        ],
      },
    ],
  },
  {
    company: "SEFAZ-MA",
    period: "Jul 2025 — Atual",
    location: "São Luís, MA",
    photo: {
      src: "/experience/sefaz-ma-fundo-desfocado.jpg",
      alt: "Thiago Akira de terno na SEFAZ-MA",
    },
    roles: [
      {
        title: "Analista de Dados Jr",
        bullets: [
          "Análise de dados para apoiar a tomada de decisão das equipes da secretaria.",
          "Construção de painéis em Power BI e apoio à gestão de projetos.",
        ],
      },
    ],
  },
];

export function Experience() {
  return (
    <section id="experiencia" className="mb-24 scroll-mt-10">
      <SectionTitle title="Minha experiência" align="left" />

      <ol className="mt-10 flex flex-col">
        {experiences.map((exp) => (
          <li
            key={exp.company}
            className="group relative grid gap-4 border-l-2 border-line pb-14 pl-6 last:pb-0 sm:pl-8 md:grid-cols-[14rem_1fr] md:gap-10 md:border-l-0 md:pl-0 md:pb-0"
          >
            <span className="absolute top-2.5 -left-[7px] h-3 w-3 rounded-full bg-flame ring-4 ring-background md:hidden" />

            <div className="md:sticky md:top-24 md:self-start md:text-right">
              <h3 className="text-lg font-bold">{exp.company}</h3>
              <p className="mt-1 text-xs uppercase text-muted sm:text-sm">
                {exp.period}
              </p>
              <p className="text-xs text-muted sm:text-sm">{exp.location}</p>
            </div>

            <div className="relative flex min-w-0 flex-col gap-6 md:border-l-2 md:border-line md:pb-16 md:pl-8 md:group-last:pb-0">
              <span className="absolute top-2.5 -left-[7px] hidden h-3 w-3 rounded-full bg-flame ring-4 ring-background md:block" />
              <Image
                src={exp.photo.src}
                alt={exp.photo.alt}
                width={1200}
                height={750}
                sizes="(min-width: 768px) 470px, 90vw"
                className="aspect-[16/10] w-full rounded-2xl object-cover shadow-md ring-1 ring-line"
              />
              {exp.roles.map((role) => (
                <div key={role.title}>
                  <h4 className="text-base font-semibold">{role.title}</h4>
                  <ul className="mt-3 space-y-2 text-sm leading-7">
                    {role.bullets.map((b) => (
                      <li key={b} className="flex items-start text-foreground/80">
                        <span className="mr-3 text-flame" aria-hidden>
                          ▸
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
