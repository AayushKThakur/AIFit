import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How does the AI create personalized workouts?",
    answer:
      "Our AI analyzes your fitness level, goals, available equipment, schedule, and recovery capacity. It uses machine learning trained on millions of successful workout programs to create routines optimized for your specific needs. The AI continuously adapts based on your progress and feedback.",
  },
  {
    question: "Can I use AIFit Coach without any gym equipment?",
    answer:
      "Absolutely! AIFit Coach is designed to work with any equipment situation. Whether you have a full gym, minimal home equipment, or just your bodyweight, the AI will create effective workouts tailored to what you have available.",
  },
  {
    question: "How accurate is the form feedback feature?",
    answer:
      "Our computer vision technology has been trained on over 50,000 hours of exercise footage and achieves 95%+ accuracy in detecting form issues. It can identify common mistakes in real-time and provide audio cues to help you correct your technique instantly.",
  },
  {
    question: "Is my data private and secure?",
    answer:
      "Your privacy is our top priority. All data is encrypted end-to-end, and we never sell your personal information. You have full control over your data and can export or delete it anytime. We're GDPR and CCPA compliant.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes, you can cancel your subscription at any time with no questions asked. If you cancel within 30 days of signing up, we'll give you a full refund. After cancellation, you'll retain access until the end of your billing period.",
  },
  {
    question: "Do you offer nutrition plans for specific diets?",
    answer:
      "Yes! Our Nutrition AI supports all major dietary preferences including vegan, vegetarian, keto, paleo, Mediterranean, and more. It also accounts for allergies and food intolerances to create safe, delicious meal plans.",
  },
];

const FAQItem = ({
  faq,
  isOpen,
  onClick,
  index,
}: {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onClick: () => void;
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      className="border-b border-border last:border-0"
    >
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors pr-8">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
            isOpen ? "bg-primary" : "bg-muted group-hover:bg-primary/20"
          }`}
        >
          {isOpen ? (
            <Minus className="w-5 h-5 text-foreground" />
          ) : (
            <Plus className="w-5 h-5 text-foreground" />
          )}
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-muted-foreground leading-relaxed pr-16">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const FAQSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto px-4">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4"
          >
            Got Questions?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6"
          >
            Frequently Asked <span className="gradient-text">Questions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Everything you need to know about AIFit Coach
          </motion.p>
        </div>

        {/* FAQ list */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-3xl"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              index={i}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
