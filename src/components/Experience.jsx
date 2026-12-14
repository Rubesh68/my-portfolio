
import { motion } from "motion/react";
import { BriefcaseBusiness, Users, Code2 } from "lucide-react";

const experiences = [
  {
    role: "Web Development Intern",
    organization: "Wheeltrix",
    period: "1 Month",
    type: "Internship",
    icon: BriefcaseBusiness,
    description:
      "Completed a one-month internship gaining practical exposure to web development, working with development concepts and improving technical skills.",
    skills: ["Web Development", "Frontend", "Programming"],
  },
  
  {
    role: "Technical Project Developer",
    organization: "Academic & Personal Projects",
    period: "Ongoing",
    type: "Project Experience",
    icon: Code2,
    description:
      "Worked on practical projects involving AI-based traffic management, machine learning, web development, and application development.",
    skills: ["Python", "React", "Java", "Machine Learning"],
  },
];

function Experience() {
  return (
    <section className="bg-[#08090d] px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Journey
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Experience <span className="text-cyan-400">& Journey.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            My journey through internships, leadership responsibilities,
            and hands-on technical projects.
          </p>
        </motion.div>

        <div className="relative ml-3 border-l border-cyan-400/20 pl-8 md:ml-6 md:pl-12">
          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative mb-12 last:mb-0"
              >
                <div className="absolute -left-[43px] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/40 bg-[#08090d] text-cyan-400 md:-left-[57px]">
                  <Icon size={15} />
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-cyan-400/40 md:p-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-400">
                      {item.type}
                    </span>

                    <span className="text-sm text-gray-500">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white md:text-2xl">
                    {item.role}
                  </h3>

                  <p className="mt-2 font-medium text-cyan-400">
                    {item.organization}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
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

export default Experience;
