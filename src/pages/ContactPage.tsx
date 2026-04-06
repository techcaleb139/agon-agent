import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const projectTypes = [
  'Software Development',
  'IT Consultancy',
  'Cloud Solutions',
  'UI/UX Design',
  'Mobile Application',
  'API Development',
  'Digital Transformation',
  'Other',
];

const budgetRanges = [
  'Under $5,000',
  '$5,000 - $15,000',
  '$15,000 - $50,000',
  '$50,000 - $100,000',
  '$100,000+',
  'Not Sure Yet',
];

const ease = [0.22, 1, 0.36, 1] as const;

const inputClasses = "w-full px-4 py-3.5 bg-base/60 border border-border/60 rounded-xl text-text-primary placeholder-text-muted/60 focus:outline-none focus:border-gold/30 focus:ring-1 focus:ring-gold/10 transition-all text-sm";

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', project_type: '', budget_range: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to submit');
      setSubmitted(true);
      setForm({ name: '', email: '', company: '', project_type: '', budget_range: '', message: '' });
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-base overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-[0.04]" />
        <div className="absolute top-1/3 right-1/3 w-[600px] h-[600px] rounded-full bg-gold/[0.025] blur-[180px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/[0.07] text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-6 border border-gold/[0.12]">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
              Contact Us
            </span>
            <h1 className="font-heading font-bold tracking-[-0.02em] text-text-primary leading-[1.08] mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Let's Build Something<br />
              <span className="text-gradient-gold">Extraordinary</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
              Ready to transform your business with technology? Get in touch and let's discuss your project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-28 bg-base-raised">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
              className="lg:col-span-2"
            >
              <h2 className="font-heading font-bold text-2xl text-text-primary mb-6">Get In Touch</h2>
              <p className="text-text-secondary leading-[1.8] mb-10">
                Whether you have a project in mind or just want to explore possibilities, we'd love to hear from you. Our team typically responds within 24 hours.
              </p>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@polaruuma.com' },
                  { icon: MapPin, label: 'Location', value: 'Lagos, Nigeria' },
                  { icon: Phone, label: 'Phone', value: '+234 XXX XXX XXXX' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-teal/[0.08] border border-teal/[0.1] flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-teal-light" />
                    </div>
                    <div>
                      <p className="text-text-muted text-[11px] uppercase tracking-[0.12em] mb-1">{item.label}</p>
                      <p className="text-text-primary font-medium text-sm">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 glass-card rounded-2xl p-6">
                <h4 className="font-heading font-semibold text-text-primary mb-2">Book a Consultation</h4>
                <p className="text-text-secondary text-sm mb-4 leading-relaxed">Schedule a free 30-minute consultation to discuss your project requirements.</p>
                <button className="flex items-center gap-2 text-gold font-medium text-sm hover:gap-3 transition-all group">
                  Schedule Now <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15, ease }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <div className="glass-card rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={30} className="text-green-400" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-text-primary mb-3">Message Sent!</h3>
                  <p className="text-text-secondary mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="text-gold font-medium text-sm hover:underline underline-offset-4">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 md:p-10">
                  <div className="grid md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-text-secondary text-sm mb-2.5 font-medium">Full Name *</label>
                      <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClasses} placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-text-secondary text-sm mb-2.5 font-medium">Email Address *</label>
                      <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputClasses} placeholder="john@company.com" />
                    </div>
                  </div>
                  <div className="mb-5">
                    <label className="block text-text-secondary text-sm mb-2.5 font-medium">Company</label>
                    <input type="text" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className={inputClasses} placeholder="Company Name" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-text-secondary text-sm mb-2.5 font-medium">Project Type</label>
                      <select value={form.project_type} onChange={e => setForm({ ...form, project_type: e.target.value })} className={`${inputClasses} appearance-none`}>
                        <option value="" className="bg-base-raised">Select type</option>
                        {projectTypes.map(t => <option key={t} value={t} className="bg-base-raised">{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-text-secondary text-sm mb-2.5 font-medium">Budget Range</label>
                      <select value={form.budget_range} onChange={e => setForm({ ...form, budget_range: e.target.value })} className={`${inputClasses} appearance-none`}>
                        <option value="" className="bg-base-raised">Select range</option>
                        {budgetRanges.map(b => <option key={b} value={b} className="bg-base-raised">{b}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="mb-8">
                    <label className="block text-text-secondary text-sm mb-2.5 font-medium">Message *</label>
                    <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={`${inputClasses} resize-none`} placeholder="Tell us about your project..." />
                  </div>
                  {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-base font-semibold rounded-xl hover:shadow-xl hover:shadow-gold/15 hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <><Loader2 size={16} className="animate-spin" /> Sending...</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
