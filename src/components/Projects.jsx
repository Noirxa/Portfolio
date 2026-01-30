import { motion } from 'framer-motion';
import { projects } from '../data';

const Projects = () => (
    <section className="relative z-10 py-32 px-6 max-w-6xl mx-auto">
        <h2 className="text-sm font-mono text-pink-500 uppercase tracking-widest mb-12 text-left">03 / Selected Work</h2>
        <div className="grid md:grid-cols-3 gap-10 text-left">
            {projects.map((p) => (
                <motion.div key={p.title} whileHover={{ y: -10 }} className="group relative bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:border-pink-500/30 transition-all duration-300 flex flex-col p-4">
                    <div className="h-60 overflow-hidden relative rounded-[1.5rem]">
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#05020c] to-transparent opacity-60"></div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                        <span className="text-[10px] font-bold font-mono text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full uppercase tracking-widest border border-pink-500/20 w-fit">
                            {p.tech}
                        </span>
                        <h3 className="text-3xl font-black text-white mt-6 mb-4 leading-tight uppercase tracking-tighter group-hover:text-pink-400 transition-colors">
                            {p.title}
                        </h3>
                        <p className="text-slate-400 text-lg leading-relaxed mb-8 flex-1 italic">
                            {p.desc}
                        </p>
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-sm font-black text-white uppercase tracking-widest group/link">
                            Case Study <span className="group-hover/link:translate-x-2 transition-transform">↗</span>
                        </a>
                    </div>
                </motion.div>
            ))}
        </div>
    </section>
);

export default Projects;