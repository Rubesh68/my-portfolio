
import { motion } from "motion/react";
import {
  Trophy,
  Award,
  BrainCircuit,
  GraduationCap,
  Star,
} from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    category: "Competition",
    title: "Second Prize – Thiran",
    description:
      "Secured second prize for a Sign Language Translator project developed using Machine Learning as part of a team.",
    highlight: "2nd Prize",
  },
  {
    icon: BrainCircuit,
    category: "Technical Workshop",
    title: "AI Workshop – NIT Trichy",
    description:
      "Participated in an Artificial Intelligence and Machine Learning workshop at NIT Tiruchirappalli.",
    highlight: "AI & ML",
  },
  {
    icon: GraduationCap,
    category: "Technical Learning",
    title: "AI Workshop – CSE Department",
    description:
      "Participated in a technical workshop organized by the Computer Science and Engineering Department.",
    highlight: "Technical Learning",
  },
];

function Achievements() {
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
            Milestones & Recognition
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Achievements <span className="text-cyan-400">& Awards.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            Some milestones from my technical journey, competitions,
            and continuous learning experiences.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -7 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-cyan-400/40"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                    <Icon size={24} />
                  </div>

                  <Star
                    size={19}
                    className="text-gray-600 transition-colors group-hover:text-cyan-400"
                  />
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  {item.category}
                </p>

                <h3 className="mb-4 text-xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="min-h-24 text-sm leading-7 text-gray-400">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-cyan-400">
                    <Award size={17} />
                    {item.highlight}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
