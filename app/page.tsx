import {
  Hero,
  Problem,
  Services,
  Process,
  FAQ,
  Contact,
  Navbar,
  FloatingButton,
  Footer,
} from "./components";

export default function Home() {
  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <Navbar />
      <FloatingButton />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
