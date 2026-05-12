import { ExternalLink } from "lucide-react";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  link?: string;
  placeholder?: boolean;
}

const projects: Project[] = [
  {
    title: "Sopistikada Galleria",
    subtitle: "Web Design",
    description: "Designed an e-commerce site showcasing arts.",
    tags: ["HTML", "CSS", "JS Animate"],
    link: "https://riomarie.github.io/Sopistikada-Galleria/",
  },
  {
    title: "FactSeat",
    subtitle: "FactSet Internship · Feb – Apr 2023",
    description:
      "Led front-end development of a shuttle reservation system for FactSet employees. Owned UI/UX design and implementation end-to-end within the internship period.",
    tags: ["React", "Rest API Integration", "UI/UX Design"],
  },
  {
    title: "More Coming Soon",
    subtitle: "Side Projects",
    description:
      "Always building. Check back here for upcoming side projects and experiments.",
    tags: [],
    placeholder: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <p className="section-subline">Selected work</p>
        <h2 className="section-heading">Projects</h2>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`rounded-2xl p-6 border flex flex-col gap-4 transition-shadow hover:shadow-md ${
                p.placeholder
                  ? "border-dashed border-blush/60 bg-cream/50"
                  : "border-blush/40 bg-white/70"
              }`}
            >
              <div>
                <p className="text-xs text-coral font-medium tracking-wide uppercase mb-1">
                  {p.subtitle}
                </p>
                <h3 className="font-display text-xl text-charcoal">
                  {p.title}
                </h3>
              </div>
              <p
                className={`text-sm leading-relaxed flex-1 ${p.placeholder ? "text-muted/60 italic" : "text-muted"}`}
              >
                {p.description}
              </p>
              {p.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-blush/30 text-rose px-2 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {p.link && !p.placeholder && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-sm text-coral hover:text-rose font-medium mt-auto"
                >
                  View Live <ExternalLink size={14} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
