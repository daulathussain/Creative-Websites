import { motion } from "framer-motion";

interface SquashHamburgerProps {
  isOpen: boolean;
  mobile?: boolean;
}

const spring = { type: "spring" as const, stiffness: 300, damping: 20 };

export default function SquashHamburger({ isOpen, mobile = false }: SquashHamburgerProps) {
  const containerSize = mobile ? { width: 15, height: 10 } : { width: 18, height: 12 };
  const barHeight = mobile ? 1.2 : 1.5;

  return (
    <div
      className="relative"
      style={{ width: containerSize.width, height: containerSize.height }}
    >
      <motion.span
        className="absolute left-0 w-full bg-current rounded-full"
        style={{ height: barHeight, top: 0 }}
        animate={
          isOpen
            ? { top: "50%", translateY: "-50%", rotate: 45 }
            : { top: 0, translateY: 0, rotate: 0 }
        }
        transition={spring}
      />
      <motion.span
        className="absolute left-0 w-full bg-current rounded-full"
        style={{ height: barHeight, top: "50%", translateY: "-50%" }}
        animate={isOpen ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
        transition={spring}
      />
      <motion.span
        className="absolute left-0 w-full bg-current rounded-full"
        style={{ height: barHeight, bottom: 0 }}
        animate={
          isOpen
            ? { bottom: "50%", translateY: "50%", rotate: -45 }
            : { bottom: 0, translateY: 0, rotate: 0 }
        }
        transition={spring}
      />
    </div>
  );
}
