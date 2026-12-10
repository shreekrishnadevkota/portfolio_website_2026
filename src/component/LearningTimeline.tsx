
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const milestones = [
  {
    year: "2026",
    title: "Modern Web Development",
    description:
      "Expanded my development skills and started building interactive web applications and backend APIs.",
    technologies: ["JavaScript", "React", "Express.js", "Tailwind CSS"],
    side: "left",
  },
  {
    year: "2nd Semester",
    title: "Programming Foundations",
    description:
      "Learned object-oriented programming concepts and their practical implementation using Java.",
    technologies: ["Java", "OOP"],
    side: "right",
  },
  {
  year: "2026",
  title: "Data Structures & Algorithms",
  description:
    "Studied the theoretical foundations of data structures and algorithms, developing an understanding of how data is organized and how algorithms solve computational problems.",
  technologies: ["DSA", "Algorithm Fundamentals", "Data Structures"],
  side: "right",
},
  {
    year: "May 21, 2025",
    title: "The Beginning",
    description:
      "Started my BIT journey and took my first steps into web development by learning its core building blocks.",
    technologies: ["HTML", "CSS"],
    side: "left",
  },
];

function TimelineItem({
  item,
  index,
  progress,
}: {
  item: (typeof milestones)[number];
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const start = index * 0.28;

  const opacity = useTransform(
    progress,
    [start, start + 0.12],
    [0.2, 1]
  );

  const y = useTransform(
    progress,
    [start, start + 0.12],
    [35, 0]
  );

  return (
    <motion.div
      style={{ opacity, y }}
      className={`relative grid grid-cols-[1fr_40px_1fr] items-center gap-4 py-16 md:py-24`}
    >
      {/* Left content */}
      <div className={item.side === "left" ? "text-right" : ""}>
        {item.side === "left" && (
          <div className="ml-auto max-w-sm">
            <p className="mb-2 text-sm font-medium text-accent">
              {item.year}
            </p>

            <h3 className="text-xl font-semibold text-text-primary md:text-2xl">
              {item.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {item.description}
            </p>

            <div className="mt-4 flex flex-wrap justify-end gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border-default bg-bg-card px-3 py-1.5 text-xs text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Timeline node */}
      <div className="relative z-10 flex justify-center">
        <div className="h-4 w-4 rounded-full border-[3px] border-accent bg-bg-main shadow-[0_0_18px_rgba(111,145,168,0.5)]" />
      </div>

      {/* Right content */}
      <div>
        {item.side === "right" && (
          <div className="max-w-sm">
            <p className="mb-2 text-sm font-medium text-accent">
              {item.year}
            </p>

            <h3 className="text-xl font-semibold text-text-primary md:text-2xl">
              {item.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {item.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border-default bg-bg-card px-3 py-1.5 text-xs text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function LearningTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 70%"],
  });

  const lineLength = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 1]
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-bg-main px-5 py-24 md:px-12"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-16">
          <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">
            My Journey
          </p>

          <h2 className="text-3xl font-bold text-text-primary md:text-5xl">
            Learning & Experience
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-7 text-text-secondary">
            Every skill is another step forward. Here's how my
            development journey has evolved.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Background line */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M500 0 C500 180 500 220 500 300 S500 430 500 500 S500 680 500 750 S500 900 500 1000"
              stroke="#293541"
              strokeWidth="2"
            />

            {/* Animated line */}
            <motion.path
              d="M500 0 C500 180 500 220 500 300 S500 430 500 500 S500 680 500 750 S500 900 500 1000"
              stroke="#6F91A8"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: lineLength }}
            />
          </svg>

          <div className="relative">
            {milestones.map((item, index) => (
              <TimelineItem
                key={item.year}
                item={item}
                index={index}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>

        <p className="mt-12 text-center text-xs text-text-muted">
          Still learning. Still building.
        </p>
      </div>
    </section>
  );
}
