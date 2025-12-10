import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, TrendingUp, Salad, ScanLine } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Workout Generator",
    description:
      "Get personalized workout plans tailored to your goals, equipment, and fitness level. Our AI adapts to your progress in real-time.",
    color: "primary",
    gradient: "from-primary to-accent",
  },
  {
    icon: TrendingUp,
    title: "Smart Progress Tracking",
    description:
      "Automatically track reps, sets, and form with computer vision. See detailed analytics and celebrate your milestones.",
    color: "secondary",
    gradient: "from-secondary to-primary",
  },
  {
    icon: Salad,
    title: "Nutrition Assistant",
    description:
      "Custom meal plans for any diet - vegan, keto, paleo, and more. Scan food to instantly log calories and macros.",
    color: "accent",
    gradient: "from-accent to-primary",
  },
  {
    icon: ScanLine,
    title: "Realtime Form Feedback",
    description:
      "AI-powered form correction prevents injuries and maximizes gains. Get instant audio cues during your workout.",
    color: "primary",
    gradient: "from-primary to-secondary",
  },
];

const FeatureCard = ({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative"
    >
      {/* Glow effect on hover */}
      <div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
      />

      <div className="relative glass-card h-full rounded-3xl p-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl" />

        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.15 + 0.2, type: "spring" }}
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-${feature.color}/30 transition-shadow duration-300`}
        >
          <feature.icon className="w-8 h-8 text-foreground" />
        </motion.div>

        {/* Content */}
        <h3 className="text-xl md:text-2xl font-bold font-display mb-3 text-foreground group-hover:gradient-text transition-all duration-300">
          {feature.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {feature.description}
        </p>

        {/* Animated arrow */}
        <motion.div
          className="mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity"
          whileHover={{ x: 5 }}
        >
          <span className="text-sm font-medium">Learn more</span>
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
};

export const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div ref={ref} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4"
          >
            Powerful Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6"
          >
            Everything You Need to{" "}
            <span className="gradient-text">Transform</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Our AI-powered platform combines cutting-edge technology with proven
            fitness science to deliver results that last.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
