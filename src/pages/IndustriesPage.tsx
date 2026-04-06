import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';

interface Industry {
  id: number;
  name: string;
  description: string;
  icon: string;
  solutions: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function IndustriesPage() {
  const [industries, setIndustries] = useState<Industry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/industries')
      .then(r => r.json())
      .then(setIndustries)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-base overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-[0.04]" />
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-gold/[0.025] blur-[180px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/[0.07] text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-6 border border-gold/[0.12]">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
              Industries
            </span>
            <h1 className="font-heading font-bold tracking-[-0.02em] text-text-primary leading-[1.08] mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Technology Solutions<br />
              <span className="text-gradient-gold">Across Sectors</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
              We bring deep domain expertise and technical excellence to every industry we serve.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-28 bg-base-raised">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="glass-card rounded-2xl p-8 animate-pulse">
                  <div className="w-14 h-14 bg-border/30 rounded-xl mb-5" />
                  <div className="h-6 bg-border/30 rounded w-1/2 mb-3" />
                  <div className="h-4 bg-border/20 rounded w-full mb-2" />
                  <div className="h-4 bg-border/20 rounded w-3/4" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((ind, i) => {
                const solutions = ind.solutions ? ind.solutions.split(',').map(s => s.trim()) : [];
                return (
                  <motion.div
                    key={ind.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.6, ease }}
                    className="glass-card glass-card-hover rounded-2xl p-8 group"
                  >
                    <span className="text-4xl mb-5 block">{ind.icon}</span>
                    <h3 className="font-heading font-semibold text-xl text-text-primary mb-3 group-hover:text-gold transition-colors">{ind.name}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-5">{ind.description}</p>
                    {solutions.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {solutions.map((s, si) => (
                          <span key={si} className="text-[11px] px-2.5 py-1 rounded-full bg-teal/[0.06] text-teal-light/70 border border-teal/[0.08]">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-base">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary mb-6">
              Don't See Your Industry? <span className="text-gradient-gold">We Adapt.</span>
            </h2>
            <p className="text-text-secondary text-lg mb-11 max-w-xl mx-auto">
              Our technology solutions are designed to be flexible and customizable for any sector.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-base font-semibold rounded-lg hover:shadow-xl hover:shadow-gold/15 hover:brightness-110 transition-all duration-300 text-sm">
              Discuss Your Industry <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
