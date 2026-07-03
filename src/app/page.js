import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Contact from "./components/Contact";




export default function Home() {
  return (
    
      <main className="min-h-screen">
        <Hero/>
        <Services/>
        <Portfolio/>
        <Contact/>  

      </main>
       
  );
}
