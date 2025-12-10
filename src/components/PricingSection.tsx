import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started",
    features: [
      "3 AI-generated workouts/month",
      "Basic progress tracking",
      "Exercise library access",
      "Community support",
    ],
    cta: "Start Free",
    popular: false,
    gradient: "from-muted to-muted",
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For serious fitness enthusiasts",
    features: [
      "Unlimited AI workouts",
      "Advanced progress analytics",
      "Nutrition AI assistant",
      "Form feedback (10/month)",
      "Custom workout templates",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    popular: true,
    gradient: "from-primary to-accent",
  },
  {
    name: "Elite",
    price: "$49",
    period: "/month",
    description: "For athletes & professionals",
    features: [
      "Everything in Pro",
      "Unlimited form feedback",
      "1-on-1 AI coaching calls",
      "Meal planning & recipes",
      "Recovery optimization",
      "API access",
      "White-glove onboarding",
    ],
    cta: "Go Elite",
    popular: false,
    gradient: "from-accent to-primary",
  },
];

export const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4"
          >
            Simple Pricing
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6"
          >
            Invest in Your <span className="gradient-text">Health</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Choose the plan that fits your goals. Cancel anytime.
          </motion.p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative rounded-3xl ${
                plan.popular ? "z-10" : ""
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="flex items-center gap-1.5 bg-gradient-to-r from-primary to-accent px-4 py-1.5 rounded-full text-sm font-semibold text-foreground">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Card */}
              <div
                className={`h-full glass-card rounded-3xl ${
                  plan.popular
                    ? "border-2 border-primary/50 shadow-xl shadow-primary/20"
                    : ""
                }`}
              >
                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold font-display text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`text-4xl md:text-5xl font-bold font-display ${
                        plan.popular ? "gradient-text" : "text-foreground"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center ${
                          plan.popular
                            ? "bg-gradient-to-br from-primary to-accent"
                            : "bg-muted"
                        }`}
                      >
                        <Check className="w-3 h-3 text-foreground" />
                      </div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={plan.popular ? "hero" : "outline"}
                  size="lg"
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Money-back guarantee */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-muted-foreground mt-12"
        >
          💰 30-day money-back guarantee • No questions asked
        </motion.p>
      </div>
    </section>
  );
};
