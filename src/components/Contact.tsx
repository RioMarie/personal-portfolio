import { Mail, Linkedin } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <p className="section-subline">Let's connect</p>
        <h2 className="section-heading">Get In Touch</h2>

        <div className="mt-12 max-w-lg">
          <p className="text-muted leading-relaxed mb-10">
            I'm always open to interesting projects and opportunities. Whether you have a role in
            mind, a side project to collaborate on, or just want to say hi — reach out.
          </p>

          <div className="flex flex-col gap-5">
            <a
              href="mailto:riomariepjunio@gmail.com"
              className="flex items-center gap-4 group"
            >
              <span className="w-10 h-10 rounded-full bg-coral/10 flex items-center justify-center group-hover:bg-coral/20 transition-colors">
                <Mail size={18} className="text-coral" />
              </span>
              <span className="text-charcoal group-hover:text-coral transition-colors">
                riomariepjunio@gmail.com
              </span>
            </a>

            <a
              href="https://linkedin.com/in/rio-junio"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group"
            >
              <span className="w-10 h-10 rounded-full bg-coral/10 flex items-center justify-center group-hover:bg-coral/20 transition-colors">
                <Linkedin size={18} className="text-coral" />
              </span>
              <span className="text-charcoal group-hover:text-coral transition-colors">
                linkedin.com/in/rio-junio
              </span>
            </a>
          </div>

          {/* Simple contact form */}
          <form className="mt-14 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Name"
                className="bg-white/70 border border-blush/50 rounded-xl px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-coral transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                className="bg-white/70 border border-blush/50 rounded-xl px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-coral transition-colors"
              />
            </div>
            <textarea
              rows={5}
              placeholder="Message"
              className="bg-white/70 border border-blush/50 rounded-xl px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-coral transition-colors resize-none"
            />
            <button
              type="submit"
              className="self-start bg-coral text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-rose transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
