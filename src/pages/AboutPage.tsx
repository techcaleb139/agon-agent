import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Eye, Target, Shield, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import PageTransition from '../components/PageTransition';

const values = [
  { icon: Sparkles, name: 'Innovation', desc: 'We constantly push the boundaries of what technology can achieve, embracing new ideas and approaches.' },
  { icon: Award, name: 'Excellence', desc: 'We hold ourselves to the highest standards in every line of code, every design, and every interaction.' },
  { icon: Shield, name: 'Authenticity', desc: 'We are transparent, honest, and genuine in everything we do — with our clients and within our team.' },
  { icon: Target, name: 'Quality', desc: 'We deliver solutions that are robust, scalable, and built to last — never cutting corners.' },
  { icon: Eye, name: 'Empowerment', desc: 'We empower businesses and individuals to harness technology for growth and transformation.' },
];

const timeline = [
  { year: '2024', title: 'Founded', desc: 'Polaruuma was established with a vision to build world-class technology from Africa.' },
  { year: '2024', title: 'First Enterprise Client', desc: 'Secured our first major enterprise contract, delivering a custom ERP solution.' },
  { year: '2025', title: 'Global Expansion', desc: 'Expanded operations to serve clients across West Africa and beyond.' },
  { year: 'Future', title: 'The Vision', desc: 'Becoming Africa\'s leading technology company with global impact.' },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-base overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-[0.04]" />
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-teal/[0.03] blur-[180px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/[0.07] text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-6 border border-gold/[0.12]">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
              About Us
            </span>
            <h1 className="font-heading font-bold tracking-[-0.02em] text-text-primary leading-[1.08] mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Building The Future<br />
              <span className="text-gradient-gold">From Africa</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
              Polaruuma is a technology company on a mission to prove that world-class technology can be built anywhere — starting from Africa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-28 bg-base-raised">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}>
              <SectionHeading label="Our Story" title="Born From Purpose, Built With Precision" align="left" />
              <div className="space-y-4 text-text-secondary leading-[1.8]">
                <p>
                  Polaruuma was founded with a singular belief: that Africa's brightest minds can build technology that competes on the global stage. We saw a gap — businesses struggling to find reliable, premium technology partners who understand both local context and global standards.
                </p>
                <p>
                  We set out to bridge that gap. From our base in Nigeria, we've assembled a team of exceptional engineers, designers, and strategists who share our obsession with quality and our drive to make an impact.
                </p>
                <p>
                  Every project we take on is an opportunity to prove that premium technology isn't defined by geography — it's defined by the people who build it, the standards they uphold, and the impact they create.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15, ease }}>
              <div className="glass-card rounded-2xl p-8">
                <div className="space-y-8">
                  {timeline.map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold shrink-0" style={{ background: 'linear-gradient(135deg, rgba(26, 82, 118, 0.2), rgba(201, 168, 76, 0.15))', borderColor: 'rgba(201, 168, 76, 0.2)', color: '#C9A84C' }}>
                          {item.year === 'Future' ? '→' : item.year.slice(2)}
                        </div>
                        {i < timeline.length - 1 && <div className="w-px h-full bg-border mt-2" />}
                      </div>
                      <div className="pb-6">
                        <span className="text-gold text-[11px] font-semibold tracking-[0.15em] uppercase">{item.year}</span>
                        <h4 className="font-heading font-semibold text-text-primary mt-1">{item.title}</h4>
                        <p className="text-text-secondary text-sm mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-28 bg-base">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="glass-card rounded-2xl p-10">
              <div className="w-14 h-14 rounded-xl bg-gold/[0.08] border border-gold/[0.1] flex items-center justify-center mb-6">
                <Eye size={26} className="text-gold" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-text-primary mb-4">Our Vision</h3>
              <p className="text-text-secondary leading-[1.8]">
                To become Africa's most trusted and innovative technology company — a global leader in software development and IT consultancy that sets the standard for what's possible when talent meets ambition.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.08, ease }} className="glass-card rounded-2xl p-10">
              <div className="w-14 h-14 rounded-xl bg-teal/[0.1] border border-teal/[0.12] flex items-center justify-center mb-6">
                <Target size={26} className="text-teal-light" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-text-primary mb-4">Our Mission</h3>
              <p className="text-text-secondary leading-[1.8]">
                To empower businesses and individuals with premium technology solutions that solve real problems, drive growth, and create lasting impact — delivering with excellence, integrity, and innovation at every step.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-28 bg-base-raised">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading label="Core Values" title="The Principles That Guide Us" subtitle="These aren't just words on a wall — they're the foundation of every decision we make." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6, ease }}
                className="glass-card glass-card-hover rounded-2xl p-8 group"
              >
                <div className="w-12 h-12 rounded-xl bg-teal/[0.08] border border-teal/[0.1] flex items-center justify-center mb-5 group-hover:bg-gold/[0.1] group-hover:border-gold/[0.15] transition-all duration-400">
                  <v.icon size={21} className="text-teal-light group-hover:text-gold transition-colors duration-400" />
                </div>
                <h3 className="font-heading font-semibold text-text-primary text-lg mb-2">{v.name}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-base">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary mb-6">
              Ready to Partner With <span className="text-gradient-gold">Polaruuma?</span>
            </h2>
            <p className="text-text-secondary text-lg mb-11 max-w-xl mx-auto">
              Let's build something extraordinary together.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-base font-semibold rounded-lg hover:shadow-xl hover:shadow-gold/15 hover:brightness-110 transition-all duration-300 text-sm">
              Get In Touch <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
