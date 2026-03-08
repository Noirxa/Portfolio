import { motion } from 'framer-motion';
import { education, experience } from '../data';

const About = () => {
    // Reveal text from bottom with a clipping mask
    const maskTransition = {
        hidden: { clipPath: 'inset(100% 0% 0% 0%)', y: 50 },
        visible: {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section className="relative z-10 py-24 px-6 max-w-6xl mx-auto border-t border-white/5 text-left">
            <div className="grid md:grid-cols-2 gap-16 items-start">

                {/* Profile Content */}
                <div className="space-y-10">
                    <div className="space-y-6">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-sm font-mono text-pink-500 uppercase tracking-widest"
                        >
                            01 / Profile
                        </motion.h2>

                        {/* Flashy Clipping Reveal for Header */}
                        <div className="overflow-hidden">
                            <motion.h3
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={maskTransition}
                                className="text-6xl text-white font-black tracking-tighter leading-tight italic uppercase"
                            >
                                Business Logic. <br />
                                <span className="text-pink-500">Frontend Driven.</span>
                            </motion.h3>
                        </div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            viewport={{ once: true }}
                            className="text-slate-300 text-xl leading-relaxed"
                        >
                            I bridge the gap between complex systems and intuitive design. My background in International Business allows me to approach every technical challenge with a professional, solution-oriented mindset.
                        </motion.p>
                    </div>

                    {/* Glowing Accent Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative p-8 border border-pink-500/20 bg-pink-500/5 rounded-2xl backdrop-blur-sm group"
                    >
                        {/* Animated corner border accent */}
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-pink-500 rounded-tl-2xl opacity-50" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-pink-500 rounded-br-2xl opacity-50" />

                        <h4 className="text-pink-400 font-mono text-xs uppercase mb-4 tracking-widest font-bold">The Edge</h4>
                        <p className="text-slate-200 text-lg italic leading-relaxed">
                            With experience navigating global markets, I transition seamlessly into high-pressure roles. Whether managing international contracts in Paris or directing retail teams, I bring a disciplined, adaptable approach to every project.                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
                        {/* Stack items with "Reveal from Left" */}
                        <div className="space-y-3">
                            <h4 className="text-white font-bold text-lg uppercase">Current Stack</h4>
                            <ul className="text-slate-400 space-y-2 text-md">
                                {["React & Tailwind", "PHP & Laravel", "UI/UX Implementation"].map((item, i) => (
                                    <motion.li
                                        key={item}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 * i }}
                                        viewport={{ once: true }}
                                    >
                                        {item}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-3">
                            <h4 className="text-pink-500 font-bold text-lg uppercase">Growth Points</h4>
                            <ul className="text-slate-400 space-y-2 text-md">
                                {["Framer Motion", "Advanced Backend", "Web Services"].map((item, i) => (
                                    <motion.li
                                        key={item}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 * i + 0.3 }}
                                        viewport={{ once: true }}
                                    >
                                        {item}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Track Record Cards - "Unique Frame" Effect */}
                <div className="relative group lg:mt-10">
                    {/* Animated Border SVG - Draws itself on scroll */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                        <motion.rect
                            width="100%"
                            height="100%"
                            rx="2.5rem"
                            fill="none"
                            stroke="rgba(236, 72, 153, 0.3)"
                            strokeWidth="2"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                        />
                    </svg>

                    <div className="space-y-12 bg-white/5 p-10 rounded-[2.5rem] border border-white/10 shadow-2xl backdrop-blur-md relative z-10">
                        <div>
                            <h4 className="text-white font-bold text-2xl mb-8 flex items-center gap-3">
                                <motion.span
                                    initial={{ width: 0 }}
                                    whileInView={{ width: 40 }}
                                    transition={{ duration: 0.8 }}
                                    className="h-px bg-pink-500"
                                /> Experience
                            </h4>
                            <div className="space-y-8">
                                {experience.map((exp) => (
                                    <div key={exp.role} className="border-l-2 border-slate-800 pl-6 ml-1 transition-all duration-300 hover:border-pink-500 group/item">
                                        <span className="text-xs font-mono text-pink-500 font-bold">{exp.period}</span>
                                        <h5 className="text-white font-bold text-lg uppercase mt-2 group-hover/item:translate-x-1 transition-transform">{exp.role}</h5>
                                        <p className="text-slate-400 text-sm mt-1 italic">{exp.company}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-white font-bold text-2xl mb-8 flex items-center gap-3">
                                <motion.span
                                    initial={{ width: 0 }}
                                    whileInView={{ width: 40 }}
                                    transition={{ duration: 0.8 }}
                                    className="h-px bg-purple-500"
                                /> Education
                            </h4>
                            <div className="space-y-8">
                                {education.map((edu) => (
                                    <div key={edu.degree} className="border-l-2 border-slate-800 pl-6 ml-1 transition-all duration-300 hover:border-purple-500 group/item">
                                        <span className="text-xs font-mono text-purple-500 font-bold">{edu.year}</span>
                                        <h5 className="text-white font-bold text-lg uppercase mt-2 group-hover/item:translate-x-1 transition-transform">{edu.degree}</h5>
                                        <p className="text-slate-500 text-xs mt-1">{edu.school}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;