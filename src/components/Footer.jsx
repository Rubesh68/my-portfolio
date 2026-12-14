
import { ArrowUp, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08090d] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">
        <a href="#home" className="text-2xl font-bold tracking-tight">
          RUBESH<span className="text-cyan-400">.</span>
        </a>

        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} All rights reserved.
          Built with <Heart size={14} className="mx-1 inline text-cyan-400" /> by me.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Rubesh68"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-gray-400 transition hover:text-cyan-400"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/rubesh-s-0a6a67402?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-gray-400 transition hover:text-cyan-400"
          >
            <FaLinkedin size={20} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-full border border-white/10 p-2 text-gray-400 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
