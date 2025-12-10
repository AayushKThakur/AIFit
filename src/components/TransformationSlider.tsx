import { motion, useInView } from "framer-motion";
import { useRef, useState, useCallback, useEffect } from "react";

export const TransformationSlider = () => {
  const ref = useRef(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current || !isDragging) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
      setSliderPosition(percentage);
    },
    [isDragging]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => handleMove(e.clientX),
    [handleMove]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => handleMove(e.touches[0].clientX),
    [handleMove]
  );

  const handleEnd = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleEnd);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleEnd);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging, handleMouseMove, handleTouchMove, handleEnd]);

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-0 w-full h-96 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="inline-block text-sm font-medium text-secondary uppercase tracking-wider mb-4"
          >
            Real Results
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6"
          >
            See the <span className="gradient-text-secondary">Transformation</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Drag the slider to reveal incredible before & after results
          </motion.p>
        </div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div
            ref={containerRef}
            className="relative aspect-[16/10] rounded-3xl overflow-hidden cursor-ew-resize glass select-none"
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* Before image (full width, clipped by slider) */}
            <div className="absolute inset-0 bg-gradient-to-br from-muted to-background">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
                    <span className="text-4xl">😅</span>
                  </div>
                  <p className="text-xl font-semibold text-muted-foreground">Before</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">Week 0</p>
                </div>
              </div>
            </div>

            {/* After image (clipped by slider position) */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"
              style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center border-4 border-primary/50">
                    <span className="text-4xl">💪</span>
                  </div>
                  <p className="text-xl font-semibold gradient-text">After</p>
                  <p className="text-sm text-muted-foreground mt-1">Week 12</p>
                </div>
              </div>
            </div>

            {/* Slider line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-foreground shadow-lg"
              style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
            >
              {/* Handle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-foreground shadow-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-background"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                  />
                </svg>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute bottom-4 left-4 glass px-3 py-1.5 rounded-lg text-sm font-medium">
              Before
            </div>
            <div className="absolute bottom-4 right-4 glass px-3 py-1.5 rounded-lg text-sm font-medium">
              After
            </div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-3 gap-4 mt-8"
          >
            {[
              { label: "Body Fat Lost", value: "-15%", color: "text-destructive" },
              { label: "Muscle Gained", value: "+12 lbs", color: "text-secondary" },
              { label: "Strength Up", value: "+40%", color: "text-primary" },
            ].map((stat) => (
              <div key={stat.label} className="glass-card text-center rounded-2xl">
                <div className={`text-2xl md:text-3xl font-bold font-display ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
