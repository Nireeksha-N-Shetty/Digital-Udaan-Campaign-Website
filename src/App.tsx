import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Mission from '@/components/Mission';
import Goals from '@/components/Goals';
import Activities from '@/components/Activities';
import GetInvolved from '@/components/GetInvolved';
import Support from '@/components/Support';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Mission />
        <Goals />
        <Activities />
        <GetInvolved />
        <Support />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
