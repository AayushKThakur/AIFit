import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Dumbbell, Heart, Zap, Target, TrendingUp } from "lucide-react";

// Morphing text animation
const morphingWords = [
  "Lose Fat",
  "Build Muscle",
  "Gain Strength",
  "Improve Performance",
  "Transform Your Life",
];

// Floating icon component
const FloatingIcon = ({
  icon: Icon,
  className,
  delay = 0,
}: {
  icon: React.ElementType;
  className: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.5, type: "spring" }}
    className={`absolute ${className}`}
  >
    <motion.div
      animate={{
        y: [0, -15, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 4 + Math.random() * 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay * 0.5,
      }}
      className="glass p-4 rounded-2xl"
    >
      <Icon className="w-6 h-6 text-primary" />
    </motion.div>
  </motion.div>
);

export const HeroSection = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  // Cycle through morphing words
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % morphingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Animate counter
  useEffect(() => {
    const animation = animate(count, 10000, { duration: 3 });
    return animation.stop;
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0">
        {/* Large morphing blob 1 */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] animate-blob-morph"
        />
        
        {/* Large morphing blob 2 */}
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/20 blur-[100px] animate-blob-morph"
          style={{ animationDelay: "-4s" }}
        />
        
        {/* Secondary blob */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-secondary/15 blur-[80px]"
        />
      </div>

      {/* Orbiting particles */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20 + i * 3,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              transformOrigin: `${150 + i * 40}px center`,
            }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: `hsl(${210 + i * 20} 100% 60%)`,
                boxShadow: `0 0 10px hsl(${210 + i * 20} 100% 60%)`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Floating icons */}
      <FloatingIcon icon={Dumbbell} className="top-[20%] left-[10%] hidden lg:block" delay={0.2} />
      <FloatingIcon icon={Heart} className="top-[30%] right-[8%] hidden lg:block" delay={0.4} />
      <FloatingIcon icon={Zap} className="bottom-[25%] left-[8%] hidden lg:block" delay={0.6} />
      <FloatingIcon icon={Target} className="bottom-[35%] right-[12%] hidden lg:block" delay={0.8} />
      <FloatingIcon icon={TrendingUp} className="top-[60%] left-[15%] hidden lg:block" delay={1} />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
          </span>
          <span className="text-sm text-muted-foreground">
            Trusted by <motion.span className="text-foreground font-semibold">{rounded}</motion.span>+ athletes worldwide
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-display leading-tight mb-6"
        >
          <span className="text-foreground">Your AI Fitness Coach.</span>
          <br />
          <span className="gradient-text">Built for Results.</span>
        </motion.h1>

        {/* Morphing subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="h-16 mb-8 flex items-center justify-center"
        >
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl">
            Transform your workouts with AI-designed routines to{" "}
            <motion.span
              key={wordIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-primary font-semibold inline-block"
            >
              {morphingWords[wordIndex]}
            </motion.span>
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button variant="hero" size="xl" className="w-full sm:w-auto">
            Start Free Trial
          </Button>
          <Button variant="hero-outline" size="xl" className="w-full sm:w-auto group">
            <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Watch Demo
          </Button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "10K+", label: "Active Users" },
            { value: "500K+", label: "Workouts Generated" },
            { value: "98%", label: "Satisfaction Rate" },
            { value: "4.9★", label: "App Store Rating" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-card text-center"
            >
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
