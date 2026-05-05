import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";

export function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-black/[0.05] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)]"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{
              y: [0, -2, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-[10px] flex items-center justify-center shadow-sm"
          >
            <ShoppingCart className="w-4.5 h-4.5 text-white" />
          </motion.div>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Cluster Cart
          </span>
        </div>

        <div className="flex items-center gap-10">
          <button
            onClick={() => scrollToSection("features")}
            className="text-[15px] text-slate-600 hover:text-emerald-600 font-medium transition-all"
          >
            Features
          </button>
          <button
            onClick={() => scrollToSection("predict")}
            className="px-5 py-2 bg-emerald-600 text-white text-[15px] rounded-full font-semibold shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.23)] hover:bg-emerald-700 transition-all active:scale-[0.98]"
          >
            Predict
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
