import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ClusterVisualization } from "./ClusterVisualization";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-emerald-50),transparent_50%),radial-gradient(circle_at_bottom_left,_var(--color-teal-50),transparent_50%)] opacity-70" />
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-[52px] md:text-[64px] font-extrabold text-slate-900 leading-[1.1] tracking-[-0.03em] mb-8">
            Not all customers are the same — discover who your real value
            customers are.
          </h1>
          <p className="text-[20px] text-slate-500 leading-relaxed max-w-lg">
            Segment customers based on spending patterns and unlock smarter
            marketing strategies.
          </p>
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-2 px-8 py-4 bg-emerald-600 text-white rounded-full font-bold shadow-[0_10px_20px_-5px_rgba(16,185,129,0.3)] hover:bg-emerald-700 transition-all"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ClusterVisualization />
        </motion.div>
      </div>
    </section>
  );
}
