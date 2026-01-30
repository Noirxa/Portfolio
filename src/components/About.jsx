

import { education, experience } from '../data';

const About = () => (
    <section className="relative z-10 py-24 px-6 max-w-6xl mx-auto border-t border-white/5 text-left">
        <div className="grid md:grid-cols-2 gap-16 items-start">

            {/* Profile Content */}
            <div className="space-y-10">
                <div className="space-y-6">
                    <h2 className="text-sm font-mono text-pink-500 uppercase tracking-widest">01 / Profile</h2>

                    <h3 className="text-6xl text-white font-black tracking-tighter leading-tight italic uppercase">
                        Business Logic. <br />
                        <span className="text-pink-500">Frontend Driven.</span>
                    </h3>

                    <p className="text-slate-300 text-xl leading-relaxed">
                        I bridge the gap between complex systems and intuitive design. My background in International Business allows me to approach every technical challenge with a professional, solution-oriented mindset.
                    </p>
                </div>

                <div className="p-8 border border-pink-500/20 bg-pink-500/5 rounded-2xl backdrop-blur-sm">
                    <h4 className="text-pink-400 font-mono text-xs uppercase mb-4 tracking-widest font-bold">The Edge</h4>
                    <p className="text-slate-200 text-lg italic leading-relaxed">
                        I have already hit the ground running in global environments. From managing contracts in Paris to leading teams in high-pressure retail, I know the professional drill.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
                    <div className="space-y-3">
                        <h4 className="text-white font-bold text-lg uppercase">Current Stack</h4>
                        <ul className="text-slate-400 space-y-2 text-md">
                            <li>React & Tailwind</li>
                            <li>PHP & Laravel</li>
                            <li>UI/UX Implementation</li>
                        </ul>
                    </div>
                    <div className="space-y-3">
                        <h4 className="text-pink-500 font-bold text-lg uppercase">Growth Points</h4>
                        <ul className="text-slate-400 space-y-2 text-md">
                            <li>Framer Motion</li>
                            <li>Advanced Backend</li>
                            <li>Web Services</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Track Record Cards */}
            <div className="space-y-12 bg-white/5 p-10 rounded-[2.5rem] border border-white/10 shadow-2xl lg:mt-10">
                <div>
                    <h4 className="text-white font-bold text-2xl mb-8 flex items-center gap-3">
                        <span className="w-10 h-px bg-pink-500"></span> Experience
                    </h4>
                    <div className="space-y-8">
                        {experience.map((exp) => (
                            <div key={exp.role} className="border-l-2 border-slate-800 pl-6 ml-1">
                                <span className="text-xs font-mono text-pink-500 font-bold">{exp.period}</span>
                                <h5 className="text-white font-bold text-lg uppercase mt-2">{exp.role}</h5>
                                <p className="text-slate-400 text-sm mt-1 italic">{exp.company}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-bold text-2xl mb-8 flex items-center gap-3">
                        <span className="w-10 h-px bg-purple-500"></span> Education
                    </h4>
                    <div className="space-y-8">
                        {education.map((edu) => (
                            <div key={edu.degree} className="border-l-2 border-slate-800 pl-6 ml-1">
                                <span className="text-xs font-mono text-purple-500 font-bold">{edu.year}</span>
                                <h5 className="text-white font-bold text-lg uppercase mt-2">{edu.degree}</h5>
                                <p className="text-slate-500 text-xs mt-1">{edu.school}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    </section>
);

export default About;
