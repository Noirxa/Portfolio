//
//
// import { skills } from '../data';
//
// const TechStack = () => {
//     const languages = [
//         { name: "Dutch", level: "Native", width: "100%" },
//         { name: "English", level: "C1 - Advanced", width: "90%" },
//         { name: "Arabic", level: "B1 - Intermediate", width: "65%" },
//         { name: "Spanish", level: "A2 - Elementary", width: "40%" }
//     ];
//
//     return (
//         <section className="relative z-10 py-32 px-6 max-w-6xl mx-auto">
//             <div className="grid lg:grid-cols-5 gap-20">
//                 <div className="lg:col-span-3">
//                     <h2 className="text-sm font-mono text-pink-500 uppercase tracking-widest mb-12 text-left">02 / Technical Skills</h2>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
//                         {skills.map((skill) => (
//                             <div key={skill.name} className="p-6 border border-white/5 bg-white/5 backdrop-blur-sm text-center hover:border-pink-500/50 hover:bg-white/10 transition-all duration-300 group rounded-2xl">
//                                 <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 grayscale group-hover:grayscale-0">{skill.icon}</div>
//                                 <span className="text-white font-bold tracking-tight uppercase text-xs">{skill.name}</span>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//
//                 <div className="lg:col-span-2 space-y-12">
//                     <h2 className="text-sm font-mono text-purple-500 uppercase tracking-widest mb-12 text-left">02.1 / Professional Languages</h2>
//                     <div className="space-y-10 text-left">
//                         {languages.map((lang) => (
//                             <div key={lang.name} className="group">
//                                 <div className="flex justify-between items-end mb-3">
//                                     <span className="text-xl text-white font-black uppercase tracking-tighter">{lang.name}</span>
//                                     <span className="text-pink-500 font-mono text-xs font-bold uppercase tracking-widest">{lang.level}</span>
//                                 </div>
//                                 <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
//                                     <div className="h-full bg-gradient-to-r from-pink-500 to-fuchsia-500 transition-all duration-1000" style={{ width: lang.width }}></div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };
//
// export default TechStack;

import { motion as Motion } from 'framer-motion';
import { skills } from '../data';

const TechStack = () => {
    const languages = [
        { name: "Dutch", level: "Native", width: "100%" },
        { name: "English", level: "C1 - Advanced", width: "90%" },
        { name: "Arabic", level: "B1 - Intermediate", width: "65%" },
        { name: "Spanish", level: "A2 - Elementary", width: "40%" }
    ];

    // Variants for the skill grid items
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <section className="relative z-10 py-32 px-6 max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-20">
                {/* Technical Skills Column */}
                <div className="lg:col-span-3">
                    <Motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-mono text-pink-500 uppercase tracking-widest mb-12 text-left"
                    >
                        02 / Technical Skills
                    </Motion.h2>

                    <Motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-2 sm:grid-cols-3 gap-6"
                    >
                        {skills.map((skill) => (
                            <Motion.div
                                key={skill.name}
                                variants={itemVariants}
                                whileHover={{ y: -5, borderColor: "rgba(236, 72, 153, 0.5)" }}
                                className="p-6 border border-white/5 bg-white/5 backdrop-blur-sm text-center hover:bg-white/10 transition-colors duration-300 group rounded-2xl cursor-default"
                            >
                                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 grayscale group-hover:grayscale-0">
                                    {skill.icon}
                                </div>
                                <span className="text-white font-bold tracking-tight uppercase text-xs">
                                    {skill.name}
                                </span>
                            </Motion.div>
                        ))}
                    </Motion.div>
                </div>

                {/*  Languages Column */}
                <div className="lg:col-span-2 space-y-12">
                    <Motion.h2
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-mono text-purple-500 uppercase tracking-widest mb-12 text-left"
                    >
                        02.1 / Languages
                    </Motion.h2>

                    <div className="space-y-10 text-left">
                        {languages.map((lang, index) => (
                            <div key={lang.name} className="group">
                                <div className="flex justify-between items-end mb-3">
                                    <Motion.span
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="text-xl text-white font-black uppercase tracking-tighter"
                                    >
                                        {lang.name}
                                    </Motion.span>
                                    <Motion.span
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: index * 0.1 + 0.2 }}
                                        viewport={{ once: true }}
                                        className="text-pink-500 font-mono text-xs font-bold uppercase tracking-widest"
                                    >
                                        {lang.level}
                                    </Motion.span>
                                </div>
                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
                                    <Motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: lang.width }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 1.5,
                                            delay: index * 0.1,
                                            ease: [0.16, 1, 0.3, 1]
                                        }}
                                        className="h-full bg-gradient-to-r from-pink-500 to-fuchsia-500"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechStack;