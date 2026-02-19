import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SystemFlow } from './components/SystemFlow';
import { Scope } from './components/Scope';
import { Pricing } from './components/Pricing';
import { Workflows } from './components/Workflows';
import { Details } from './components/Details';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <SystemFlow />
        <Scope />
        <Pricing />
        <Workflows />
        <Details />
      </main>
      <Footer />
    </div>
  );
}
