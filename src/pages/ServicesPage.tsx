import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Shield, Cpu, Layers, Zap, Target, Globe, ChevronRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PageTransition from '../components/PageTransition';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  category: string;
  features: string;
}

const iconMap: Record<string, any> = { Code2, Shield, Cpu, Layers, Zap, Target, Globe };

const processSteps = [
  { num: '01', title: 'Discovery', desc: 'We deeply understand your business, challenges, and objectives through comprehensive analysis.' },
  { num: '02', title: 'Strategy', desc: 'We develop a tailored technology roadmap aligned with your goals and market position.' },
  { num: '03', title: 'Engineering', desc: 'Our team builds your solution with precision, using best-in-class technologies and practices.' },
  { num: '04', title: 'Deployment', desc: 'We launch, monitor, and optimize — ensuring seamless delivery and continuous improvement.' },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/services')
      .then(r => r.json())
      .then(setServices)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(services.map(s => s.category))];

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-base overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-[0.04]" />
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-teal/[0.03] blur-[180px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/[0.07] text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-6 border border-gold/[0.12]">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
              Our Services
            </span>
            <h1 className="font-heading font-bold tracking-[-0.02em] text-text-primary leading-[1.08] mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Comprehensive Technology<br />
              <span className="text-gradient-gold">Solutions</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
              From concept to deployment, we deliver end-to-end technology solutions that drive real business impact and sustainable growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services by Category */}
      <section className="py-28 bg-base-raised">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {loading ? (
            <div className="grid md:grid-cols-2 gap-6">
              {[1,2,3,4].map(i => (
                <div key={i} className="glass-card rounded-2xl p-8 animate-pulse">
                  <div className="w-14 h-14 bg-border/30 rounded-xl mb-5" />
                  <div className="h-6 bg-border/30 rounded w-1/2 mb-3" />
                  <div className="h-4 bg-border/20 rounded w-full mb-2" />
                  <div className="h-4 bg-border/20 rounded w-3/4" />
                </div>
              ))}
            </div>
          ) : (
            categories.map((cat) => (
              <div key={cat} className="mb-20 last:mb-0">
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease }}
                  className="font-heading font-bold text-2xl text-text-primary mb-8 flex items-center gap-3"
                >
                  <span className="w-8 h-[2px]" style={{ background: 'linear-gradient(90deg, #C9A84C, #1A5276)' }} />
                  {cat}
                </motion.h3>
                <div className="grid md:grid-cols-2 gap-5">
                  {services.filter(s => s.category === cat).map((service, i) => {
                    const Icon = iconMap[service.icon] || Code2;
                    const features = service.features ? service.features.split(',').map(f => f.trim()) : [];
                    return (
                      <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.6, ease }}
                        className="glass-card glass-card-hover rounded-2xl p-8 group"
                      >
                        <div className="w-14 h-14 rounded-xl bg-teal/[0.08] border border-teal/[0.1] flex items-center justify-center mb-5 group-hover:bg-gold/[0.1] group-hover:border-gold/[0.15] transition-all duration-400">
                          <Icon size={24} className="text-teal-light group-hover:text-gold transition-colors duration-400" />
                        </div>
                        <h4 className="font-heading font-semibold text-xl text-text-primary mb-3">{service.title}</h4>
                        <p className="text-text-secondary text-sm leading-relaxed mb-4">{service.description}</p>
                        {features.length > 0 && (
                          <ul className="space-y-2">
                            {features.map((f, fi) => (
                              <li key={fi} className="flex items-center gap-2.5 text-text-secondary text-sm">
                                <ChevronRight size={13} className="text-gold/60 shrink-0" />
                                {f}
                              </li>
                            ))}
                          </ul>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Process */}
      <section className="py-28 bg-base">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading label="Our Process" title="How We Work" subtitle="A proven methodology that delivers results consistently." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease }}
                className="relative"
              >
                <span className="font-heading font-bold text-6xl block mb-3" style={{ color: 'rgba(26, 82, 118, 0.15)' }}>{step.num}</span>
                <h4 className="font-heading font-semibold text-text-primary text-lg mb-2">{step.title}</h4>
                <p className="text-text-secondary text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-base-raised">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary mb-6">
              Need a Custom <span className="text-gradient-gold">Solution?</span>
            </h2>
            <p className="text-text-secondary text-lg mb-11 max-w-xl mx-auto">
              Tell us about your project and let's explore how we can help.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-base font-semibold rounded-lg hover:shadow-xl hover:shadow-gold/15 hover:brightness-110 transition-all duration-300 text-sm">
              Start Your Project <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
