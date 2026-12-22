import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { BeyondCode } from "@/components/beyond-code";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 px-4 md:px-10">
        <Hero />
        <div className="mx-auto w-full max-w-3xl">
          <Projects />
          <Experience />
          <BeyondCode />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
