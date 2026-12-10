import React from 'react'
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const SocialLink = () => {
  return (
    <>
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
    </div>
    </>
  )
}

export default SocialLink