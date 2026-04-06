import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Code2, Shield, Cpu, Layers, ChevronRight, Quote, Zap, Target, Globe } from 'lucide-react';
import HeroBackground from '../components/HeroBackground';
import SectionHeading from '../components/SectionHeading';
import AnimatedCounter from '../components/AnimatedCounter';
import PageTransition from '../components/PageTransition';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  category: string;
}

interface Project {
  id: number;
  title: string;
  client: string;
  industry: string;
  description: string;
  problem: string;
  solution: string;
  result: string;
  tags: string;
  image_url: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar_url: string;
}

const iconMap: Record<string, any> = { Code2, Shield, Cpu, Layers, Zap, Target, Globe };

const stats = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 30, suffix: '+', label: 'Enterprise Clients' },
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
  { value: 5, suffix: '+', label: 'Countries Served' },
];

const industries = [
  'Fintech', 'Healthcare', 'Logistics', 'Education', 'Enterprise', 'Startups'
];

export default function HomePage() {
  const [services, setServices] = useState<Service[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/services').then(r => r.json()),
      fetch('/api/projects').then(r => r.json()),
      fetch('/api/testimonials').then(r => r.json()),
    ]).then(([s, p, t]) => {
      setServices(s);
      setProjects(p);
      setTestimonials(t);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-base" />
        <div className="absolute inset-0 hero-grid opacity-40" />
        {/* Ambient glow orbs matching logo palette */}
        <div className="absolute top-[15%] left-[20%] w-[700px] h-[700px] rounded-full bg-teal/[0.04] blur-[160px] animate-subtle-pulse" />
        <div className="absolute bottom-[20%] right-[15%] w-[500px] h-[500px] rounded-full bg-gold/[0.03] blur-[140px] animate-subtle-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-teal-light/[0.02] blur-[100px]" />
        <HeroBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gold/[0.06] text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-8 border border-gold/[0.1]">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60 animate-subtle-pulse" />
              Technology · Software · Consultancy
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading font-bold tracking-[-0.02em] leading-[1.08] text-text-primary mb-7"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
          >
            Engineering The Future<br />
            <span className="text-gradient-gold">Of Technology</span> From Africa
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-11 leading-relaxed"
          >
            Polaruuma delivers premium software solutions and strategic IT consultancy designed to help businesses scale, innovate, and lead.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/contact"
              className="px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-base font-semibold rounded-lg hover:shadow-xl hover:shadow-gold/15 hover:brightness-110 transition-all duration-300 flex items-center gap-2.5 text-sm tracking-wide"
            >
              Book Consultation
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/services"
              className="px-8 py-4 border border-border-light/60 text-text-primary font-medium rounded-lg hover:bg-white/[0.03] hover:border-teal/20 transition-all duration-300 flex items-center gap-2.5 text-sm tracking-wide"
            >
              Explore Services
              <ChevronRight size={15} />
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-base to-transparent" />
      </section>

      {/* Stats */}
      <section className="relative py-20 bg-base">
        <div className="section-divider mb-20" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div className="font-heading font-bold text-4xl md:text-5xl text-gradient-gold mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-text-muted text-sm tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="section-divider mt-20" />
      </section>

      {/* About */}
      <section className="relative py-28 bg-base-raised">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-teal/[0.025] blur-[200px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <SectionHeading label="About Polaruuma" title="Redefining What's Possible In The Digital Space" align="left" />
              <p className="text-text-secondary leading-[1.8] mb-5">
                Polaruuma is a technology company delivering cutting-edge software solutions and strategic IT consultancy services. We help businesses and individuals harness the power of technology to solve real problems, streamline operations, and scale efficiently.
              </p>
              <p className="text-text-secondary leading-[1.8] mb-8">
                From bespoke software development to expert tech advisory, Polaruuma exists to redefine what's possible in the digital space — from Africa to the world.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-gold font-medium hover:gap-3 transition-all duration-300 text-sm group"
              >
                Learn more about us
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="glass-card rounded-2xl p-8 space-y-4">
                {[
                  { icon: '🚀', title: 'Innovation First', desc: 'We push boundaries with cutting-edge technology solutions.' },
                  { icon: '🎯', title: 'Precision Engineering', desc: 'Every line of code is crafted with purpose and excellence.' },
                  { icon: '🌍', title: 'Global Ambition', desc: 'Built in Africa, engineered for the world.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-teal/[0.03] transition-all duration-300 group/item">
                    <span className="text-2xl mt-0.5">{item.icon}</span>
                    <div>
                      <h4 className="font-heading font-semibold text-text-primary mb-1 group-hover/item:text-gold transition-colors">{item.title}</h4>
                      <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative py-28 bg-base">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Our Services"
            title="Comprehensive Technology Solutions"
            subtitle="From concept to deployment, we deliver end-to-end technology solutions that drive real business impact."
          />
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[1,2,3,4].map(i => (
                <div key={i} className="glass-card rounded-2xl p-7 animate-pulse">
                  <div className="w-12 h-12 bg-border/40 rounded-xl mb-5" />
                  <div className="h-5 bg-border/40 rounded w-3/4 mb-3" />
                  <div className="h-3 bg-border/30 rounded w-full mb-2" />
                  <div className="h-3 bg-border/30 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {services.slice(0, 4).map((service, i) => {
                const Icon = iconMap[service.icon] || Code2;
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="glass-card glass-card-hover rounded-2xl p-7 group cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-teal/[0.08] border border-teal/[0.1] flex items-center justify-center mb-5 group-hover:bg-gold/[0.1] group-hover:border-gold/[0.15] transition-all duration-400">
                      <Icon size={21} className="text-teal-light group-hover:text-gold transition-colors duration-400" />
                    </div>
                    <h3 className="font-heading font-semibold text-text-primary mb-2.5 text-[15px]">{service.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{service.description}</p>
                  </motion.div>
                );
              })}
            </div>
          )}
          <div className="text-center mt-14">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gold/[0.15] text-gold rounded-lg hover:bg-gold/[0.06] hover:border-gold/[0.25] transition-all duration-300 text-sm font-medium"
            >
              View All Services
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="relative py-28 bg-base-raised">
        <div className="absolute inset-0 hero-grid opacity-[0.03]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Why Polaruuma"
            title="Built Different. Engineered Better."
            subtitle="We don't just build software — we engineer solutions that transform businesses."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '⚡', title: 'Technical Excellence', desc: 'Our team comprises top-tier engineers who deliver code that scales, performs, and endures.' },
              { icon: '🔒', title: 'Enterprise Security', desc: 'Security-first architecture with industry-standard protocols and compliance frameworks.' },
              { icon: '📊', title: 'Data-Driven Approach', desc: 'Every decision is backed by data, analytics, and measurable business outcomes.' },
              { icon: '🤝', title: 'Strategic Partnership', desc: 'We become an extension of your team, aligned with your vision and business goals.' },
              { icon: '🔄', title: 'Agile Delivery', desc: 'Iterative development with transparent communication and rapid deployment cycles.' },
              { icon: '🌐', title: 'Global Standards', desc: 'World-class solutions built with international best practices and modern technology stacks.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="p-7 rounded-2xl hover:bg-teal/[0.02] transition-all duration-400 group border border-transparent hover:border-border/40"
              >
                <span className="text-3xl mb-4 block">{item.icon}</span>
                <h3 className="font-heading font-semibold text-text-primary mb-2">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="relative py-28 bg-base">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Featured Work"
            title="Projects That Speak For Themselves"
            subtitle="A selection of our recent work across industries and technologies."
          />
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3].map(i => (
                <div key={i} className="glass-card rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-52 bg-border/30" />
                  <div className="p-6"><div className="h-5 bg-border/30 rounded w-3/4 mb-3" /><div className="h-3 bg-border/20 rounded w-full" /></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card glass-card-hover rounded-2xl overflow-hidden group"
                >
                  <div className="h-52 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0C1A30 0%, #132642 40%, #1A5276 100%)' }}>
                    <div className="absolute inset-0 hero-grid opacity-[0.15]" />
                    <div className="absolute inset-0 bg-gradient-to-br from-gold/[0.03] to-teal/[0.05]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="relative z-10 text-gold font-heading font-bold text-lg text-center px-6">{project.title}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[11px] px-2.5 py-1 rounded-full bg-gold/[0.07] text-gold border border-gold/[0.1]">{project.industry}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-text-primary mb-2 group-hover:text-gold transition-colors">{project.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">{project.description}</p>
                    <Link to="/projects" className="text-gold text-sm font-medium flex items-center gap-1.5 hover:gap-2.5 transition-all group/link">
                      View Case Study <ArrowRight size={13} className="group-hover/link:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          <div className="text-center mt-14">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gold/[0.15] text-gold rounded-lg hover:bg-gold/[0.06] hover:border-gold/[0.25] transition-all duration-300 text-sm font-medium"
            >
              View All Projects
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="relative py-28 bg-base-raised">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Industries We Serve"
            title="Technology Solutions Across Sectors"
            subtitle="We bring deep domain expertise across multiple industries."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((ind, i) => (
              <motion.div
                key={ind}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card glass-card-hover rounded-xl p-6 text-center cursor-pointer group"
              >
                <span className="font-heading font-semibold text-text-primary text-sm group-hover:text-gold transition-colors">{ind}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-28 bg-base">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] rounded-full bg-teal/[0.02] blur-[200px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Testimonials"
            title="What Our Clients Say"
            subtitle="Trusted by businesses and leaders across industries."
          />
          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1,2,3].map(i => (
                <div key={i} className="glass-card rounded-2xl p-8 animate-pulse">
                  <div className="h-4 bg-border/30 rounded w-full mb-2" />
                  <div className="h-4 bg-border/30 rounded w-3/4" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card rounded-2xl p-8 relative"
                >
                  <Quote size={28} className="text-gold/15 mb-4" />
                  <p className="text-text-secondary text-sm leading-[1.8] mb-6 italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-gold font-bold text-sm" style={{ background: 'linear-gradient(135deg, rgba(26, 82, 118, 0.3), rgba(201, 168, 76, 0.2))' }}>
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-text-primary font-medium text-sm">{t.name}</p>
                      <p className="text-text-muted text-xs">{t.role}, {t.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 bg-base-raised overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-[0.03]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/[0.025] blur-[180px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-teal/[0.02] blur-[140px]" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-heading font-bold tracking-[-0.02em] text-text-primary mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              Ready to Build Something<br />
              <span className="text-gradient-gold">Extraordinary?</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto mb-11 leading-relaxed">
              Let's discuss how Polaruuma can help transform your business with cutting-edge technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-base font-semibold rounded-lg hover:shadow-xl hover:shadow-gold/15 hover:brightness-110 transition-all duration-300 flex items-center gap-2.5 text-sm tracking-wide"
              >
                Start Your Project
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 border border-border-light/60 text-text-primary font-medium rounded-lg hover:bg-white/[0.03] hover:border-teal/20 transition-all duration-300 text-sm tracking-wide"
              >
                Explore Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
