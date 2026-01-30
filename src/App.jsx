import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Contact from './components/Contact';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

function App() {
    return (
        <div className="min-h-screen bg-[#05020c] text-slate-200 font-sans selection:bg-pink-500/30 overflow-x-hidden">
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-fuchsia-900/20 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full"></div>
            </div>

            <Hero variants={containerVariants} />
            <About />
            <TechStack />
            <Projects />
            <Contact />

            <footer className="relative z-10 py-12 px-6 flex justify-between text-slate-600 font-mono text-[10px] uppercase tracking-[0.2em] border-t border-white/5">
                <p>Designed for Growth</p>
                <p>© {new Date().getFullYear()} — Aya Zaid</p>
            </footer>
        </div>
    );
}

export default App;