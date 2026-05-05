import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Loader2, User, DollarSign, Target, Users, BookOpen, TrendingUp, ShieldCheck, Zap, Star } from "lucide-react";

export function PredictionForm() {
  const [age, setAge] = useState(35);
  const [income, setIncome] = useState(60000);
  const [spendingScore, setSpendingScore] = useState(50);
  const [gender, setGender] = useState<"Male" | "Female">("Male");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<"Online" | "Offline" | "Checking">("Checking");
  const [result, setResult] = useState<{
    cluster: number;
    label: string;
    color: string;
    description: string;
  } | null>(null);

  // Check backend health on load
  useState(() => {
    fetch("http://localhost:8000/")
      .then(res => res.ok ? setApiStatus("Online") : setApiStatus("Offline"))
      .catch(() => setApiStatus("Offline"));
  });

  const handlePredict = async () => {
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: age,
          annual_income: income,
          spending_score: spendingScore,
          gender: gender
        }),
      });

      if (!response.ok) throw new Error("Failed to connect to backend");

      const data = await response.json();

      const clusterStyles: Record<number, { label: string; color: string; description: string }> = {
        0: {
          label: "Careful Customers",
          color: "from-teal-500 to-teal-700",
          description: "Low income and low spending. These customers are price-sensitive and cautious."
        },
        1: {
          label: "Standard Customers",
          color: "from-slate-500 to-slate-700",
          description: "Average income and spending. This is the baseline segment."
        },
        2: {
          label: "Target Customers",
          color: "from-emerald-500 to-green-600",
          description: "High income and high spending. Your primary target for premium offers!"
        },
        3: {
          label: "Impulsive Buyers",
          color: "from-lime-500 to-lime-600",
          description: "Low income but high spending. These customers react well to promotions and trends."
        },
        4: {
          label: "Potential Customers",
          color: "from-cyan-500 to-cyan-600",
          description: "High income but low spending. They have high purchasing power but are not yet engaged."
        }
      };

      const style = clusterStyles[data.cluster] || {
        label: "Unknown Segment",
        color: "from-gray-500 to-gray-600",
        description: "Prediction received but cluster style is not defined."
      };

      setResult({
        cluster: data.cluster,
        label: style.label,
        color: style.color,
        description: style.description
      });
      setApiStatus("Online");
    } catch (err) {
      setError("Cannot reach prediction server. Make sure main.py is running!");
      setApiStatus("Offline");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="predict" className="py-24 px-6 bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >

          <h2 className="text-5xl font-bold text-slate-900 mb-4">
            Try Customer Segmentation
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Enter customer data to predict their segment using our ML model
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-black/[0.04] overflow-hidden"
        >
          <div className="grid md:grid-cols-5">
            <div className="md:col-span-3 p-8 md:p-10 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-[13px] font-bold text-slate-400 uppercase tracking-wider">
                    <User className="w-3.5 h-3.5 text-emerald-500" />
                    Age
                  </label>
                  <input
                    type="number"
                    min="18"
                    max="80"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900 transition-all focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none"
                  />
                </div>
                <input
                  type="range"
                  min="18"
                  max="80"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-emerald-600 [&::-webkit-slider-thumb]:to-emerald-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-[13px] font-bold text-slate-400 uppercase tracking-wider">
                    <DollarSign className="w-3.5 h-3.5 text-teal-500" />
                    Annual Income ($)
                  </label>
                  <input
                    type="number"
                    min="15000"
                    max="150000"
                    step="1000"
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900 transition-all focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none"
                  />
                </div>
                <input
                  type="range"
                  min="15000"
                  max="150000"
                  step="1000"
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-teal-600 [&::-webkit-slider-thumb]:to-teal-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-[13px] font-bold text-slate-400 uppercase tracking-wider">
                    <Target className="w-3.5 h-3.5 text-green-500" />
                    Spending Score (1-100)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={spendingScore}
                    onChange={(e) => setSpendingScore(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900 transition-all focus:ring-4 focus:ring-green-500/10 focus:border-green-500 outline-none"
                  />
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={spendingScore}
                  onChange={(e) => setSpendingScore(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-green-600 [&::-webkit-slider-thumb]:to-green-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer"
                />
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-2 text-[13px] font-bold text-slate-400 uppercase tracking-wider">
                  <Users className="w-3.5 h-3.5 text-emerald-500" />
                  Gender
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {["Male", "Female"].map((option) => (
                    <button
                      key={option}
                      onClick={() => setGender(option as "Male" | "Female")}
                      className={`py-4 px-4 rounded-2xl font-bold transition-all ${
                        gender === option
                          ? "bg-emerald-600 text-white shadow-[0_8px_20px_-4px_rgba(16,185,129,0.4)] scale-[1.02]"
                          : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium animate-shake">
                  ⚠️ {error}
                </div>
              )}

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePredict}
                disabled={loading}
                className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-bold shadow-[0_12px_24px_-6px_rgba(16,185,129,0.4)] hover:bg-emerald-700 transition-all disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing Customer Data...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Predict Customer Segment
                  </>
                )}
              </motion.button>
            </div>

            <div className="md:col-span-2 bg-gradient-to-br from-slate-50 to-slate-100 p-8 md:p-10 flex items-center justify-center">
              {result ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full"
                >
                  <div className={`p-8 rounded-2xl bg-gradient-to-br ${result.color} text-white shadow-2xl`}>
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto backdrop-blur-sm">
                        <Sparkles className="w-8 h-8" />
                      </div>
                      <div>
                        <p className="text-sm opacity-90 font-medium mb-2">Predicted Segment</p>
                        <p className="text-3xl font-bold mb-2">{result.label}</p>
                        <p className="text-sm opacity-90">{result.description}</p>
                      </div>
                      <div className="pt-4 border-t border-white/20">
                        <p className="text-xs opacity-75">Cluster Classification</p>
                        <p className="text-2xl font-bold mt-1">#{result.cluster}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mx-auto">
                    <Target className="w-12 h-12 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-700 mb-2">Ready to Predict</h3>
                    <p className="text-sm text-slate-500">
                      Adjust the parameters and click predict to see your customer segment
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
        
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 space-y-8"
          >
            <div className="text-center">
              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Understand Your Results
              </h3>
              <p className="text-slate-500 mt-2">
                Learn how to read the cluster predictions and optimize your strategy.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                {
                  id: 0,
                  label: "Careful",
                  desc: "Low Income, Low Spending",
                  strategy: "Focus on value and essential needs.",
                  icon: ShieldCheck,
                  color: "emerald"
                },
                {
                  id: 1,
                  label: "Standard",
                  desc: "Average Income & Spending",
                  strategy: "Maintain engagement via loyalty.",
                  icon: TrendingUp,
                  color: "slate"
                },
                {
                  id: 2,
                  label: "Target",
                  desc: "High Income, High Spending",
                  strategy: "Offer premium/exclusive products.",
                  icon: Star,
                  color: "emerald"
                },
                {
                  id: 3,
                  label: "Impulsive",
                  desc: "Low Income, High Spending",
                  strategy: "Target with flash sales and trends.",
                  icon: Zap,
                  color: "lime"
                },
                {
                  id: 4,
                  label: "Potential",
                  desc: "High Income, Low Spending",
                  strategy: "Educate on luxury and lifestyle.",
                  icon: Sparkles,
                  color: "cyan"
                }
              ].map((item) => (
                <div 
                  key={item.id}
                  className={`p-6 rounded-[24px] bg-white border border-black/[0.03] shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] ${result.cluster === item.id ? 'ring-2 ring-emerald-500/20 bg-emerald-50/30' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${
                    item.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                    item.color === 'lime' ? 'bg-lime-50 text-lime-600' :
                    item.color === 'cyan' ? 'bg-cyan-50 text-cyan-600' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">Cluster #{item.id}</span>
                    {result.cluster === item.id && (
                      <span className="px-1.5 py-0.5 bg-emerald-500 text-white text-[9px] font-black uppercase rounded-md tracking-widest">Matched</span>
                    )}
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{item.label}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">{item.desc}</p>
                  <div className="pt-4 border-t border-black/[0.03]">
                    <p className="text-[11px] font-bold text-slate-900 uppercase tracking-tight mb-1">Strategy</p>
                    <p className="text-[11px] text-slate-500 leading-normal italic">"{item.strategy}"</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
