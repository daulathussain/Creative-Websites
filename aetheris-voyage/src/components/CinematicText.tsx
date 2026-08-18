import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { VIDEOS } from "../constants/videos";

export default function CinematicText() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 15,
    damping: 32,
    mass: 1.8,
  });

  const yScaleValue = useTransform(smoothProgress, [0, 1], [60, -120]);
  const opacity = useTransform(smoothProgress, [0.3, 0.5], [0, 1]);

  const transform = useMotionTemplate`rotateX(24deg) translateY(${yScaleValue}px) translateZ(15px)`;

  return (
    <section
      ref={sectionRef}
      className="relative h-screen h-[100dvh] w-full overflow-hidden bg-black"
    >
      <video
        src={VIDEOS.cinematic}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div
        className="absolute top-0 left-0 w-full z-10 pointer-events-none"
        style={{
          height: 180,
          backgroundImage: "linear-gradient(to bottom, #010103, transparent)",
        }}
      />

      <div
        className="relative z-10 h-full flex items-center justify-center"
        style={{ perspective: 400 }}
      >
        <motion.p
          className="max-w-5xl font-sans font-normal text-[22px] sm:text-[30px] md:text-[36px] lg:text-[42px] text-white leading-[1.35] tracking-[-0.02em] select-none px-6 sm:px-12 text-center"
          style={{ transform, opacity }}
        >
          A neural-AI interface built on the architecture of the human nervous
          system. SynapseX translates synaptic activity into computational
          intelligence. Every signal becomes measurable, structured, and
          visible. It continuously reconstructs internal state as a dynamic
          neural map. Biological noise is filtered into actionable cognitive
          patterns.
        </motion.p>
      </div>
    </section>
  );
}
