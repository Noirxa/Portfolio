import { motion as Motion } from 'framer-motion';

const Hero = ({ variants }) => {
    const reveal = {
        hidden: { y: 100, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section className="relative z-10 h-screen flex flex-col items-center justify-center px-6 text-center">
            <Motion.div initial="hidden" animate="visible" variants={variants}>

                {/* Spectacular Masked Reveal */}
                <div className="overflow-hidden">
                    <Motion.h1
                        variants={reveal}
                        className="text-7xl md:text-[10rem] font-black tracking-tighter text-white uppercase leading-[0.8]"
                    >
                        Fullstack <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500">
                            Developer
                        </span>
                    </Motion.h1>
                </div>

                <Motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="mt-12 flex flex-col items-center gap-6"
                >
                    <div className="py-1 px-6 border border-white/10 bg-white/5 backdrop-blur-md rounded-full text-pink-400 font-mono text-sm uppercase tracking-[0.2em]">
                        Backend Logic / Frontend Soul
                    </div>

                    <Motion.a
                        href="/Aya_Zaid_CV_Internship.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        download="Aya_Zaid_CV_Internship.pdf"
                        whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(219, 39, 119, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-full transition-all shadow-lg shadow-pink-500/20 uppercase tracking-widest text-xs"
                    >
                        Download CV
                    </Motion.a>
                </Motion.div>

                {/* Subtext with High-Contrast Highlight */}
                <Motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="mt-10 text-slate-400 max-w-2xl mx-auto text-xl font-light leading-relaxed"
                >
                    Creative student at{' '}
                    <span className="text-white font-medium">Hogeschool Rotterdam</span>,
                    specialized in UI implementation and technical adaptability.
                </Motion.p>
            </Motion.div>
        </section>
    );
};

export default Hero;