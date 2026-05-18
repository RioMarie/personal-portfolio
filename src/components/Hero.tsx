import { Github, Linkedin, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center pt-14">
      <div className="max-w-5xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div className="order-2 md:order-1">
          <p className="text-coral text-sm tracking-widest uppercase mb-4 font-medium">
            Software Engineer
          </p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight text-charcoal mb-6">
            Hi, I'm <span className="italic text-coral">Rio.</span>
          </h1>
          <p className="text-muted leading-relaxed mb-8 max-w-md">
            Software Engineer strong focused on Front-end engineering with 3
            years of experience who consistently operates beyond the technical
            brief. I own things end-to-end, move fast, and do my best work when
            trusted with real responsibility.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="#projects"
              className="bg-coral text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-rose transition-colors"
            >
              View My Work
            </a>
            <a
              href="/Rio_Marie_Junio_Resume_May_2026.pdf"
              download
              className="border border-coral text-coral px-6 py-3 rounded-full text-sm font-medium hover:bg-coral/10 transition-colors"
            >
              Download Resume
            </a>
          </div>
          <div className="flex gap-4 mt-8">
            <a
              href="https://linkedin.com/in/rio-junio"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-coral transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com/RioMarie"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-coral transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
          </div>
        </div>

        {/* Photo placeholder */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-blush/30 overflow-hidden">
              <img
                src="/photo.jpg"
                alt="Rio Marie Junio"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Decorative ring */}
            <div className="absolute -inset-3 rounded-full border border-blush/30 -z-10" />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#skills"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted/50 hover:text-coral transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
