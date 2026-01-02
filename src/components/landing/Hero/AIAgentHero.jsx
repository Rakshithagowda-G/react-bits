import React from 'react';

const AIAgentHero = () => {
    return (
        <section className="relative flex flex-col items-center text-white text-sm overflow-hidden min-h-screen bg-[#060010]">
            <style>
                {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
          .ai-agent-hero { font-family: 'Poppins', sans-serif; }
          .ai-agent-hero * { font-family: 'Poppins', sans-serif; }
          .btn-gradient {
            background: linear-gradient(90deg, #ff4d00, #372AAC, #0066ff);
            background-size: 200% auto;
            transition: 0.5s;
          }
          .btn-gradient:hover {
            background-position: right center;
          }
        `}
            </style>

            <div className="ai-agent-hero w-full flex flex-col items-center relative py-32 z-10 px-6">
                {/* Background SVG - The "Old Design" Background */}
                <svg
                    className="absolute -z-10 w-screen -mt-20 md:mt-0 opacity-60"
                    width="1440"
                    height="676"
                    viewBox="0 0 1440 676"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <rect x="-92" y="-948" width="1624" height="1624" rx="812" fill="url(#a)" />
                    <defs>
                        <radialGradient
                            id="a"
                            cx="0"
                            cy="0"
                            r="1"
                            gradientUnits="userSpaceOnUse"
                            gradientTransform="rotate(90 428 292)scale(812)"
                        >
                            <stop offset=".63" stopColor="#372AAC" stopOpacity="0" />
                            <stop offset="1" stopColor="#372AAC" />
                        </radialGradient>
                    </defs>
                </svg>

                {/* Content */}
                <div className="flex flex-col items-center text-center max-w-4xl pt-20">
                    <span className="mb-6 px-4 py-1 rounded-full border border-[#372AAC]/30 bg-[#372AAC]/10 text-[#7c3aed] text-xs font-semibold tracking-widest uppercase">
                        AI Agent Infrastructure
                    </span>

                    <h1 className="text-white text-5xl md:text-7xl font-bold mb-8 leading-tight">
                        Your next big idea's <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">just one prompt away.</span>
                    </h1>

                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-neutral-500 text-sm md:text-base mb-12">
                        <span className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-[#372AAC]"></div>
                            No credit card required
                        </span>
                        <span className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-[#372AAC]"></div>
                            Publish for free
                        </span>
                        <span className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-[#372AAC]"></div>
                            120 free credits
                        </span>
                        <span className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-[#372AAC]"></div>
                            Custom AI copy
                        </span>
                    </div>

                    <button className="btn-gradient px-10 py-5 rounded-full text-white font-bold text-xl shadow-[0_10px_30px_rgba(55,42,172,0.3)] hover:scale-105 transition-transform">
                        Get Started
                    </button>

                    <p className="mt-8 text-neutral-600 text-[10px] tracking-[0.2em] uppercase">
                        Skyneski Quantum AI • Beta 1.0
                    </p>
                </div>
            </div>

            {/* Fade to background */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060010] to-transparent pointer-events-none" />
        </section>
    );
};

export default AIAgentHero;
