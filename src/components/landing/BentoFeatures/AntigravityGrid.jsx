import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Cpu, Zap, Box, Code2, LineChart, CpuIcon } from 'lucide-react';

const CardWrapper = ({ children, className = "", delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            className={`relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 p-8 shadow-2xl transition-all duration-300 hover:border-white/20 group ${className}`}
        >
            {/* Top lighting effect */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <div className="absolute -top-24 left-1/2 h-48 w-full -translate-x-1/2 bg-white/5 blur-[80px] group-hover:bg-white/10 transition-colors duration-500" />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
                {children}
            </div>
        </motion.div>
    );
};

const AntigravityGrid = () => {
    return (
        <section className="min-h-screen bg-neutral-950 py-24 px-6 md:px-12 text-white overflow-hidden">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-16 text-center md:text-left">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-bold mb-4 tracking-tight"
                >
                    Everything you need for <span className="text-neutral-400">Antigravity.</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-neutral-400 text-lg md:text-xl max-w-2xl"
                >
                    Streamlined, accessible, and powerful tools for next-gen propulsion.
                </motion.p>
            </div>

            {/* Grid Container */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">

                {/* Card 1: Core Orbit Technology */}
                <CardWrapper className="md:col-span-2 min-h-[400px]" delay={0.1}>
                    <div className="mb-auto">
                        <h3 className="text-2xl font-semibold mb-2">Core Orbit Technology</h3>
                        <p className="text-neutral-400">Precision anti-gravity field generation.</p>
                    </div>
                    <div className="relative mt-8 flex items-center justify-center flex-grow">
                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent z-10" />
                        <img
                            src="/orbit.png"
                            alt="Orbit"
                            className="w-full max-w-[500px] object-contain transform group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </CardWrapper>

                {/* Card 2: Simple powerful interface */}
                <CardWrapper className="md:col-start-3 md:row-span-2" delay={0.2}>
                    <div className="mb-6">
                        <h3 className="text-2xl font-semibold mb-2">Simple, powerful interface.</h3>
                        <p className="text-neutral-400">Intuitive zero-G controls.</p>
                    </div>
                    {/* UI Mockup Placeholder */}
                    <div className="flex-grow flex flex-col gap-4 mt-4">
                        <div className="w-full h-full rounded-2xl bg-neutral-800/50 border border-white/5 p-4 flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <div className="h-2 w-16 bg-white/10 rounded-full" />
                                <div className="h-6 w-6 rounded-full bg-white/10 flex items-center justify-center">
                                    <LineChart size={12} className="text-white/50" />
                                </div>
                            </div>
                            <div className="flex-grow flex items-end gap-1 px-2">
                                {[40, 70, 45, 90, 65, 80, 50, 85].map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: 0 }}
                                        whileInView={{ height: `${h}%` }}
                                        transition={{ delay: 0.5 + (i * 0.1), duration: 1 }}
                                        className="flex-grow bg-gradient-to-t from-white/20 to-white/5 rounded-t-sm"
                                    />
                                ))}
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="h-10 rounded-lg bg-white/5 border border-white/5 flex items-center px-3 gap-2">
                                    <Zap size={14} className="text-yellow-400" />
                                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full w-[80%] bg-yellow-400/50" />
                                    </div>
                                </div>
                                <div className="h-10 rounded-lg bg-white/5 border border-white/5 flex items-center px-3 gap-2">
                                    <Cpu size={14} className="text-cyan-400" />
                                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full w-[60%] bg-cyan-400/50" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Secondary mock widget */}
                        <div className="h-32 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 p-4 relative overflow-hidden group/widget">
                            <div className="absolute top-2 right-2 flex gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                                <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
                            </div>
                            <div className="mt-2 text-xs font-mono text-neutral-500">SYSTEM_STABILIZED: TRUE</div>
                            <div className="mt-1 text-xs font-mono text-neutral-500">THRUST_COORD: 0.982</div>
                            <div className="absolute bottom-0 right-0 p-4 transform translate-y-2 group-hover/widget:translate-y-0 transition-transform">
                                <Layout size={40} className="text-white/5" />
                            </div>
                        </div>
                    </div>
                </CardWrapper>

                {/* Card 3: AI Stabilization Integration */}
                <CardWrapper className="md:col-span-2" delay={0.3}>
                    <div className="flex flex-col md:flex-row gap-8 items-center h-full">
                        <div className="flex-shrink-0 md:w-1/2">
                            <h3 className="text-2xl font-semibold mb-2">AI Stabilization Integration</h3>
                            <p className="text-neutral-400 mb-6">Automated balance and thrust corrections.</p>

                            {/* Code Block Placeholder */}
                            <div className="rounded-xl bg-[#0d0d0d] border border-white/5 p-4 font-mono text-sm overflow-hidden">
                                <div className="flex gap-1.5 mb-3">
                                    <div className="w-2 h-2 rounded-full bg-white/10" />
                                    <div className="w-2 h-2 rounded-full bg-white/10" />
                                    <div className="w-2 h-2 rounded-full bg-white/10" />
                                </div>
                                <div className="text-blue-400">const<span className="text-white"> stabilizer = </span>new<span className="text-purple-400"> OrbitAI</span><span className="text-white">();</span></div>
                                <div className="text-neutral-500 mt-1">{"// Auto-correct active"}</div>
                                <div className="text-white mt-1">stabilizer.<span className="text-yellow-400">optimize</span>({'{'}</div>
                                <div className="text-white pl-4">thrust: <span className="text-orange-400">0.85</span>,</div>
                                <div className="text-white pl-4">vector: <span className="text-orange-400">"AUTO"</span></div>
                                <div className="text-white">{'}'});</div>
                            </div>
                        </div>

                        <div className="relative flex-grow h-full min-h-[200px] w-full flex items-center justify-center">
                            {/* AI/Robot Visual Placeholder */}
                            <div className="absolute inset-0 bg-blue-500/5 blur-[80px] rounded-full" />
                            <div className="relative z-10 w-48 h-48 bg-neutral-800 rounded-full border border-white/10 flex items-center justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent" />
                                <CpuIcon size={80} className="text-white/20" />
                                <motion.div
                                    animate={{
                                        boxShadow: ["0 0 20px rgba(59,130,246,0.2)", "0 0 40px rgba(59,130,246,0.4)", "0 0 20px rgba(59,130,246,0.2)"]
                                    }}
                                    transition={{ repeat: Infinity, duration: 3 }}
                                    className="w-24 h-24 rounded-full border border-blue-500/30 flex items-center justify-center"
                                >
                                    <div className="w-12 h-12 rounded-full bg-blue-500 blur-xl opacity-30" />
                                    <div className="absolute w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_2px_rgba(96,165,250,0.8)]" />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </CardWrapper>

                {/* Card 4: No-Code Lift */}
                <CardWrapper className="md:col-start-3" delay={0.4}>
                    <div className="mb-4">
                        <h3 className="text-2xl font-semibold mb-2">No-Code Lift</h3>
                        <p className="text-neutral-400">Deploy fields instantly.</p>
                    </div>
                    {/* Glowing Abstract Cube Placeholder */}
                    <div className="flex-grow flex items-center justify-center py-4">
                        <div className="relative group/cube">
                            <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-150 transform group-hover/cube:scale-[2] transition-transform duration-700 opacity-20" />
                            <motion.div
                                animate={{ rotateY: 360, rotateX: 360 }}
                                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                                style={{ transformStyle: 'preserve-3d' }}
                                className="w-20 h-20 border-2 border-white/20 flex items-center justify-center relative"
                            >
                                <Box size={40} className="text-white/40" />
                                <div className="absolute inset-0 bg-white/5 border border-white/10 transform translate-z-10" />
                                <div className="absolute inset-0 bg-white/5 border border-white/10 transform -translate-z-10" />
                            </motion.div>
                            <div className="mt-8 text-center text-[10px] font-mono tracking-widest text-white/30 uppercase">Deployment Ready</div>
                        </div>
                    </div>
                </CardWrapper>

            </div>
        </section>
    );
};

export default AntigravityGrid;
