import { motion } from "motion/react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const generateClusterData = () => {
  const clusters = [
    { color: "#059669", centerX: 30, centerY: 40 },
    { color: "#14b8a6", centerX: 60, centerY: 70 },
    { color: "#22c55e", centerX: 80, centerY: 30 },
  ];

  const data = [];
  clusters.forEach((cluster, clusterIndex) => {
    for (let i = 0; i < 15; i++) {
      data.push({
        x: cluster.centerX + (Math.random() - 0.5) * 20,
        y: cluster.centerY + (Math.random() - 0.5) * 20,
        cluster: clusterIndex,
        color: cluster.color,
      });
    }
  });
  return data;
};

const data = generateClusterData();

export function ClusterVisualization() {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative"
    >
      <div className="bg-white/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-700">K-Means Clustering</h3>
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-600"></span>
            <span className="w-3 h-3 rounded-full bg-teal-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <ScatterChart margin={{ top: 10, right: 20, bottom: 30, left: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              type="number"
              dataKey="x"
              domain={[0, 100]}
              label={{ value: 'Annual Income ($k)', position: 'bottom', offset: 10, style: { fill: '#64748b', fontSize: 12 } }}
              tick={{ fill: '#94a3b8', fontSize: 11 }}
            />
            <YAxis
              type="number"
              dataKey="y"
              domain={[0, 100]}
              label={{ value: 'Spending Score', angle: -90, position: 'left', offset: 20, style: { fill: '#64748b', fontSize: 12 } }}
              tick={{ fill: '#94a3b8', fontSize: 11 }}
            />
            <Tooltip
              cursor={{ strokeDasharray: "3 3" }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white px-3 py-2 rounded-lg shadow-lg border">
                      <p className="text-sm font-medium">
                        Cluster {payload[0].payload.cluster + 1}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Scatter data={data} fill="#8884d8">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
