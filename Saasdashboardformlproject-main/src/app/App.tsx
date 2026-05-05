import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { PredictionForm } from "./components/PredictionForm";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Hero />
        <Features />
        <PredictionForm />
      </div>
      <footer className="py-12 px-6 bg-slate-900 text-center text-slate-400">
        <p>© 2026 Cluster Cart ML made by Aabhas Bhatt</p>
      </footer>
    </div>
  );
}