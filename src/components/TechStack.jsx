// import { skills } from '../data';
//
// const TechStack = () => {
//     const languages = [
//         { name: "Dutch", level: "Native", width: "100%" },
//         { name: "English", level: "C1", width: "90%" },
//         { name: "Arabic", level: "B1", width: "60%" },
//         { name: "Spanish", level: "A2", width: "40%" }
//     ];
//
//     return (
//         <section className="relative z-10 py-32 px-6 max-w-6xl mx-auto">
//             <div className="grid md:grid-cols-2 gap-20">
//                 {/* Tech Skills */}
//                 <div>
//                     <h2 className="text-sm font-mono text-pink-500 uppercase tracking-widest mb-12 text-left">02 / Tech Stack</h2>
//                     <div className="grid grid-cols-2 gap-4">
//                         {skills.map((skill) => (
//                             <div key={skill.name} className="p-6 border border-white/5 bg-white/5 backdrop-blur-sm text-center hover:border-pink-500/50 hover:bg-white/10 transition-all duration-300 group rounded-xl">
//                                 <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300 grayscale group-hover:grayscale-0">{skill.icon}</div>
//                                 <span className="text-slate-300 font-medium tracking-tight uppercase text-sm">{skill.name}</span>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//
//                 {/* International Languages */}
//                 <div>
//                     <h2 className="text-sm font-mono text-purple-500 uppercase tracking-widest mb-12 text-left">02.1 / Languages</h2>
//                     <div className="space-y-8">
//                         {languages.map((lang) => (
//                             <div key={lang.name} className="space-y-2">
//                                 <div className="flex justify-between items-end">
//                                     <span className="text-white font-bold uppercase tracking-tighter">{lang.name}</span>
//                                     <span className="text-pink-500 font-mono text-xs">{lang.level}</span>
//                                 </div>
//                                 <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
//                                     <div
//                                         className="h-full bg-gradient-to-r from-pink-500 to-purple-600 transition-all duration-1000"
//                                         style={{ width: lang.width }}
//                                     ></div>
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

import { skills } from '../data';

const TechStack = () => {
    const languages = [
        { name: "Dutch", level: "Native", width: "100%" },
        { name: "English", level: "C1 - Advanced", width: "90%" },
        { name: "Arabic", level: "B1 - Intermediate", width: "65%" },
        { name: "Spanish", level: "A2 - Elementary", width: "40%" }
    ];

    return (
        <section className="relative z-10 py-32 px-6 max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-20">
                <div className="lg:col-span-3">
                    <h2 className="text-sm font-mono text-pink-500 uppercase tracking-widest mb-12 text-left">02 / Technical Skills</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                        {skills.map((skill) => (
                            <div key={skill.name} className="p-6 border border-white/5 bg-white/5 backdrop-blur-sm text-center hover:border-pink-500/50 hover:bg-white/10 transition-all duration-300 group rounded-2xl">
                                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 grayscale group-hover:grayscale-0">{skill.icon}</div>
                                <span className="text-white font-bold tracking-tight uppercase text-xs">{skill.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-12">
                    <h2 className="text-sm font-mono text-purple-500 uppercase tracking-widest mb-12 text-left">02.1 / Professional Languages</h2>
                    <div className="space-y-10 text-left">
                        {languages.map((lang) => (
                            <div key={lang.name} className="group">
                                <div className="flex justify-between items-end mb-3">
                                    <span className="text-xl text-white font-black uppercase tracking-tighter">{lang.name}</span>
                                    <span className="text-pink-500 font-mono text-xs font-bold uppercase tracking-widest">{lang.level}</span>
                                </div>
                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
                                    <div className="h-full bg-gradient-to-r from-pink-500 to-fuchsia-500 transition-all duration-1000" style={{ width: lang.width }}></div>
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