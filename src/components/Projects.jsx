import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "AI-Based Adaptive Traffic Signal",
    category: "Artificial Intelligence",
    description:
      "An intelligent traffic management system that detects vehicles using YOLO and dynamically adjusts traffic signal timing based on vehicle density.",
    technologies: ["Python", "YOLO", "FastAPI", "Computer Vision"],
    github: "https://github.com/Rubesh68",
    featured: true,
  },
  {
    number: "02",
    title: "Women Safety Application",
    category: "Mobile Application",
    description:
      "A safety application designed to send emergency alerts, share live location, and contact trusted emergency contacts.",
    technologies: ["Java", "Firebase", "Android"],
    github: "https://github.com/Rubesh68",
  },
  {
    number: "03",
    title: "Sign Language Translator",
    category: "Machine Learning",
    description:
      "A machine learning project designed to recognize sign language gestures and translate them into understandable output.",
    technologies: ["Python", "Machine Learning"],
    github: "https://github.com/Rubesh68",
  },
  
  {
    number: "04",
    title: "CSE Department Website",
    category: "Web Development",
    description:
      "A department website project designed to organize and present academic information, activities, and student resources.",
    technologies: ["React", "JavaScript", "CSS", "Node.js"],
    github: "https://github.com/Rubesh68",
  },
];

function Projects() {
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
            My Recent Work
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Featured <span className="text-cyan-400">Projects.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            A collection of projects where I turn ideas into practical
            applications using software development and emerging technologies.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -7 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-cyan-400/40 ${
                project.featured ? "md:col-span-2" : ""
              }`}
            >
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/5 blur-3xl transition-colors group-hover:bg-cyan-400/15" />

              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-widest text-cyan-400">
                    PROJECT / {project.number}
                  </span>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <FaGithub size={19} />
                  </a>
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
                  {project.category}
                </p>

                <h3 className="mb-4 text-2xl font-bold transition-colors group-hover:text-cyan-400">
                  {project.title}
                </h3>

                <p className="mb-7 max-w-2xl text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-2 text-sm font-medium text-cyan-400">
                  View Source
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
