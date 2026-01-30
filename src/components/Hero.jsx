// import { motion } from 'framer-motion';
//
// const Hero = ({ variants }) => (
//     <section className="relative z-10 h-screen flex flex-col items-center justify-center px-6 text-center">
//         <motion.div initial="hidden" animate="visible" variants={variants}>
//             <motion.h1 className="text-7xl md:text-[10rem] font-black tracking-tighter text-white uppercase leading-[0.8]">
//                 Fullstack <br />
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500">
//                     Developer
//                 </span>
//             </motion.h1>
//
//             <div className="mt-12 flex flex-col items-center gap-6">
//                 <div className="py-1 px-6 border border-white/10 bg-white/5 backdrop-blur-md rounded-full text-pink-400 font-mono text-sm uppercase tracking-[0.2em]">
//                     Backend Logic / Frontend Soul
//                 </div>
//
//                 <a
//                     href="/Aya_Zaid_CV.pdf"
//                     download
//                     className="px-8 py-3 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-full transition-all shadow-lg shadow-pink-500/20 uppercase tracking-widest text-xs"
//                 >
//                     Download CV
//                 </a>
//             </div>
//
//             <p className="mt-10 text-slate-400 max-w-2xl mx-auto text-xl font-light leading-relaxed">
//                 Creative and motivated student at Hogeschool Rotterdam, specializing in UI implementation and technical adaptability.
//             </p>
//         </motion.div>a/
//     </section>
// );
//
// export default Hero;

import { motion } from 'framer-motion';

const Hero = ({ variants }) => (
    <section className="relative z-10 h-screen flex flex-col items-center justify-center px-6 text-center">
        <motion.div initial="hidden" animate="visible" variants={variants}>
            <motion.h1 className="text-7xl md:text-[10rem] font-black tracking-tighter text-white uppercase leading-[0.8]">
                Fullstack <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500">Developer</span>
            </motion.h1>

            <div className="mt-12 flex flex-col items-center gap-6">
                <div className="py-1 px-6 border border-white/10 bg-white/5 backdrop-blur-md rounded-full text-pink-400 font-mono text-sm uppercase tracking-[0.2em]">
                    Backend Logic / Frontend Soul
                </div>

                <a
                    href="/Aya_Zaid_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Aya_Zaid_CV.pdf"
                    className="px-8 py-3 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-full transition-all shadow-lg shadow-pink-500/20 uppercase tracking-widest text-xs"
                >
                    Download CV
                </a>
            </div>

            <p className="mt-10 text-slate-400 max-w-2xl mx-auto text-xl font-light leading-relaxed">
                Creative student at Hogeschool Rotterdam, specialized in UI implementation and technical adaptability[cite: 9, 64].
            </p>
        </motion.div>
    </section>
);

export default Hero;