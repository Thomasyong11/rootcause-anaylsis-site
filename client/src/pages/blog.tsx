import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function Blog() {
  const gettingStartedSteps = [
    {
      number: "1",
      title: "Define KPIs",
      description: "Start with business goals and work backwards to metrics",
    },
    {
      number: "2",
      title: "Build Dashboard",
      description: "Create clean, simple visualizations",
    },
    {
      number: "3",
      title: "Review Monthly",
      description: "Regular analysis and actionable recommendations",
    },
  ];

  const recentPosts = [
    {
      title: "5 KPIs Every Retail Business Should Track",
      status: "Coming soon...",
    },
    {
      title: "Dashboard Design: Less is More",
      status: "Coming soon...",
    },
    {
      title: "Monthly Reporting Templates",
      status: "Coming soon...",
    },
  ];

  const buildDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
  });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl font-oswald font-bold mb-6">
            Insights & Resources
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Practical advice for turning your business data into actionable insights
          </p>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full mt-6"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Blog Post */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="glass-card p-8 rounded-2xl hover-lift" data-testid="article-main-blog-post">
              <CardContent className="p-0">
                <article>
                  <div className="mb-6">
                    <h2 className="text-2xl font-oswald font-semibold mb-4">
                      Start with KPIs, Not Tools: A Simple Analytics Path for Small Businesses
                    </h2>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-4">
                      <span>By RootCauseAnalyzers</span>
                      <span className="mx-2">•</span>
                      <span data-testid="text-build-date">{buildDate}</span>
                    </div>
                  </div>

                  <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300">
                    <p className="mb-4">
                      Most small businesses already collect data—sales in Excel, website visits, POS exports—but still feel stuck. The problem usually isn't "not enough data." It's not knowing what to measure.
                    </p>

                    <p className="mb-4">
                      A simple way to get unstuck is to start with KPIs (Key Performance Indicators). Ask: What outcome am I trying to improve right now? For a café, that might be repeat customers. For a gym, it might be active memberships. Once you name the goal, you can pick 2–4 KPIs that show movement toward that goal.
                    </p>

                    <p className="mb-4">
                      After KPIs are clear, build a clean dashboard. Keep it simple: one page, readable charts, filters for date and category. If you can't explain a chart in one sentence, it's too busy.
                    </p>

                    <p className="mb-6">
                      Finally, add a monthly insights routine. Compare this month to last month, write down what changed, and list 2–3 actions. This short loop—KPIs → dashboard → monthly insights—beats complicated tools every time because it stays focused on outcomes, not noise.
                    </p>

                    <div className="glass-card p-6 rounded-xl bg-sky-50 dark:bg-sky-900/20 border border-sky-200 dark:border-sky-800">
                      <p className="text-sky-800 dark:text-sky-200 font-medium">
                        If you want help setting this up, we can define your KPIs, build the dashboard, and deliver a short monthly report with clear next steps.
                      </p>
                    </div>
                  </div>
                </article>
              </CardContent>
            </Card>
          </motion.div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Getting Started Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="glass-card p-6 rounded-2xl" data-testid="card-getting-started">
                <CardContent className="p-0">
                  <h3 className="text-lg font-oswald font-semibold mb-4">
                    Getting Started
                  </h3>
                  <div className="space-y-4">
                    {gettingStartedSteps.map((step, index) => (
                      <div key={step.number} className="flex items-start space-x-3" data-testid={`step-${step.number}`}>
                        <div className="w-6 h-6 gradient-bg rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-sm font-bold">
                            {step.number}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm">{step.title}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Posts */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Card className="glass-card p-6 rounded-2xl" data-testid="card-recent-posts">
                <CardContent className="p-0">
                  <h3 className="text-lg font-oswald font-semibold mb-4">
                    Recent Posts
                  </h3>
                  <div className="space-y-4">
                    {recentPosts.map((post, index) => (
                      <div
                        key={post.title}
                        className={`${
                          index < recentPosts.length - 1
                            ? "border-b border-gray-200 dark:border-gray-700 pb-4"
                            : ""
                        }`}
                        data-testid={`post-${index}`}
                      >
                        <h4 className="font-semibold text-sm mb-1">
                          {post.title}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {post.status}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
