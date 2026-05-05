import { motion } from "motion/react";
import { Users, TrendingUp, BarChart3 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const features = [
  {
    title: "Customer Segmentation",
    description:
      "Automatically group customers based on income and spending patterns using K-Means clustering.",
    icon: Users,
    imagePosition: "right" as const,
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMGFuYWx5dGljcyUyMGRhc2hib2FyZCUyMGJ1c2luZXNzJTIwZGF0YXxlbnwxfHx8fDE3Nzc4OTU1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageAlt: "Analytics dashboard showing customer data",
  },
  {
    title: "Smart Business Insights",
    description:
      "Understand which customers are high-value, average, or low-priority to improve marketing decisions.",
    icon: TrendingUp,
    imagePosition: "left" as const,
    imageUrl: "https://images.unsplash.com/photo-1758691736545-5c33b6255dca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGluc2lnaHRzJTIwY2hhcnRzJTIwZ3JhcGhzJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc3Nzg5NTU0OXww&ixlib=rb-4.1.0&q=80&w=1080",
    imageAlt: "Business presentation with growth charts",
  },
  {
    title: "Data Visualization",
    description:
      "Interactive charts help you visually explore clusters and customer behavior patterns in real time.",
    icon: BarChart3,
    imagePosition: "right" as const,
    imageUrl: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGNvbG9yZnVsJTIwY2hhcnRzJTIwc3RhdGlzdGljc3xlbnwxfHx8fDE3Nzc4OTU1NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageAlt: "Colorful data visualization dashboard",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto space-y-32">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`grid md:grid-cols-2 gap-12 items-center ${
              feature.imagePosition === "left" ? "md:flex-row-reverse" : ""
            }`}
          >
            {feature.imagePosition === "right" ? (
              <>
                <FeatureText feature={feature} />
                <FeatureVisual feature={feature} />
              </>
            ) : (
              <>
                <FeatureVisual feature={feature} />
                <FeatureText feature={feature} />
              </>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FeatureText({ feature }: { feature: typeof features[0] }) {
  const Icon = feature.icon;
  return (
    <div className="space-y-6">
      <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
        <Icon className="w-6 h-6 text-emerald-600" />
      </div>
      <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{feature.title}</h2>
      <p className="text-lg text-slate-600 leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
}

function FeatureVisual({ feature }: { feature: typeof features[0] }) {
  return (
    <div className="relative group">
      <motion.div
        whileHover={{ scale: 1.01 }}
        className="bg-slate-50 rounded-[32px] p-6 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)] border border-black/[0.03] transition-all group-hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.1)]"
      >
        <div className="aspect-video bg-white rounded-2xl overflow-hidden shadow-lg">
          <ImageWithFallback
            src={feature.imageUrl}
            alt={feature.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
}
