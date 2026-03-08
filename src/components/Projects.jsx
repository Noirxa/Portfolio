import { motion as Motion, useMotionValue, useTransform } from 'framer-motion';
import { projects } from '../data';
import { useRef } from 'react';

// Isolated Card component for individual mouse tracking
const ProjectCard = ({ project, index }) => {
    // Mouse tracking logic within the card
    const cardRef = useRef(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    // Staggered reveal animation based on index
    const revealVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <Motion.div
            ref={cardRef}
            key={project.title}
            variants={revealVariants}
            onMouseMove={handleMouseMove}
            whileHover={{ y: -10 }}
            className="group relative bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-pink-500/20 transition-colors duration-500 flex flex-col p-5 shadow-2xl"
        >
            {/* 1. Mouse Spotlight Glow */}
            <Motion.div
                className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition duration-300"
                style={{
                    background: useTransform(
                        [mouseX, mouseY],
                        ([x, y]) => `radial-gradient(650px circle at ${x}px ${y}px, rgba(236, 72, 153, 0.07), transparent 80%)`
                    )
                }}
            />

            {/* Image Container with smooth internal motion */}
            <div className="relative z-10 h-64 overflow-hidden rounded-[2rem]">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05020c] to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
            </div>

            {/* Content Area */}
            <div className="relative z-10 p-6 pt-8 flex-1 flex flex-col">
                <Motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-[10px] font-bold font-mono text-pink-300 bg-pink-500/5 px-4 py-1.5 rounded-full uppercase tracking-widest border border-pink-500/10 w-fit"
                >
                    {project.tech}
                </Motion.span>

                <h3 className="text-3xl font-black text-white mt-8 mb-5 leading-tight uppercase tracking-tighter group-hover:text-pink-400 transition-colors">
                    {project.title}
                </h3>

                <p className="text-slate-400 text-lg leading-relaxed mb-10 flex-1 italic font-light tracking-wide">
                    {project.desc}
                </p>

                <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-flex items-center gap-3 text-xs font-black text-white/70 uppercase tracking-[0.3em] group/link hover:text-white transition-colors"
                >
                    <span className="relative z-10">Case Study</span>
                    <span className="text-lg group-hover/link:translate-x-1.5 transition-transform duration-300">↗</span>
                    {/* Minimalist underline effect */}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-pink-500 to-transparent transition-all duration-300 group-hover/link:w-20" />
                </a>
            </div>
        </Motion.div>
    );
};

const Projects = () => (
    <section className="relative z-10 py-32 px-6 max-w-7xl mx-auto overflow-hidden">
        {/* Glamorous Masked Reveal for Title */}
        <div className="overflow-hidden mb-16">
            <Motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-mono text-pink-500 uppercase tracking-widest text-left"
            >
                03 / Selected Work
            </Motion.h2>
        </div>

        {/* Staggered Grid Container */}
        <Motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-12 text-left items-stretch"
        >
            {projects.map((p, index) => (
                <ProjectCard key={p.title} project={p} index={index} />
            ))}
        </Motion.div>
    </section>
);

export default Projects;