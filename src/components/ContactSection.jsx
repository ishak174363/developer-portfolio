import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolioData';
import { handleCardSpotlight } from '../utils/spotlight';

const CURRENT_YEAR = new Date().getFullYear();

export default function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const buildMessageBody = () => {
    const senderName = name.trim() || 'A visitor';
    const senderInfo = contact.trim() ? ` (${contact.trim()})` : '';
    const body =
      message.trim() ||
      'Hi Ishak, I saw your portfolio and would like to discuss a backend / AI project.';
    return `Hi Ishak,\n\nI'm ${senderName}${senderInfo}.\n\n${body}`;
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(buildMessageBody());
    window.open(
      `https://wa.me/${PROFILE.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || 'Client'}`,
  )}&body=${encodeURIComponent(buildMessageBody())}`;

  return (
    <section id="contact" className="relative z-10 pt-20 pb-16 sm:pt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10">
          <div className="font-mono-tech text-xs tracking-[0.24em] text-rose-400 uppercase">
            // LET&apos;S BUILD TOGETHER
          </div>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Get in{' '}
            <span className="font-editorial text-[1.08em] font-normal italic text-rose-400">
              Touch
            </span>
            <span className="text-rose-500">.</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Direct Channels + Live Payload Preview */}
          <motion.div
            onMouseMove={handleCardSpotlight}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="spotlight-card flex min-w-0 flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0e0e12]/95 p-5 backdrop-blur-xl sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-heading text-2xl font-bold text-white">
                Ready for scalable backends &amp; AI systems?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Reach out directly via WhatsApp (preferred), email, or connect on GitHub, LinkedIn,
                and Instagram.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/25 bg-[#060608] p-4">
                  <a
                    href={`https://wa.me/${PROFILE.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-mono-tech text-[10px] tracking-[0.16em] text-emerald-400 uppercase">
                        WHATSAPP (PREFERRED)
                      </div>
                      <div className="font-heading text-sm font-semibold text-white">
                        {PROFILE.whatsappDisplay}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('whatsapp', PROFILE.whatsappDisplay)}
                    aria-label="Copy WhatsApp number"
                    className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:border-emerald-500/40 hover:text-white"
                  >
                    {copiedField === 'whatsapp' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#060608] p-4">
                  <a href={`mailto:${PROFILE.email}`} className="flex min-w-0 flex-1 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] tracking-[0.16em] text-rose-400 uppercase">
                        EMAIL
                      </div>
                      <div className="truncate font-heading text-sm font-semibold text-white">
                        {PROFILE.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email)}
                    aria-label="Copy email address"
                    className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:border-rose-500/40 hover:text-white"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#060608] p-4">
                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400">
                      <InstagramIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] tracking-[0.16em] text-rose-400 uppercase">
                        INSTAGRAM
                      </div>
                      <div className="truncate font-heading text-sm font-semibold text-white">
                        {PROFILE.instagramHandle}
                      </div>
                    </div>
                  </a>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#060608] p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-rose-400">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                      LOCATION
                    </div>
                    <div className="font-heading text-sm font-semibold text-white">
                      {PROFILE.location} &bull; Remote Worldwide
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/[0.08] pt-5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#060608] px-4 py-2 font-mono-tech text-xs text-zinc-200 transition-colors hover:border-rose-500/50 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#060608] px-4 py-2 font-mono-tech text-xs text-zinc-200 transition-colors hover:border-rose-500/50 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#060608] px-4 py-2 font-mono-tech text-xs text-zinc-200 transition-colors hover:border-rose-500/50 hover:text-rose-300"
              >
                <InstagramIcon className="h-4 w-4 text-rose-400" />
                Instagram
              </a>
            </div>
          </motion.div>

          {/* Right Composer Form */}
          <motion.form
            onMouseMove={handleCardSpotlight}
            onSubmit={handleWhatsAppSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="spotlight-card flex min-w-0 flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0e0e12]/95 p-5 backdrop-blur-xl sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <div className="font-mono-tech text-xs tracking-[0.18em] text-rose-400 uppercase">
                    DIRECT MESSAGE COMPOSER
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Compose your inquiry and send directly via WhatsApp or Email.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  WHATSAPP READY
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block font-mono-tech text-[11px] tracking-[0.14em] text-zinc-300 uppercase">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#060608] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] tracking-[0.14em] text-zinc-300 uppercase">
                    Your Email / Company
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#060608] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-rose-500"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="block font-mono-tech text-[11px] tracking-[0.14em] text-zinc-300 uppercase">
                  Project or Role Details
                </label>
                <textarea
                  rows={7}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the Django API, AI integration, or automation system you want to build..."
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#060608] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-rose-500"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_10px_30px_rgba(225,29,72,0.38)] transition-all hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </button>

              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#060608] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-rose-500/50"
              >
                <Send className="h-4 w-4" />
                Send Email
              </a>
            </div>
          </motion.form>
        </div>

        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-zinc-500 sm:flex-row">
          <div className="font-mono-tech tracking-wider uppercase">
            &copy; {CURRENT_YEAR} {PROFILE.fullName.toUpperCase()} &mdash; ALL RIGHTS RESERVED
          </div>
          <div className="font-mono-tech tracking-wider text-zinc-400">
            BACKEND SOFTWARE ENGINEER &bull; PYTHON &amp; DJANGO
          </div>
        </footer>
      </div>
    </section>
  );
}
