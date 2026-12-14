
import { motion } from "motion/react";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactLinks = [
  {
    icon: FaGithub,
    label: "GitHub",
    value: "Explore my repositories",
    url: "https://github.com/Rubesh68",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Let's connect professionally",
    url: "https://www.linkedin.com/in/rubesh-s-0a6a67402?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];

function Contact() {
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
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Let's Work <span className="text-cyan-400">Together.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            Have an opportunity, project idea, or just want to connect?
            Feel free to reach out. I'm always open to learning and
            collaborating.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
              <Mail size={27} />
            </div>

            <h3 className="text-2xl font-bold">Let's talk!</h3>

            <p className="mt-4 leading-7 text-gray-400">
              I'm interested in internships, software development
              opportunities, and exciting technical collaborations.
            </p>

            <a
              href="mailto:yourmail@example.com"
              className="mt-7 inline-flex items-center gap-2 font-medium text-cyan-400 transition hover:text-white"
            >
              rbesh460@gmail.com
              <ArrowUpRight size={18} />
            </a>

            <div className="mt-8 flex items-center gap-3 text-sm text-gray-400">
              <MapPin size={18} className="text-cyan-400" />
              Tamil Nadu, India
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
          >
            <h3 className="mb-6 text-2xl font-bold">
              Connect With Me
            </h3>

            <div className="space-y-4">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.04]"
                  >
                    <div className="flex items-center gap-4">
                      <Icon size={25} className="text-cyan-400" />

                      <div>
                        <h4 className="font-semibold text-white">
                          {item.label}
                        </h4>
                        <p className="mt-1 text-sm text-gray-400">
                          {item.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-gray-500"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
