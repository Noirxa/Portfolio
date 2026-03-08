import { motion as Motion } from 'framer-motion';

const Contact = () => {
    // Reveal variants for the main headline
    const titleVariants = {
        hidden: { y: "50%", opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section className="relative z-10 py-48 px-6 text-center overflow-hidden">
            {/* 1. Status Badge */}
            <Motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-8 backdrop-blur-sm"
            >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
                </span>
                <span className="text-xs font-mono text-pink-300 uppercase tracking-widest font-bold">
                    Available for International Internship
                </span>
            </Motion.div>

            {/* 2. Headline */}
            <div className="overflow-hidden mb-16">
                <Motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={titleVariants}
                    className="text-6xl md:text-8xl font-black text-white tracking-tighter italic uppercase leading-none"
                >
                    Let's build the <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                        Future Together.
                    </span>
                </Motion.h2>
            </div>

            {/* 3. Links and CTA Column */}
            <div className="flex flex-col items-center gap-12">

                {/* Secondary Links Row */}
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    {/* Email link */}
                    <Motion.a
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        href="mailto:ayacollege04@gmail.com"
                        className="group relative text-2xl font-black text-white uppercase tracking-tighter transition-colors"
                    >
                        Email Me
                        <span className="absolute -bottom-1 left-0 w-full h-1 bg-pink-600 origin-left transition-transform duration-300 group-hover:bg-pink-400 group-hover:scale-x-110"></span>
                    </Motion.a>

                    {/* GitHub link */}
                    <Motion.a
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        href="https://github.com/Noirxa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative text-2xl font-black text-white uppercase tracking-tighter transition-colors"
                    >
                        GitHub
                        <span className="absolute -bottom-1 left-0 w-full h-1 bg-indigo-600 origin-left transition-transform duration-300 group-hover:bg-indigo-400 group-hover:scale-x-110"></span>
                    </Motion.a>
                </div>

                {/* 4. Main CTA */}
                <Motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="mt-4"
                >
                    <Motion.a
                        href="/Aya_Zaid_CV_Internship.pdf"
                        download
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0px 20px 40px rgba(236, 72, 153, 0.3)"
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="px-12 py-5 bg-gradient-to-r from-pink-600 via-fuchsia-600 to-purple-600 text-white font-black rounded-full uppercase tracking-[0.2em] text-sm shadow-2xl shadow-pink-500/20 inline-block"
                    >
                        Download CV
                    </Motion.a>
                </Motion.div>
            </div>

            {/* Subtle background ambiance */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[800px] h-[400px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />
        </section>
    );
};

export default Contact;