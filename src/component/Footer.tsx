
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-border-default bg-bg-main px-6 py-8 mt-4">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between ">

          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold tracking-tight text-text-primary">
              MEOBIT<span className="text-accent">.</span>
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Building ideas into digital experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            <a href="https://github.com/" target="_blank" rel="noreferrer"
              aria-label="GitHub"
              className="text-text-muted transition hover:text-accent">
              <FaGithub size={19} />
            </a>

            <a href="https://linkedin.com/" target="_blank" rel="noreferrer"
              aria-label="LinkedIn"
              className="text-text-muted transition hover:text-accent">
              <FaLinkedin size={19} />
            </a>

            <a href="mailto:your@email.com"
              aria-label="Email"
              className="text-text-muted transition hover:text-accent">
              <Mail size={19} />
            </a>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="rounded-full border border-border-default p-2 text-text-secondary transition hover:border-accent hover:text-accent"
            >
              <ArrowUp size={17} />
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col gap-2 border-t border-border-default pt-5 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MEOBIT. All rights reserved.</p>
          <p>Designed & built with care.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
