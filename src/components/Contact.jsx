
import { motion } from 'framer-motion';

const Contact = () => (
    <section className="relative z-10 py-48 px-6 text-center">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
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
        </motion.div>

        <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-12 italic uppercase leading-none">
            Let's build the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                Future Together.
            </span>
        </h2>

        <div className="flex flex-col md:flex-row gap-12 justify-center items-center mt-16">
            <a href="mailto:ayacollege04@gmail.com" className="text-2xl font-black text-white border-b-4 border-pink-600 pb-1 hover:text-pink-500 transition-all uppercase tracking-tighter">
                Email Me
            </a>

            <a href="https://github.com/Noirxa" target="_blank" rel="noopener noreferrer" className="text-2xl font-black text-slate-500 border-b-4 border-slate-800 pb-1 hover:text-white transition-all uppercase tracking-tighter">
                GitHub
            </a>

            <a
                href="/Aya_Zaid_CV.pdf"
                download
                className="px-10 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-black rounded-full hover:scale-105 transition-transform uppercase tracking-widest text-sm shadow-xl shadow-pink-500/20"
            >
                Download CV
            </a>
        </div>
    </section>
);

export default Contact;