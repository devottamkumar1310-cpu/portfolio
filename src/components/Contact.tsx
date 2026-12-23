import { useState, FormEvent } from "react";
import { Mail, Github, Linkedin, Send, CheckCircle2, Loader2, AlertCircle, Briefcase, Database, Bot } from "lucide-react";
import { BIO_SUMMARY } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Contact({ embedded = false } = {}) {
  const Subheading = embedded ? "h3" : "h2";
  const Heading = embedded ? "h2" : "h1";
  const [formState, setFormState] = useState({ name: "", company: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setToast(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
        setFormState({ name: "", company: "", email: "", message: "" });
        setToast({ message: "Message sent successfully.", type: "success" });
      } else {
        setToast({
          message: data.error || "Failed to send message. Please try again.",
          type: "error",
        });
      }
    } catch (err) {
      setToast({ message: "Failed to send message. Please try again.", type: "error" });
    } finally {
      setIsSubmitting(false);
      // Auto-clear toast after 4 seconds
      setTimeout(() => setToast(null), 4000);
    }
  };

  return (
    <section id="contact" className="py-12 border-t border-white/5 print:hidden text-left relative z-10">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header headings */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2"
        >
          <span className="chapter-label text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">/ Communication</span>
          <Heading className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            Get In Touch
          </Heading>
          <p className="text-xs text-gray-400 max-w-xl font-sans leading-relaxed">
            I'm open to full-time roles, academic collaborations, and I also take on freelance/contract work.
          </p>
        </motion.div>

        {/* Available For block */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="p-5 rounded-[24px] liquid-glass-card card-contact space-y-3"
        >
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-bold">Available For</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-white/[0.01] border border-white/5 text-xs">
              <Briefcase className="h-4 w-4 text-cyan-400 shrink-0" />
              <span className="text-gray-300">Short-term backend/API contracts</span>
            </div>
            <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-white/[0.01] border border-white/5 text-xs">
              <Database className="h-4 w-4 text-violet-400 shrink-0" />
              <span className="text-gray-300">Data pipeline & lead-enrichment builds</span>
            </div>
            <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-white/[0.01] border border-white/5 text-xs">
              <Bot className="h-4 w-4 text-pink-400 shrink-0" />
              <span className="text-gray-300">AI/LLM integration work</span>
            </div>
          </div>
        </motion.div>

        {/* Contact Grid blocks */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Direct channels left block */}
          <motion.div 
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 p-6 rounded-[24px] liquid-glass-card card-contact flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <Subheading className="text-sm font-semibold text-white font-sans text-left">Direct Channels</Subheading>
              <p className="text-xs text-gray-400 leading-relaxed font-sans text-left">
                Feel free to email me directly or connect with me via LinkedIn and GitHub. I look forward to hearing from you.
              </p>
              
              {/* Linked items */}
              <div className="space-y-2 text-left">
                
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/[0.01] border border-white/5 text-xs liquid-glass-contact-item">
                  <Mail className="h-4.5 w-4.5 text-cyan-400 shrink-0" />
                  <div className="truncate">
                    <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold leading-normal">Email Address</span>
                    <a href={`mailto:${BIO_SUMMARY.email}`} className="text-gray-300 hover:text-cyan-400 transition-colors truncate block">{BIO_SUMMARY.email}</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/[0.01] border border-white/5 text-xs liquid-glass-contact-item">
                  <Github className="h-4.5 w-4.5 text-violet-400 shrink-0" />
                  <div className="truncate">
                    <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold leading-normal">GitHub Profile</span>
                    <a href={BIO_SUMMARY.github} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-400 transition-colors truncate block">
                      {BIO_SUMMARY.github.replace("https://", "")}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/[0.01] border border-white/5 text-xs liquid-glass-contact-item">
                  <Linkedin className="h-4.5 w-4.5 text-cyan-400 shrink-0" />
                  <div className="truncate">
                    <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold leading-normal">LinkedIn Network</span>
                    <a href={BIO_SUMMARY.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-400 transition-colors truncate block">
                      {BIO_SUMMARY.linkedin.replace("https://", "").replace("www.", "")}
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Form right block */}
          <motion.div 
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 p-6 rounded-[24px] liquid-glass-card card-contact flex flex-col justify-center"
          >
            {isSubmitted ? (
               <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                <div className="h-10 w-10 rounded-full bg-emerald-950/20 border border-emerald-500/15 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                </div>
                <div className="space-y-1.5">
                  <Subheading className="text-sm font-semibold text-white">Message Sent</Subheading>
                  <p className="text-xs text-gray-400 max-w-sm leading-relaxed font-sans mx-auto">
                    Thanks for getting in touch. Your message has been submitted.
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-4 py-2 liquid-glass-btn rounded-xl text-xs font-semibold text-cyan-400 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left font-sans">
                    <label htmlFor="contact-name" className="text-xs font-mono text-gray-400 uppercase block font-bold">Your Name*</label>
                    <input
                      type="text"
                      required
                      id="contact-name" name="name" maxLength={200} value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Rachel Green"
                      className="w-full bg-[#020308] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-gray-200 placeholder-zinc-400 focus:outline-none focus:border-cyan-500/80 focus:shadow-[0_0_15px_-3px_rgba(6,182,212,0.35)] focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                    />
                  </div>
                  
                  <div className="space-y-1.5 text-left font-sans">
                    <label htmlFor="contact-company" className="text-xs font-mono text-gray-400 uppercase block font-bold">Company / Organization</label>
                    <input
                      type="text"
                      id="contact-company" name="company" maxLength={200} value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder="e.g. Acme Corp"
                      className="w-full bg-[#020308] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-gray-200 placeholder-zinc-400 focus:outline-none focus:border-cyan-500/80 focus:shadow-[0_0_15px_-3px_rgba(6,182,212,0.35)] focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-left font-sans">
                  <label htmlFor="contact-email" className="text-xs font-mono text-gray-400 uppercase block font-bold">Your Email Address*</label>
                  <input
                    type="email"
                    required
                    id="contact-email" name="email" maxLength={200} value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="rachel@company.com"
                    className="w-full bg-[#020308] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-gray-200 placeholder-zinc-400 focus:outline-none focus:border-cyan-500/80 focus:shadow-[0_0_15px_-3px_rgba(6,182,212,0.35)] focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                  />
                </div>

                <div className="space-y-1.5 text-left font-sans">
                  <label htmlFor="contact-message" className="text-xs font-mono text-gray-400 uppercase block font-bold">Message*</label>
                  <textarea
                    required
                    rows={4}
                    id="contact-message" name="message" maxLength={5000} value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Describe your project, question, or opportunity..."
                    className="w-full bg-[#020308] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-gray-200 placeholder-zinc-400 focus:outline-none focus:border-cyan-500/80 focus:shadow-[0_0_15px_-3px_rgba(6,182,212,0.35)] focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300 h-28 leading-relaxed resize-none"
                  />
                </div>

                <button
                  type="submit" aria-busy={isSubmitting}
                  disabled={isSubmitting}
                  className="w-full h-11 liquid-glass-btn-primary disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-xs tracking-wider rounded-xl flex items-center justify-center space-x-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin shrink-0 text-white" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5 shrink-0 text-white" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>
            )}
          </motion.div>
      </div>
      </div>

      {/* Dynamic Toast Notifications */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            role="status" className={`fixed bottom-6 right-6 z-50 flex items-center space-x-3 px-4.5 py-3 rounded-xl border backdrop-blur-xl shadow-2xl ${
              toast.type === "success" 
                ? "bg-emerald-950/80 border-emerald-500/20 text-emerald-300"
                : "bg-red-950/80 border-red-500/20 text-red-300"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="h-4.5 w-4.5 text-red-400 shrink-0" />
            )}
            <span className="text-xs font-sans font-medium tracking-tight">
              {toast.message}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
