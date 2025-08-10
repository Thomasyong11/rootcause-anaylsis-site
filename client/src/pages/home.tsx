import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Zap, BarChart3, MessageCircle } from "lucide-react";

export default function Home() {
  const trustCards = [
    {
      icon: Zap,
      title: "Simple Setup",
      description: "Quick implementation that works with your existing tools and processes.",
    },
    {
      icon: BarChart3,
      title: "Actionable KPIs",
      description: "Metrics that actually matter to your business goals, not vanity numbers.",
    },
    {
      icon: MessageCircle,
      title: "No Jargon",
      description: "Clear explanations and practical insights you can understand and use.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-sky-600 rounded-full mix-blend-multiply filter blur-xl opacity-10"
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-40 right-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10"
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          />
          <motion.div
            className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-10"
            animate={{ y: [-5, 15, -5] }}
            transition={{ duration: 10, repeat: Infinity, delay: 4 }}
          />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oswald font-bold mb-6 leading-tight">
              Turn Your Business Data into{" "}
              <span className="text-gradient">Clear Next Steps</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              We help small businesses define KPIs, build simple dashboards, and get monthly insights you can act on.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link href="/contact" data-testid="button-book-consult">
                <Button
                  size="lg"
                  className="gradient-bg text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 hover-lift"
                >
                  Book a Free Consult
                </Button>
              </Link>
              <Link href="/services" data-testid="button-see-services">
                <Button
                  variant="outline"
                  size="lg"
                  className="glass-card px-8 py-4 rounded-xl font-semibold text-lg text-sky-600 dark:text-sky-400 hover-lift border-sky-600/20"
                >
                  See Our Services
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Trust Cards */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 mt-20"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {trustCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                >
                  <Card className="glass-card p-8 rounded-2xl hover-lift border-sky-600/10" data-testid={`card-trust-${card.title.toLowerCase().replace(' ', '-')}`}>
                    <CardContent className="p-0">
                      <div className="w-16 h-16 gradient-bg rounded-xl flex items-center justify-center mx-auto mb-6">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-oswald font-semibold mb-4">
                        {card.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {card.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
