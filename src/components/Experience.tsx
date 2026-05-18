const jobs = [
  {
    role: "Software Engineer",
    company: "ClinkIT Solutions",
    period: "2024 – Present",
    highlights: [
      "Owned ~50% of front-end modules for an enterprise FMCG performance monitoring app (Angular,TypeScript, NgRx, 50–200 active users)",
      "Resolved offline data challenges via IndexedDB, eliminating client-reported connectivity issues",
      "Managed 3 UAT cycles — coordinating with client stakeholders and translating feedback into solutions",
      "Designed & built a public launch website for an international client",
      "Built, designed, and gathered requirements for a Restaurant Manager Portal using (Angular, TypeScript, Touch-based first experience) for an AI-powered restaurant platform.",
      "Built UI for a conversational AI chat app enabling natural-language queries against company data",
      // 'Co-led technical interviews for 3 React developer candidates',
      "Contributed to client proposals and scoping work alongside account managers to bridge the gap between technical feasibility and business requirements.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "FactSet",
    period: "Feb – Apr 2023",
    highlights: [
      "Led front-end development of FactSeat — a shuttle reservation system for FactSet employees — using React",
      "Owned UI/UX design and implementation end-to-end within the internship period",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white/50">
      <div className="max-w-5xl mx-auto px-6">
        <p className="section-subline">Where I've worked</p>
        <h2 className="section-heading">Experience</h2>

        <div className="mt-12 flex flex-col gap-12">
          {jobs.map((j) => (
            <div
              key={j.company}
              className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-8"
            >
              <div>
                <p className="text-sm text-muted">{j.period}</p>
                <p className="text-coral font-medium mt-1">{j.company}</p>
              </div>
              <div>
                <h3 className="font-display text-xl text-charcoal mb-4">
                  {j.role}
                </h3>
                <ul className="flex flex-col gap-2">
                  {j.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 text-sm text-muted leading-relaxed"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-coral/60 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
