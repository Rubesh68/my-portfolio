
import { motion } from "motion/react";
import { GraduationCap, Code2, Lightbulb, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Development",
    description: "Building responsive websites and practical applications.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Exploring programming, algorithms, and new technologies.",
  },
  {
    icon: Rocket,
    title: "Innovation",
    description: "Interested in AI, machine learning, and real-world solutions.",
  },
];

function About() {
  return (
    <section className="bg-[#08090d] px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            About <span className="text-cyan-400">Me.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            I'm a Computer Science and Engineering student passionate about
            software development, problem-solving, and exploring emerging
            technologies. I enjoy turning ideas into useful applications and
            continuously improving my technical skills.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
              <GraduationCap size={25} />
            </div>

            <h3 className="mb-3 text-xl font-semibold">Education</h3>

            <p className="text-lg font-medium text-white">
              B.E. Computer Science and Engineering
            </p>

            <p className="mt-2 text-gray-400">
              Alagappa Chettiar Government College of Engineering and
              Technology, Karaikudi
            </p>

            <p className="mt-4 text-sm text-cyan-400">
              Expected Graduation: 2028
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
          >
            <h3 className="mb-5 text-xl font-semibold">What I Enjoy</h3>

            <div className="space-y-5">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h4 className="font-medium text-white">{item.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
