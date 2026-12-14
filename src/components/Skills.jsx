
import { motion } from "motion/react";
import {
  Code2,
  Globe,
  Database,
  Terminal,
  Layers,
  BrainCircuit,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Terminal,
    skills: ["C", "Python", "Java"],
  },
  {
    title: "Frontend Development",
    icon: Globe,
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "PostGres"],
  },
  {
    title: "Tools & Technologies",
    icon: Layers,
    skills: ["GitHub", "VS Code"],
  },
  {
    title: "Core Concepts",
    icon: Code2,
    skills: ["Data Structures", "OOP", "Problem Solving"],
  },
  {
    title: "Exploring",
    icon: BrainCircuit,
    skills: ["Artificial Intelligence", "Machine Learning"],
  },
];

function Skills() {
  return (
    <section className="bg-[#08090d] px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Technical Arsenal
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Skills & <span className="text-cyan-400">Technologies.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            Technologies and concepts I use to build applications,
            solve problems, and explore new ideas.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/[0.04]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Icon size={24} />
                </div>

                <h3 className="mb-5 text-lg font-semibold">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-gray-300 transition-colors group-hover:border-cyan-400/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
