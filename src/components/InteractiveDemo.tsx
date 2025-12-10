import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dumbbell, Clock, Flame, ChevronRight, Play, User, Target, Zap } from "lucide-react";

const goals = [
  { id: "lose-fat", label: "Lose Fat", icon: Flame },
  { id: "build-muscle", label: "Build Muscle", icon: Dumbbell },
  { id: "get-stronger", label: "Get Stronger", icon: Zap },
];

const equipment = [
  { id: "gym", label: "Full Gym" },
  { id: "home", label: "Home Equipment" },
  { id: "bodyweight", label: "Bodyweight Only" },
];

const experience = [
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "advanced", label: "Advanced" },
];

const generatedWorkout = [
  {
    name: "Barbell Squats",
    sets: 4,
    reps: "8-10",
    rest: "90s",
    tip: "Keep your core tight and push through your heels",
  },
  {
    name: "Romanian Deadlifts",
    sets: 3,
    reps: "10-12",
    rest: "75s",
    tip: "Hinge at the hips, slight knee bend",
  },
  {
    name: "Walking Lunges",
    sets: 3,
    reps: "12 each",
    rest: "60s",
    tip: "Take long strides, knee tracking over toe",
  },
  {
    name: "Leg Press",
    sets: 3,
    reps: "12-15",
    rest: "60s",
    tip: "Full range of motion, controlled tempo",
  },
];

export const InteractiveDemo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [step, setStep] = useState(0);
  const [selectedGoal, setSelectedGoal] = useState("");
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [showWorkout, setShowWorkout] = useState(false);

  const handleGenerate = () => {
    setShowWorkout(true);
  };

  const resetDemo = () => {
    setStep(0);
    setSelectedGoal("");
    setSelectedEquipment("");
    setSelectedExperience("");
    setShowWorkout(false);
  };

  return (
    <section id="demo" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 animated-gradient opacity-50" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="inline-block text-sm font-medium text-secondary uppercase tracking-wider mb-4"
          >
            Try It Now
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6"
          >
            See the <span className="gradient-text-secondary">Magic</span> in Action
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Experience how AIFit Coach creates personalized workouts in seconds
          </motion.p>
        </div>

        {/* Interactive Demo UI */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass rounded-3xl p-2 md:p-3">
            {/* Mock app header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/50" />
                <div className="w-3 h-3 rounded-full bg-accent/50" />
                <div className="w-3 h-3 rounded-full bg-secondary/50" />
              </div>
              <div className="flex-1 text-center text-sm text-muted-foreground font-medium">
                AIFit Coach — Workout Generator
              </div>
            </div>

            {/* Content area */}
            <div className="p-6 md:p-8 min-h-[500px]">
              <AnimatePresence mode="wait">
                {!showWorkout ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-8"
                  >
                    {/* Step indicator */}
                    <div className="flex items-center justify-center gap-2">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            i <= step ? "w-8 bg-primary" : "w-2 bg-muted"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Step 1: Goal */}
                    {step >= 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-2 text-foreground">
                          <Target className="w-5 h-5 text-primary" />
                          <span className="font-semibold">What's your goal?</span>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          {goals.map((goal) => (
                            <button
                              key={goal.id}
                              onClick={() => {
                                setSelectedGoal(goal.id);
                                setStep(Math.max(step, 1));
                              }}
                              className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                                selectedGoal === goal.id
                                  ? "border-primary bg-primary/10"
                                  : "border-border hover:border-primary/50"
                              }`}
                            >
                              <goal.icon
                                className={`w-6 h-6 mx-auto mb-2 ${
                                  selectedGoal === goal.id
                                    ? "text-primary"
                                    : "text-muted-foreground"
                                }`}
                              />
                              <span
                                className={`text-sm font-medium ${
                                  selectedGoal === goal.id
                                    ? "text-foreground"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {goal.label}
                              </span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Equipment */}
                    {step >= 1 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-2 text-foreground">
                          <Dumbbell className="w-5 h-5 text-secondary" />
                          <span className="font-semibold">Available equipment?</span>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {equipment.map((eq) => (
                            <button
                              key={eq.id}
                              onClick={() => {
                                setSelectedEquipment(eq.id);
                                setStep(Math.max(step, 2));
                              }}
                              className={`px-5 py-3 rounded-xl border-2 transition-all duration-300 ${
                                selectedEquipment === eq.id
                                  ? "border-secondary bg-secondary/10 text-foreground"
                                  : "border-border text-muted-foreground hover:border-secondary/50"
                              }`}
                            >
                              {eq.label}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Experience */}
                    {step >= 2 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-2 text-foreground">
                          <User className="w-5 h-5 text-accent" />
                          <span className="font-semibold">Experience level?</span>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {experience.map((exp) => (
                            <button
                              key={exp.id}
                              onClick={() => setSelectedExperience(exp.id)}
                              className={`px-5 py-3 rounded-xl border-2 transition-all duration-300 ${
                                selectedExperience === exp.id
                                  ? "border-accent bg-accent/10 text-foreground"
                                  : "border-border text-muted-foreground hover:border-accent/50"
                              }`}
                            >
                              {exp.label}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Generate button */}
                    {selectedGoal && selectedEquipment && selectedExperience && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="pt-4"
                      >
                        <Button
                          variant="hero"
                          size="lg"
                          className="w-full"
                          onClick={handleGenerate}
                        >
                          <Play className="w-5 h-5" />
                          Generate My Workout
                        </Button>
                      </motion.div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="workout"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Workout header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold font-display gradient-text">
                          Your AI-Generated Workout
                        </h3>
                        <p className="text-muted-foreground mt-1">
                          Leg Day • {selectedExperience} Level
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          45 min
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame className="w-4 h-4 text-orange-400" />
                          350 cal
                        </span>
                      </div>
                    </div>

                    {/* Workout exercises */}
                    <div className="space-y-4">
                      {generatedWorkout.map((exercise, i) => (
                        <motion.div
                          key={exercise.name}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="glass-card rounded-2xl group hover:border-primary/30 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-lg font-bold text-primary">
                                {i + 1}
                              </div>
                              <div>
                                <h4 className="font-semibold text-foreground">
                                  {exercise.name}
                                </h4>
                                <p className="text-sm text-muted-foreground">
                                  {exercise.sets} sets × {exercise.reps} reps • Rest{" "}
                                  {exercise.rest}
                                </p>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                          <div className="mt-3 pt-3 border-t border-border/50">
                            <p className="text-sm text-muted-foreground italic">
                              💡 {exercise.tip}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 pt-4">
                      <Button
                        variant="hero"
                        size="lg"
                        className="flex-1"
                      >
                        Start Workout
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={resetDemo}
                      >
                        Try Again
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
