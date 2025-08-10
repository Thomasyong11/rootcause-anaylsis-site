import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ClipboardList, BarChart3, Clock } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: ClipboardList,
      title: "Business Goals & KPI Definition",
      pricing: "Hourly Consulting",
      description: "Short discovery session to align your business goals with the right KPIs. We help you prioritize what to measure and ignore the noise.",
      outcomes: [
        "Clear business objectives",
        "3-5 prioritized KPIs",
        "Measurement strategy",
      ],
    },
    {
      icon: BarChart3,
      title: "Custom Dashboards",
      pricing: "Project-Based",
      description: "Clean, visual dashboards in Power BI or Looker Studio. Includes filters, trend analysis, and step-by-step guidance for ongoing use.",
      outcomes: [
        "Interactive dashboard",
        "Training documentation",
        "Ongoing support setup",
      ],
    },
    {
      icon: Clock,
      title: "Monthly Insights Report",
      pricing: "Subscription",
      description: "Monthly summary of what changed in your business metrics, plus 2-3 recommended actions to improve performance.",
      outcomes: [
        "Monthly insights report",
        "Actionable recommendations",
        "Trend analysis",
      ],
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl font-oswald font-bold mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose the right level of support for your business analytics needs
          </p>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full mt-6"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass-card p-8 rounded-2xl hover-lift h-full flex flex-col" data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <CardContent className="p-0 flex flex-col h-full">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 gradient-bg rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-oswald font-semibold mb-2">
                        {service.title}
                      </h3>
                      <div className="text-sky-600 font-semibold mb-4">
                        {service.pricing}
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">
                      {service.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-2">Outcomes:</h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                        {service.outcomes.map((outcome, idx) => (
                          <li key={idx} data-testid={`outcome-${index}-${idx}`}>• {outcome}</li>
                        ))}
                      </ul>
                    </div>

                    <Link href="/contact" data-testid={`button-book-consult-${index}`}>
                      <Button
                        className="w-full gradient-bg text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                      >
                        Book a Consult
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
