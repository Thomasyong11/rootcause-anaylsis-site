import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const stats = [
    { label: "Small Businesses Served", value: "50+" },
    { label: "Average KPI Improvement", value: "23%" },
    { label: "Client Satisfaction", value: "98%" },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl font-oswald font-bold mb-6">
            About RootCauseAnalyzers
          </h1>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="glass-card p-8 rounded-2xl" data-testid="card-about-description">
              <CardContent className="p-0">
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  RootCauseAnalyzers helps small and mid-sized businesses make sense of their data. We start by defining the right KPIs, then build clean dashboards, and follow up with monthly insights so owners can act with confidence.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  The focus is clarity, not complexity. We believe every business deserves actionable insights without the overwhelm of complicated analytics tools.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="glass-card p-8 rounded-2xl" data-testid="card-about-stats">
              <CardContent className="p-0">
                <h3 className="text-xl font-oswald font-semibold mb-6 text-center">
                  Our Impact
                </h3>
                <div className="space-y-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      className="flex items-center justify-between"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <span className="text-gray-600 dark:text-gray-300">
                        {stat.label}
                      </span>
                      <span className="text-2xl font-bold text-sky-600">
                        {stat.value}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
