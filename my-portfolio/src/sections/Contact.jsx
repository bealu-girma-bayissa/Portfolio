import { useState } from "react";
import { personalInfo } from "../data/personalInfo.js";
import AnimatedSection from "../components/AnimatedSection.jsx";
import { useInView } from "../hooks/useInView.js";

function IconEmail({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconPin({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconCopy({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function IconCheck({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconGitHub({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function IconLinkedIn({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconSend({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function CopyableContactCard({ icon, label, value, href, onCopy, copied }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-primary-500/50 transition-all duration-300 group shadow-sm">
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        <div className="w-10 h-10 rounded-lg bg-primary-600/15 border border-primary-500/20 flex items-center justify-center text-primary-400 flex-shrink-0">
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">{label}</p>
          {href ? (
            <a href={href} className="text-white font-medium text-sm sm:text-base truncate block hover:text-primary-300 transition-colors">
              {value}
            </a>
          ) : (
            <p className="text-white font-medium text-sm sm:text-base truncate">{value}</p>
          )}
        </div>
      </div>
      {onCopy && (
        <button
          type="button"
          onClick={onCopy}
          aria-label={`Copy ${label}`}
          title={`Copy ${label} to clipboard`}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex-shrink-0 ml-3 ${copied ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400" : "bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white"}`}
        >
          {copied ? <><IconCheck className="w-3.5 h-3.5" /><span>Copied!</span></> : <><IconCopy className="w-3.5 h-3.5" /><span className="hidden sm:inline">Copy</span></>}
        </button>
      )}
    </div>
  );
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errors, setErrors] = useState({});
  const { ref: sectionRef, isVisible } = useInView({ threshold: 0.05 });

  const emailAddress = personalInfo.email?.replace(/^mailto:/, "") || "";

  const copyEmail = async () => {
    if (!emailAddress || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const message = formData.get("message")?.toString().trim();
    const subject = formData.get("subject")?.toString().trim() || "Portfolio Inquiry";

    const nextErrors = {};
    if (!name) nextErrors.name = "Please enter your name";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address";
    }
    if (!message) nextErrors.message = "Please write a message";

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    if (!emailAddress) {
      setErrors({ form: "The portfolio email address has not been configured yet." });
      return;
    }

    setErrors({});
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 px-4 bg-slate-950 text-white overflow-hidden">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary-700/15 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-700/15 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary-500 rounded-full" />
            <span className="text-primary-400 text-xs sm:text-sm font-semibold uppercase tracking-widest">Contact & Opportunities</span>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <AnimatedSection delay={80}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4 tracking-tight">
                Let's build something{" "}
                <span className="bg-gradient-to-r from-primary-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">impactful</span>
              </h2>
              <p className="text-slate-400 text-base leading-relaxed mb-8">
                {personalInfo.shortBio} Feel free to get in touch about software projects, learning opportunities, or collaboration.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={160}>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-800 border border-slate-700 mb-8">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-400" />
                <span className="text-slate-300 text-xs sm:text-sm font-semibold">Open to relevant opportunities</span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={240}>
              <div className="space-y-3.5 mb-8">
                {emailAddress && (
                  <CopyableContactCard
                    icon={<IconEmail />}
                    label="Email"
                    value={emailAddress}
                    href={`mailto:${emailAddress}`}
                    onCopy={copyEmail}
                    copied={copiedEmail}
                  />
                )}
                <CopyableContactCard
                  icon={<IconPin />}
                  label="Location"
                  value={personalInfo.location || "Ethiopia"}
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={320}>
              <div className="flex flex-wrap gap-3">
                {personalInfo.github && (
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 transition-all text-sm font-semibold">
                    <IconGitHub className="w-4 h-4" /><span>GitHub</span>
                  </a>
                )}
                {personalInfo.linkedin && (
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-all text-sm font-semibold">
                    <IconLinkedIn className="w-4 h-4" /><span>LinkedIn</span>
                  </a>
                )}
              </div>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-7">
            <AnimatedSection delay={140}>
              <div className={`relative rounded-3xl border transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} bg-slate-900/80 border-slate-800 backdrop-blur-xl p-8 sm:p-10 shadow-2xl`}>
                <div className="absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-primary-500/70 to-transparent" />
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-1.5 tracking-tight">Send a Message</h3>
                  <p className="text-slate-400 text-sm">This form prepares a message in your default email application. It does not send email directly from the website.</p>
                </div>

                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-2xl mb-4">✓</div>
                    <h4 className="text-white font-bold text-xl mb-1.5">Email draft prepared</h4>
                    <p className="text-slate-400 text-sm max-w-sm mb-4">Check your email application and send the message from there. The website cannot confirm delivery.</p>
                    <button type="button" onClick={() => setSubmitted(false)} className="px-4 py-1.5 rounded-lg bg-slate-800 text-xs font-semibold text-primary-400 hover:text-white hover:bg-slate-700 transition-colors">Prepare another message</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Name <span className="text-primary-400">*</span></label>
                        <input id="contact-name" name="name" type="text" required autoComplete="name" onChange={() => clearError("name")} placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} className={`w-full bg-slate-950/70 border rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-slate-500 focus:outline-none transition-all ${errors.name ? "border-red-500" : "border-slate-800 focus:border-primary-500"}`} />
                        {errors.name && <p id="contact-name-error" role="alert" className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Email <span className="text-primary-400">*</span></label>
                        <input id="contact-email" name="email" type="email" required autoComplete="email" onChange={() => clearError("email")} placeholder="your.email@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} className={`w-full bg-slate-950/70 border rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-slate-500 focus:outline-none transition-all ${errors.email ? "border-red-500" : "border-slate-800 focus:border-primary-500"}`} />
                        {errors.email && <p id="contact-email-error" role="alert" className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Subject</label>
                      <input id="contact-subject" name="subject" type="text" placeholder="Project inquiry / opportunity" className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-all" />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Message <span className="text-primary-400">*</span></label>
                      <textarea id="contact-message" name="message" rows={4} required onChange={() => clearError("message")} placeholder="Write your message..." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} className={`w-full bg-slate-950/70 border rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-slate-500 focus:outline-none transition-all resize-none ${errors.message ? "border-red-500" : "border-slate-800 focus:border-primary-500"}`} />
                      {errors.message && <p id="contact-message-error" role="alert" className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
                    </div>
                    {errors.form && <p role="alert" className="text-red-400 text-sm">{errors.form}</p>}

                    <button type="submit" className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-500 active:bg-primary-700 text-white font-semibold text-sm sm:text-base transition-all shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-slate-950">
                      <IconSend className="w-4 h-4" /><span>Open Email Draft</span>
                    </button>
                  </form>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
