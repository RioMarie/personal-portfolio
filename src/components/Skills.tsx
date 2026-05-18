const techStack = [
  { label: "React", category: "framework" },
  { label: "Angular", category: "framework" },
  { label: "Next.js", category: "framework" },
  { label: "TypeScript", category: "language" },
  { label: "JavaScript", category: "language" },
  { label: "Tailwind CSS", category: "style" },
  { label: "HTML / CSS", category: "language" },
  { label: "PHP (CodeIgniter)", category: "language" },
  { label: "Python", category: "language" },
  { label: "Flask (Rest API)", category: "framework" },
  { label: "JWT", category: "tool" },
  { label: "SQL", category: "data" },
  { label: "NoSQL", category: "data" },
  { label: "PostgreSQL", category: "data" },
  { label: "MySQL", category: "data" },
  { label: "MSSQL", category: "data" },
  { label: "IndexedDB", category: "data" },
  { label: "Azure Table Storage", category: "data" },
  { label: "NgRx", category: "tool" },
  { label: "TanStack Query", category: "tool" },
  { label: "REST APIs", category: "tool" },
  { label: "PWA / Offline-First", category: "tool" },
  { label: "Figma", category: "tool" },
  { label: "Git / GitHub", category: "tool" },
  { label: "Prompt Engineering", category: "ai" },
  { label: "OpenAI / Anthropic", category: "ai" },
  { label: "Vite", category: "tool" },
  { label: "Render", category: "tool" },
  { label: "Vercel", category: "tool" },
];

const categoryColor: Record<string, string> = {
  framework: "bg-coral/15 text-coral",
  language: "bg-blush/40 text-rose",
  style: "bg-peach/30 text-coral",
  data: "bg-rose/15 text-rose",
  tool: "bg-cream border border-blush text-muted",
  ai: "bg-coral/10 text-coral",
};

const softSkills = [
  "UAT Coordination",
  "Client Communication",
  "Cross-Team Collaboration",
  "Technical Interviews",
  "Proposal Contribution",
  "Client Demos",
  "Agile",
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white/50">
      <div className="max-w-5xl mx-auto px-6">
        <p className="section-subline">What I work with</p>
        <h2 className="section-heading">Skills & Tech Stack</h2>

        <div className="mt-12 flex flex-wrap gap-3">
          {techStack.map((t) => (
            <span key={t.label} className={`pill ${categoryColor[t.category]}`}>
              {t.label}
            </span>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="font-display text-xl text-charcoal mb-5">
            Beyond the Code
          </h3>
          <div className="flex flex-wrap gap-3">
            {softSkills.map((s) => (
              <span
                key={s}
                className="pill bg-cream border border-blush/60 text-muted"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
