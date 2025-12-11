import React, { useEffect } from 'react';

const App = () => {
    // Load Lemon Squeezy script
    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://assets.lemonsqueezy.com/lemon.js';
        script.defer = true;
        document.body.appendChild(script);
        return () => document.body.removeChild(script);
    }, []);

    const WaveIcon = () => (
        <svg className="w-16 h-16 md:w-24 md:h-24" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 30 Q 15 10, 25 30 T 45 30 T 65 30 T 85 30 T 105 30" strokeLinecap="round"/>
            <path d="M5 40 Q 20 20, 35 40 T 65 40 T 95 40" strokeLinecap="round" opacity="0.5"/>
            <path d="M5 50 Q 25 35, 45 50 T 85 50" strokeLinecap="round" opacity="0.3"/>
        </svg>
    );

    const TextureIcon = () => (
        <svg className="w-12 h-12 md:w-16 md:h-16" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="5" y="5" width="40" height="40" rx="2"/>
            <line x1="5" y1="15" x2="45" y2="15" opacity="0.3"/>
            <line x1="5" y1="25" x2="45" y2="25" opacity="0.3"/>
            <line x1="5" y1="35" x2="45" y2="35" opacity="0.3"/>
            <line x1="15" y1="5" x2="15" y2="45" opacity="0.3"/>
            <line x1="25" y1="5" x2="25" y2="45" opacity="0.3"/>
            <line x1="35" y1="5" x2="35" y2="45" opacity="0.3"/>
        </svg>
    );

    const LoopIcon = () => (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/>
            <path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>
        </svg>
    );

    const features = [
        { title: 'DRUMLESS', desc: 'Pure musical textures. Add your own drums.' },
        { title: 'LOOP-READY', desc: 'Seamless loops. Drag, drop, create.' },
        { title: 'ROYALTY-FREE', desc: 'Use in any project. Keep 100%.' },
    ];

    return (
        <div className="min-h-screen bg-slate-900 flex justify-center p-2 md:p-6">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&family=Permanent+Marker&family=Space+Mono:wght@400;700&display=swap');
                .font-marker { font-family: 'Permanent Marker', cursive; }
                .font-hand { font-family: 'Kalam', cursive; }
                .font-mono { font-family: 'Space Mono', monospace; }
                .paper-bg {
                    background-color: #1e1e1e;
                    background-image: 
                        linear-gradient(90deg, transparent 39px, #3b3b3b 39px, #3b3b3b 41px, transparent 41px),
                        linear-gradient(rgba(60,60,60,0.3) 1px, transparent 1px);
                    background-size: 100% 100%, 100% 2rem;
                }
                @media (max-width: 768px) {
                    .paper-bg {
                        background-image: 
                            linear-gradient(90deg, transparent 12px, #3b3b3b 12px, #3b3b3b 14px, transparent 14px),
                            linear-gradient(rgba(60,60,60,0.3) 1px, transparent 1px);
                    }
                }
                .tape { background: linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%); }
                .polaroid { background: #2a2a2a; box-shadow: 0 4px 20px rgba(0,0,0,0.4); }
                .sticky-note { background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); box-shadow: 2px 3px 15px rgba(0,0,0,0.3); }
                .glow { box-shadow: 0 0 30px rgba(251, 191, 36, 0.3); }
                .lemonsqueezy-button {
                    display: inline-flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    padding: 1rem 2.5rem !important;
                    font-family: 'Permanent Marker', cursive !important;
                    font-size: 1.25rem !important;
                    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%) !important;
                    color: #1e1e1e !important;
                    border: none !important;
                    border-radius: 0.5rem !important;
                    cursor: pointer !important;
                    transition: all 0.2s !important;
                    text-decoration: none !important;
                    box-shadow: 0 4px 15px rgba(251, 191, 36, 0.4) !important;
                }
                .lemonsqueezy-button:hover {
                    transform: scale(1.05) !important;
                    box-shadow: 0 6px 25px rgba(251, 191, 36, 0.5) !important;
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(-2deg); }
                    50% { transform: translateY(-10px) rotate(-2deg); }
                }
                .float-anim { animation: float 4s ease-in-out infinite; }
            `}</style>

            <main className="w-full max-w-3xl bg-[#1e1e1e] paper-bg shadow-2xl rounded-lg flex flex-col min-h-screen font-hand text-slate-200 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-10 right-10 w-20 h-20 border border-amber-500/20 rounded-full blur-sm" />
                <div className="absolute bottom-20 left-10 w-32 h-32 border border-amber-500/10 rounded-full blur-md" />

                <div className="flex-1 p-5 md:p-10 relative z-10">
                    {/* Header */}
                    <header className="text-center mb-8 md:mb-12">
                        <div className="inline-block mb-4">
                            <span className="text-[10px] md:text-xs font-mono text-amber-400/70 tracking-widest">SONIDO IGNACIO PRESENTS</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-marker text-white tracking-tight mb-2">
                            TXTRS
                        </h1>
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-px w-12 bg-amber-500/50" />
                            <span className="font-mono text-amber-400 text-sm md:text-base">VOL 1</span>
                            <div className="h-px w-12 bg-amber-500/50" />
                        </div>
                        <p className="font-mono text-slate-400 text-xs md:text-sm tracking-wide">
                            DRUMLESS MUSICAL TEXTURES
                        </p>
                    </header>

                    {/* Visual Element */}
                    <div className="flex justify-center mb-8 md:mb-12">
                        <div className="polaroid p-3 md:p-4 transform -rotate-2 float-anim">
                            <div className="tape absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-4 rounded-sm" />
                            <div className="w-40 h-40 md:w-56 md:h-56 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-slate-700 text-amber-400">
                                <WaveIcon />
                            </div>
                            <p className="font-marker text-center text-xs md:text-sm mt-2 text-slate-400">PURE TEXTURE</p>
                        </div>
                    </div>

                    {/* Buy Button - CENTERED */}
                    <div className="flex justify-center mb-10 md:mb-14">
                        <div className="text-center">
                            <a 
                                href="https://ignimiusi.lemonsqueezy.com/buy/ce0ba4be-dab7-4f44-94e8-3278dffe4743?embed=1" 
                                className="lemonsqueezy-button"
                            >
                                GET TXTRS VOL 1
                            </a>
                            <p className="mt-3 text-slate-500 text-xs font-mono">Instant download • WAV files</p>
                        </div>
                    </div>

                    {/* Features */}
                    <section className="mb-10 md:mb-14">
                        <div className="grid grid-cols-3 gap-2 md:gap-4">
                            {features.map((feature, i) => (
                                <div key={i} className="text-center p-2 md:p-4">
                                    <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400">
                                        <TextureIcon />
                                    </div>
                                    <h3 className="font-marker text-[10px] md:text-sm text-white mb-1">{feature.title}</h3>
                                    <p className="text-[9px] md:text-xs text-slate-500 font-mono">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* What's Inside */}
                    <section className="mb-10 md:mb-14">
                        <div className="sticky-note p-4 md:p-5 max-w-md mx-auto transform rotate-1 text-slate-900">
                            <div className="tape absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-3 rounded-sm bg-white/30" />
                            <h2 className="font-marker text-base md:text-lg mb-3 text-center">WHAT'S INSIDE</h2>
                            <ul className="space-y-2 text-xs md:text-sm">
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-800">✓</span>
                                    <span>Textural loops ready to layer</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-800">✓</span>
                                    <span>No drums — add your own groove</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-800">✓</span>
                                    <span>High-quality WAV format</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-800">✓</span>
                                    <span>100% royalty-free</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Second CTA */}
                    <div className="flex justify-center mb-10">
                        <a 
                            href="https://ignimiusi.lemonsqueezy.com/buy/ce0ba4be-dab7-4f44-94e8-3278dffe4743?embed=1" 
                            className="lemonsqueezy-button"
                        >
                            BUY NOW
                        </a>
                    </div>

                    {/* About */}
                    <section className="border-t border-slate-700/50 pt-6 md:pt-8 text-center">
                        <p className="text-slate-500 text-xs md:text-sm mb-2 font-mono">
                            Crafted by <span className="text-amber-400">Sonido Ignacio</span>
                        </p>
                        <p className="text-slate-600 text-[10px] md:text-xs">
                            Medellín, Colombia • est. 2025
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default App;
