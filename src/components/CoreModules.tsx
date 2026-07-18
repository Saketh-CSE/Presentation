import { motion, Variants } from "framer-motion";
import {
  Video,
  ScanFace,
  Landmark,
  Brain,
  Activity,
  BarChart3,
  type LucideIcon,
} from "lucide-react";
import SectionShell from "./SectionShell";

type Module = {
  icon: LucideIcon;
  title: string;
  tag: string;
  purpose: string;
  why: string;
  role: string;
  accent: "cyan" | "purple";
};

const modules: Module[] = [
  {
    icon: Video,
    title: "Video Acquisition",
    tag: "OpenCV",
    purpose:
      "Captures classroom video streams for real-time AI analysis.",
    why:
      "Reliable video acquisition with efficient frame processing.",
    role:
      "Provides the initial input for the AegisVision pipeline.",
    accent: "cyan",
  },

  {
    icon: ScanFace,
    title: "Face Detection",
    tag: "YOLOv8",
    purpose:
      "Detects every student face inside each classroom frame.",
    why:
      "YOLOv8 offers fast and highly accurate real-time detection.",
    role:
      "Supplies face regions for subsequent analysis.",
    accent: "purple",
  },

  {
    icon: Landmark,
    title: "Face Mesh",
    tag: "MediaPipe",
    purpose:
      "Extracts 468 facial landmarks from detected faces.",
    why:
      "Lightweight with exceptional landmark precision.",
    role:
      "Provides detailed facial geometry.",
    accent: "cyan",
  },

  {
    icon: Brain,
    title: "Feature Extraction",
    tag: "EAR • MAR • Head Pose • Gaze",
    purpose:
      "Converts facial landmarks into behavioural features.",
    why:
      "Creates meaningful numerical inputs for ML.",
    role:
      "Generates EAR, MAR, Head Pose and Gaze.",
    accent: "purple",
  },

  {
    icon: Activity,
    title: "Behavior Classification",
    tag: "XGBoost",
    purpose:
      "Predicts the behavioural state of every student.",
    why:
      "High accuracy with fast prediction speed.",
    role:
      "Classifies students as attentive or distracted.",
    accent: "cyan",
  },

  {
    icon: BarChart3,
    title: "Attention Analytics",
    tag: "Dashboard",
    purpose:
      "Visualizes classroom attention statistics.",
    why:
      "Transforms predictions into actionable insights.",
    role:
      "Displays dashboards and attention trends.",
    accent: "purple",
  },
];

const accentColor = {
  cyan: {
    text: "text-cyan-400",
    border: "border-cyan-400/30",
    glow: "shadow-[0_0_30px_rgba(34,211,238,.25)]",
  },

  purple: {
    text: "text-purple-400",
    border: "border-purple-400/30",
    glow: "shadow-[0_0_30px_rgba(168,85,247,.25)]",
  },
};

const cardVariants: Variants = {
  initial: {},

  hover: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const iconVariants: Variants = {
  initial: {
    scale: 1,
    rotate: 0,
    opacity: 1,
  },

  hover: {
    scale: 0,
    rotate: 180,
    opacity: 0,
    transition: {
      duration: 0.35,
    },
  },
};

const infoVariants: Variants = {
  initial: {
    opacity: 1,
    y: 0,
  },

  hover: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.25,
    },
  },
};

const panelVariants: Variants = {
  initial: {
    y: "100%",
  },

  hover: {
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const itemVariants: Variants = {
  initial: {
    opacity: 0,
    y: 18,
  },

  hover: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
    },
  },
};

export default function CoreModules() {
  return (
    <SectionShell
      id="modules"
      eyebrow="Core Modules"
      title={
        <>
          AI <span className="neon-text">Core Modules</span>
        </>
      }
      subtitle="Hover each module to explore its purpose in the AegisVision pipeline."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m, i) => (
          <motion.article
            key={m.title}
            variants={cardVariants}
            initial="initial"
            whileHover="hover"
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
            }}
            className={`group relative h-[360px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 ${accentColor[m.accent].glow}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

            {/* NORMAL VIEW */}

            <div className="flex h-full flex-col items-center justify-center px-8 text-center">

              <motion.div
                variants={iconVariants}
                className={`mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border bg-white/5 ${accentColor[m.accent].border}`}
              >
                <m.icon
                  className={`h-10 w-10 ${accentColor[m.accent].text}`}
                />
              </motion.div>

              <motion.div
                variants={infoVariants}
                className="space-y-5"
              >

                <h3 className="font-display text-2xl font-semibold text-white">
                  {m.title}
                </h3>

                <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-300">
                  {m.tag}
                </div>
              </motion.div>

              {/* Hover Panel */}
              <motion.div
                variants={panelVariants}
                className="absolute inset-0 flex flex-col justify-between bg-black/70 backdrop-blur-2xl p-7"
              >
                {/* Watermark Icon */}
                <div className="absolute top-5 right-5 opacity-10">
                  <m.icon
                    className={`h-24 w-24 ${accentColor[m.accent].text}`}
                  />
                </div>

                <div className="space-y-6 relative z-10">

                  {/* Purpose */}
                  <motion.div variants={itemVariants}>
                    <h4
                      className={`mb-2 text-xs font-semibold uppercase tracking-[0.25em] ${accentColor[m.accent].text}`}
                    >
                      Purpose
                    </h4>

                    <p className="text-sm leading-6 text-slate-300">
                      {m.purpose}
                    </p>
                  </motion.div>

                  {/* Why Chosen */}
                  <motion.div variants={itemVariants}>
                    <h4
                      className={`mb-2 text-xs font-semibold uppercase tracking-[0.25em] ${accentColor[m.accent].text}`}
                    >
                      Why Chosen
                    </h4>

                    <p className="text-sm leading-6 text-slate-300">
                      {m.why}
                    </p>
                  </motion.div>

                  {/* Role */}
                  <motion.div variants={itemVariants}>
                    <h4
                      className={`mb-2 text-xs font-semibold uppercase tracking-[0.25em] ${accentColor[m.accent].text}`}
                    >
                      Role
                    </h4>

                    <p className="text-sm leading-6 text-slate-300">
                      {m.role}
                    </p>
                  </motion.div>

                </div>

                {/* Animated Bottom Line */}
                <motion.div
                  initial={{ width: 0 }}
                  variants={{
                    hover: {
                      width: "100%",
                      transition: {
                        duration: 0.5,
                      },
                    },
                  }}
                  className={`h-[2px] rounded-full ${
                    m.accent === "cyan"
                      ? "bg-gradient-to-r from-cyan-400 to-blue-400"
                      : "bg-gradient-to-r from-purple-400 to-pink-400"
                  }`}
                />

              </motion.div>

              {/* Animated Border */}
              <div
                className={`pointer-events-none absolute inset-0 rounded-3xl border opacity-0 transition-all duration-500 group-hover:opacity-100 ${
                  m.accent === "cyan"
                    ? "border-cyan-400/40 shadow-[0_0_40px_rgba(34,211,238,.18)]"
                    : "border-purple-400/40 shadow-[0_0_40px_rgba(168,85,247,.18)]"
                }`}
              ></div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}