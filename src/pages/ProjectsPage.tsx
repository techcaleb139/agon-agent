import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import PageTransition from '../components/PageTransition';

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

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('/api/projects')
      .then(r => r.json())
      .then(setProjects)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const industries = ['All', ...new Set(projects.map(p => p.industry))];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.industry === filter);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-base overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-[0.04]" />
        <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] rounded-full bg-teal/[0.03] blur-[180px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/[0.07] text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-6 border border-gold/[0.12]">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
              Portfolio
            </span>
            <h1 className="font-heading font-bold tracking-[-0.02em] text-text-primary leading-[1.08] mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Our <span className="text-gradient-gold">Work</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
              A showcase of projects that demonstrate our commitment to excellence and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-28 bg-base-raised">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-12">
            {industries.map(ind => (
              <button
                key={ind}
                onClick={() => setFilter(ind)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  filter === ind
                    ? 'bg-gradient-to-r from-gold to-gold-light text-base'
                    : 'bg-surface-light/50 text-text-secondary hover:text-text-primary border border-border/50 hover:border-teal/20'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="glass-card rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-52 bg-border/20" />
                  <div className="p-6"><div className="h-5 bg-border/20 rounded w-3/4 mb-3" /><div className="h-3 bg-border/15 rounded w-full" /></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.6, ease }}
                  onClick={() => setSelected(project)}
                  className="glass-card glass-card-hover rounded-2xl overflow-hidden cursor-pointer group"
                >
                  <div className="h-52 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0C1A30 0%, #132642 40%, #1A5276 100%)' }}>
                    <div className="absolute inset-0 hero-grid opacity-[0.12]" />
                    <div className="absolute inset-0 bg-gradient-to-br from-gold/[0.03] to-teal/[0.06]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="relative z-10 text-gold font-heading font-bold text-xl text-center px-6">{project.title}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[11px] px-2.5 py-1 rounded-full bg-gold/[0.07] text-gold border border-gold/[0.1]">{project.industry}</span>
                      <span className="text-[11px] text-text-muted">{project.client}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-text-primary mb-2 group-hover:text-gold transition-colors">{project.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tags.split(',').map((tag, ti) => (
                        <span key={ti} className="text-[10px] px-2 py-0.5 rounded bg-teal/[0.05] text-text-muted border border-teal/[0.06]">{tag.trim()}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ ease }}
              onClick={e => e.stopPropagation()}
              className="bg-base-raised border border-border/60 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="text-[11px] px-2.5 py-1 rounded-full bg-gold/[0.07] text-gold border border-gold/[0.1]">{selected.industry}</span>
                    <h2 className="font-heading font-bold text-2xl text-text-primary mt-3">{selected.title}</h2>
                    <p className="text-text-muted text-sm mt-1">{selected.client}</p>
                  </div>
                  <button onClick={() => setSelected(null)} className="text-text-muted hover:text-text-primary p-1.5 rounded-lg hover:bg-white/5 transition-colors">
                    <X size={18} />
                  </button>
                </div>
                <p className="text-text-secondary leading-relaxed mb-8">{selected.description}</p>
                <div className="space-y-5">
                  {[
                    { label: 'The Problem', content: selected.problem, accent: '#E74C3C' },
                    { label: 'Our Solution', content: selected.solution, accent: '#2E86AB' },
                    { label: 'The Result', content: selected.result, accent: '#C9A84C' },
                  ].map(item => (
                    <div key={item.label} className="glass-card rounded-xl p-5 border-l-2" style={{ borderLeftColor: item.accent }}>
                      <h4 className="font-heading font-semibold text-sm mb-2" style={{ color: item.accent }}>{item.label}</h4>
                      <p className="text-text-secondary text-sm leading-relaxed">{item.content}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 mt-6">
                  {selected.tags.split(',').map((tag, i) => (
                    <span key={i} className="text-[11px] px-2.5 py-1 rounded-full bg-teal/[0.06] text-teal-light/70 border border-teal/[0.08]">{tag.trim()}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-28 bg-base">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary mb-6">
              Your Project Could Be <span className="text-gradient-gold">Next</span>
            </h2>
            <p className="text-text-secondary text-lg mb-11 max-w-xl mx-auto">
              Let's discuss how we can bring your vision to life with cutting-edge technology.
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
