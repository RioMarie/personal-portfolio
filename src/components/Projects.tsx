import { useState } from "react";
import { ExternalLink, Images } from "lucide-react";
import GalleryModal from "./GalleryModal";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  link?: string;
  images?: string[];
  placeholder?: boolean;
}

const projects: Project[] = [
  {
    title: "FactSeat",
    subtitle: "FactSet Internship · Feb – Apr 2023",
    description:
      "Led front-end development of a shuttle reservation system for FactSet employees. Owned UI/UX design and implementation end-to-end within the internship period.",
    tags: ["React", "Rest API Integration", "UI/UX Design"],
  },
  {
    title: "Sopistikada Galleria",
    subtitle: "Web Design",
    description: "Designed an e-commerce site showcasing arts.",
    tags: ["HTML", "CSS", "JS Animate"],
    link: "https://riomarie.github.io/Sopistikada-Galleria/",
    images: [
      "/assets/projects/sopistikada-1.png",
      "/assets/projects/sopistikada-2.png",
      "/assets/projects/sopistikada-3.png",
      "/assets/projects/sopistikada-4.png",
    ],
  },
  {
    title: "Kanbi",
    subtitle: "Full-Stack Side Project",
    description:
      "A Trello-inspired kanban board app with full board, list, and card management. Built with a Python/Flask REST API, PostgreSQL, JWT authentication, and a React + TypeScript + Vite frontend.",
    tags: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Python",
      "Flask",
      "PostgreSQL",
      "Render",
    ],
    link: "https://kanbi-web.onrender.com/",
    images: [
      "/assets/projects/kanbi-1.png",
      "/assets/projects/kanbi-2.png",
      "/assets/projects/kanbi-3.png",
      "/assets/projects/kanbi-4.png",
      "/assets/projects/kanbi-5.png",
    ],
  },
  {
    title: "Minute Meals",
    subtitle: "UI Design",
    description:
      "A food restaurant web UI with multi-page navigation — home, menu, cart, contact, and account. Focused on clean layout and accessible design.",
    tags: ["HTML", "CSS"],
    link: "https://minute-meals-iota.vercel.app/",
    images: [
      "/assets/projects/minute-1.png",
      "/assets/projects/minute-2.png",
      "/assets/projects/minute-3.png",
    ],
  },
  {
    title: "Landing Page",
    subtitle: "UI Design",
    description: "A clean, visually focused landing page design.",
    tags: ["HTML", "CSS"],
    images: ["/assets/projects/landing-page1.jpg"],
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
  const [gallery, setGallery] = useState<{ project: Project } | null>(null);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <p className="section-subline">Selected work</p>
        <h2 className="section-heading">Projects</h2>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`rounded-2xl border flex flex-col overflow-hidden transition-shadow hover:shadow-md ${
                p.placeholder
                  ? "border-dashed border-blush/60 bg-cream/50"
                  : "border-blush/40 bg-white/70"
              }`}
            >
              {/* Thumbnail */}
              {p.images && p.images.length > 0 && (
                <button
                  className="relative group overflow-hidden bg-cream"
                  onClick={() => setGallery({ project: p })}
                  aria-label={`View ${p.title} gallery`}
                >
                  <img
                    src={p.images[0]}
                    alt={`${p.title} preview`}
                    className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 text-white text-sm font-medium bg-charcoal/60 px-3 py-1.5 rounded-full">
                      <Images size={14} /> View Gallery
                    </span>
                  </div>
                </button>
              )}

              {/* Content */}
              <div className="p-6 flex flex-col gap-4 flex-1">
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
            </div>
          ))}
        </div>
      </div>

      {gallery && (
        <GalleryModal
          images={gallery.project.images!}
          title={gallery.project.title}
          onClose={() => setGallery(null)}
        />
      )}
    </section>
  );
}
