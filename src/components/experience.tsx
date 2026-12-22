import Image from "next/image";
import { SectionTitle } from "./section-title";

/* Da mais recente para a mais antiga. */
const experiences = [
  {
    company: "SEFAZ-MA",
    fullName: "Secretaria de Estado da Fazenda",
    // Identidade do portal da SEFAZ-MA: bandeira do estado, azul e Rawline
    // (derivada da Raleway, usada aqui).
    brand: {
      logo: "/experience/sefaz-ma-bandeira.png",
      logoSize: { width: 460, height: 327 },
      logoClass: "h-4 w-auto",
      tile: "bg-white",
      font: "font-[family-name:var(--font-raleway)] tracking-normal",
      text: "text-[#0e486c] dark:text-[#7dbbda]",
      dot: "bg-[#0e486c] dark:bg-[#7dbbda]",
    },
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
  {
    company: "Software House UNDB",
    // Identidade de softwarehouse.undb.edu.br: símbolo, degradê e fonte Inter.
    brand: {
      logo: "/experience/software-house-simbolo.png",
      logoSize: { width: 128, height: 127 },
      logoClass: "h-5 w-auto",
      tile: "bg-[linear-gradient(135deg,#0b0b3b,#010dad_38%,#65c2ca_74%,#e92ba6)]",
      font: "font-[family-name:var(--font-inter)] tracking-tight",
      text: "text-[#010dad] dark:text-[#65c2ca]",
      dot: "bg-[#010dad] dark:bg-[#65c2ca]",
    },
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
];

export function Experience() {
  return (
    <section id="experiencia" className="mb-24 scroll-mt-10">
      <SectionTitle title="Minha experiência" align="left" />

      <ol className="mt-10 flex flex-col">
        {experiences.map((exp) => (
          <li
            key={exp.company}
            className="group relative grid gap-4 border-l-2 border-line pb-14 pl-6 last:pb-0 sm:pl-8 md:grid-cols-[16rem_1fr] md:gap-10 md:border-l-0 md:pl-0 md:pb-0"
          >
            <span className={`absolute top-2 -left-[7px] h-3 w-3 rounded-full ring-4 ring-background md:hidden ${exp.brand.dot}`} />

            <div className="md:sticky md:top-24 md:self-start md:text-right">
              <div className={`${exp.brand.font} ${exp.brand.text}`}>
                <div className="flex items-center gap-2 md:justify-end">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg shadow-sm ring-1 ring-line ${exp.brand.tile}`}
                  >
                    <Image
                      src={exp.brand.logo}
                      alt=""
                      {...exp.brand.logoSize}
                      sizes="32px"
                      className={exp.brand.logoClass}
                    />
                  </span>
                  <h3 className="text-xl leading-7 font-extrabold whitespace-nowrap">
                    {exp.company}
                  </h3>
                </div>
                {exp.fullName && (
                  <p className="mt-0.5 text-xs font-medium">{exp.fullName}</p>
                )}
              </div>
              <p className="mt-2 text-xs uppercase text-muted sm:text-sm">
                {exp.period}
              </p>
              <p className="text-xs text-muted sm:text-sm">{exp.location}</p>
            </div>

            <div className="relative flex min-w-0 flex-col gap-6 md:border-l-2 md:border-line md:pb-16 md:pl-8 md:group-last:pb-0">
              <span className={`absolute top-2 -left-[7px] hidden h-3 w-3 rounded-full ring-4 ring-background md:block ${exp.brand.dot}`} />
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
                  <h4 className={`text-lg font-bold ${exp.brand.font}`}>{role.title}</h4>
                  <ul className="mt-3 space-y-2 text-sm leading-7">
                    {role.bullets.map((b) => (
                      <li key={b} className="flex items-start text-foreground/80">
                        <span className={`mr-3 ${exp.brand.text}`} aria-hidden>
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
