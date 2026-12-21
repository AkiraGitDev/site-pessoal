import { LinkedInIcon, MailIcon } from "./icons";
import { SectionTitle } from "./section-title";

export function Contact() {
  return (
    <section id="contato" className="mb-10 scroll-mt-10">
      <div className="rounded-2xl bg-card p-8 text-center ring-1 ring-line sm:p-10">
        <SectionTitle
          title="Bora conversar?"
          subtitle="Projetos, oportunidades ou só trocar uma ideia sobre tecnologia."
        />

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="mailto:thiagoakira00@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-95 dark:bg-flame dark:text-night"
          >
            <MailIcon className="h-4 w-4" />
            thiagoakira00@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/akiradeveloper/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium ring-1 ring-line transition-all hover:-translate-y-0.5 hover:text-accent hover:shadow-md active:scale-95"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
