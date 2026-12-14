import { motion } from "motion/react";

import {
  ArrowDownRight,
  Download,
  Sparkles,
  Code2,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >

          {/* Availability */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm text-green-400">
              Open to Internship Opportunities
            </span>
          </div>

          {/* Introduction */}
          <p className="mb-4 text-lg font-medium text-violet-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl xl:text-7xl">
            RUBESH S
            <span className="text-violet-500">.</span>
          </h1>

          {/* Developer title */}
          <div className="mt-5 flex flex-wrap items-center gap-2 text-2xl font-semibold sm:text-3xl">
            <span className="text-gray-400">I'm a</span>

            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent"
            >
              Software Developer
            </motion.span>
          </div>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400">
            I'm a Computer Science and Engineering student passionate
            about building modern web applications and intelligent
            solutions. I enjoy exploring software development,
            artificial intelligence and emerging technologies.
          </p>

          {/* Education */}
          <div className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <Code2 size={17} className="text-violet-400" />
            B.E. Computer Science and Engineering
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 rounded-full bg-violet-600 px-7 py-3.5 font-semibold transition duration-300 hover:-translate-y-1 hover:bg-violet-500"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="#projects"
              className="flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-violet-500 hover:text-violet-400"
            >
              View Projects
              <ArrowDownRight size={18} />
            </a>

          </div>

          {/* Social links */}
          <div className="mt-10 flex items-center gap-5">
            <span className="text-sm text-gray-500">
              Find me on
            </span>

            <a
              href="https://github.com/Rubesh68"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 transition hover:text-white"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/rubesh-s-0a6a67402?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 transition hover:text-blue-400"
            >
              <FaLinkedin size={22} />
            </a>
          </div>

        </motion.div>

        {/* Right profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="order-1 flex justify-center lg:order-2"
        >

          <div className="relative">

            {/* Outer glow */}
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-violet-600/30 to-blue-500/20 blur-2xl" />

            {/* Image frame */}
            <div className="relative h-[330px] w-[280px] overflow-hidden rounded-[35px] border border-white/10 bg-gradient-to-br from-[#1c1530] to-[#101827] sm:h-[430px] sm:w-[360px]">

              <img
                src="/profile.png"
                alt="My profile"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <p className="text-lg font-semibold text-white">
                  Building the Future
                </p>
                <p className="text-sm text-gray-300">
                  One project at a time.
                </p>
              </div>

            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -left-12 top-12 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#15151f] p-4 shadow-xl sm:flex"
            >
              <div className="rounded-xl bg-violet-500/20 p-3">
                <Code2 className="text-violet-400" size={23} />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  Developer
                </p>
                <p className="text-xs text-gray-400">
                  Problem Solver
                </p>
              </div>
            </motion.div>

            {/* Floating AI badge */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute -bottom-6 -right-8 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#15151f] p-4 shadow-xl"
            >
              <Sparkles className="text-blue-400" size={22} />
              <span className="text-sm font-medium text-white">
                AI Enthusiast
              </span>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
