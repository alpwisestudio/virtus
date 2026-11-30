import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Band, Contatti, Corsi, Discipline, Faq, Footer, Orari, Storia } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <span id="top" />
      <Header />
      <main>
        <div className="wrap">
          <Hero />
        </div>
        <Band />
        <div className="wrap">
          <Discipline />
          <Corsi />
          <Orari />
          <Storia />
          <Faq />
          <Contatti />
        </div>
      </main>
      <Footer />
    </>
  );
}
