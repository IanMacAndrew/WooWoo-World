import { motion } from "framer-motion";

const shapes = [
  // Flower of life circle cluster
  { cx: "15%", cy: "20%", size: 120, opacity: 0.04, duration: 25, color: "var(--turquoise)" },
  { cx: "85%", cy: "30%", size: 90, opacity: 0.05, duration: 30, color: "var(--purple)" },
  { cx: "70%", cy: "80%", size: 150, opacity: 0.03, duration: 35, color: "var(--yellow)" },
  { cx: "25%", cy: "75%", size: 80, opacity: 0.04, duration: 20, color: "var(--green)" },
  { cx: "50%", cy: "50%", size: 200, opacity: 0.02, duration: 40, color: "var(--turquoise)" },
];

const FloatingSacredGeometry = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {shapes.map((s, i) => (
      <motion.svg
        key={i}
        className="absolute"
        style={{ left: s.cx, top: s.cy, width: s.size, height: s.size }}
        viewBox="0 0 100 100"
        animate={{
          y: [0, -15, 0, 15, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: s.duration,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {/* Metatron's cube inspired pattern */}
        <circle cx="50" cy="50" r="45" fill="none" stroke={`hsl(${s.color})`} strokeWidth="0.5" opacity={s.opacity} />
        <circle cx="50" cy="50" r="30" fill="none" stroke={`hsl(${s.color})`} strokeWidth="0.5" opacity={s.opacity} />
        <circle cx="50" cy="50" r="15" fill="none" stroke={`hsl(${s.color})`} strokeWidth="0.5" opacity={s.opacity} />
        <polygon points="50,5 93,72 7,72" fill="none" stroke={`hsl(${s.color})`} strokeWidth="0.5" opacity={s.opacity} />
        <polygon points="50,95 7,28 93,28" fill="none" stroke={`hsl(${s.color})`} strokeWidth="0.5" opacity={s.opacity} />
        <line x1="50" y1="5" x2="50" y2="95" stroke={`hsl(${s.color})`} strokeWidth="0.3" opacity={s.opacity * 0.7} />
        <line x1="7" y1="28" x2="93" y2="72" stroke={`hsl(${s.color})`} strokeWidth="0.3" opacity={s.opacity * 0.7} />
        <line x1="7" y1="72" x2="93" y2="28" stroke={`hsl(${s.color})`} strokeWidth="0.3" opacity={s.opacity * 0.7} />
      </motion.svg>
    ))}
  </div>
);

export default FloatingSacredGeometry;
