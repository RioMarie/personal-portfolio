import { ExternalLink } from 'lucide-react'

const certs = [
  {
    title: 'Data Science Tools',
    issuer: 'Cognitive Class',
    issued: 'Sep 2022',
    credentialId: '751bfc0cf6ed409aaa360f5540f176fc',
    link: 'https://courses.cognitiveclass.ai/certificates/751bfc0cf6ed409aaa360f5540f176fc',
  },
  {
    title: 'Data Science 101',
    issuer: 'Cognitive Class',
    issued: 'Sep 2022',
    credentialId: '86b5d34bc43f47b79d86b137db8cb53c',
    link: 'https://courses.cognitiveclass.ai/certificates/86b5d34bc43f47b79d86b137db8cb53c',
  },
  {
    title: 'Python 101 for Data Science',
    issuer: 'Cognitive Class',
    issued: 'Sep 2022',
    credentialId: '62ad0f44fc2546f6987a61cc8c264eae',
    link: 'https://courses.cognitiveclass.ai/certificates/62ad0f44fc2546f6987a61cc8c264eae',
  },
  {
    title: 'HTML / CSS',
    issuer: 'TestDome',
    issued: 'Jun 2021',
    credentialId: 'a7b2f3ec48ed40d6bcb6f31b300e1031',
    link: 'https://www.testdome.com/certificates/a7b2f3ec48ed40d6bcb6f31b300e1031',
  },
  {
    title: 'SQL',
    issuer: 'TestDome',
    issued: 'Jun 2021',
    credentialId: '0d273487913a4d22846ea02e21163b60',
    link: 'https://www.testdome.com/certificates/0d273487913a4d22846ea02e21163b60',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-white/50">
      <div className="max-w-5xl mx-auto px-6">
        <p className="section-subline">Credentials</p>
        <h2 className="section-heading">Certifications</h2>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((c) => (
            <div
              key={c.credentialId}
              className="rounded-2xl border border-blush/40 bg-cream/60 p-5 flex flex-col gap-2 hover:shadow-sm transition-shadow"
            >
              <p className="text-xs text-coral font-medium tracking-wide uppercase">
                {c.issuer} · {c.issued}
              </p>
              <h3 className="font-display text-lg text-charcoal leading-snug flex-1">
                {c.title}
              </h3>
              <p className="text-xs text-muted/50 font-mono truncate">{c.credentialId}</p>
              <a
                href={c.link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-sm text-coral hover:text-rose font-medium mt-1 w-fit"
              >
                View Credential <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
