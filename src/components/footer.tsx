export function Footer() {
  return (
    <footer className="mt-10 mb-10 px-4 text-center text-sm text-muted/80">
      <p>
        Feito por Thiago Akira com{" "}
        <a
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-current/30 underline-offset-4 hover:text-accent"
        >
          Next.js
        </a>{" "}
        e{" "}
        <a
          href="https://tailwindcss.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-current/30 underline-offset-4 hover:text-accent"
        >
          Tailwind CSS
        </a>
        .
      </p>
      <p className="mt-1">© 2026</p>
    </footer>
  );
}
