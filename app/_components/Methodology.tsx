'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Code2, Cpu, Figma, Globe } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PIPELINE_STEPS = [
    {
        step: 'DESIGN',
        heading: 'Figma & UI Exploration',
        description:
            'Translating brand ideas into digital visual spaces. Wireframing, typographic selection, palette mapping, and responsive high-fidelity layout prototyping.',
        icon: 'Figma',
    },
    {
        step: 'DEVELOP',
        heading: 'Clean & Semantic Code',
        description:
            'Converting mockups into pixel-perfect structures using HTML5, CSS3, and JavaScript. Writing semantic, fast, and structured markup designed for longevity.',
        icon: 'Code',
    },
    {
        step: 'REFINE',
        heading: 'Optimize & Animate',
        description:
            'Tuning responsiveness, loading times, and SEO. Implementing micro-interactions and smooth, deliberate motion that guides rather than distracts.',
        icon: 'Cpu',
    },
    {
        step: 'DEPLOY',
        heading: 'Deliver to Production',
        description:
            'Publishing to performant hosting platforms (Vercel, Netlify, GitHub Pages). Setting up CI/CD pipelines directly linked with Git version control.',
        icon: 'Globe',
    },
];

const Methodology = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activePhase, setActivePhase] = useState<number>(0);
    const [isHovered, setIsHovered] = useState<boolean>(false);

    // Auto-cycle through the 4-phase pipeline unless the user is hovering
    useEffect(() => {
        if (isHovered) return;
        const timer = setInterval(() => {
            setActivePhase((prev) => (prev + 1) % 4);
        }, 2200);
        return () => clearInterval(timer);
    }, [isHovered]);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 70%',
                    end: 'bottom 70%',
                    scrub: 0.5,
                },
            });

            tl.fromTo(
                '.methodology-item',
                {
                    y: 60,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    ease: 'none',
                },
            );
        },
        { scope: containerRef },
    );

    const renderIcon = (iconName: string, _isActive: boolean) => {
        void _isActive;
        const iconProps = { className: 'size-4' };
        switch (iconName) {
            case 'Figma':
                return <Figma {...iconProps} />;
            case 'Code':
                return <Code2 {...iconProps} />;
            case 'Cpu':
                return <Cpu {...iconProps} />;
            case 'Globe':
                return <Globe {...iconProps} />;
            default:
                return <Code2 {...iconProps} />;
        }
    };

    return (
        <section className="py-20 md:py-28" id="methodology">
            <div className="container" ref={containerRef}>
                {/* Section Tag */}
                <div className="methodology-item flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#59C749] mb-4">
                    <span className="size-1.5 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749]" />
                    05 / METHODOLOGICAL ARCHITECTURE
                </div>

                {/* Main Headline */}
                <h2 className="methodology-item text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-foreground max-w-4xl mb-12 md:mb-16">
                    The interactive{' '}
                    <span className="text-[#59C749] font-normal">
                        design-to-code
                    </span>{' '}
                    workflow pipeline.
                </h2>

                {/* Grid of 4 Pipeline Step Cards with Connecting Pulse Line */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative">
                    {/* Glowing Pipeline Flow Line */}
                    <div className="hidden lg:block absolute top-[42px] left-[8%] right-[8%] h-[1px] bg-border z-0">
                        <div className="absolute top-0 left-0 w-16 h-[2px] bg-[#59C749] animate-flow-pulse shadow-[0_0_8px_#59C749]" />
                    </div>

                    {PIPELINE_STEPS.map((step, index) => {
                        const isActive = activePhase === index;
                        return (
                            <div
                                key={step.step}
                                onMouseEnter={() => {
                                    setActivePhase(index);
                                    setIsHovered(true);
                                }}
                                onMouseLeave={() => setIsHovered(false)}
                                className={`methodology-item relative z-10 bg-card border rounded-2xl p-6 flex flex-col justify-between min-h-[310px] transition-all duration-300 cursor-pointer group shadow-sm hover:shadow-md ${
                                    isActive
                                        ? 'border-[#59C749] bg-[#59C749]/[0.04] ring-1 ring-[#59C749]/30'
                                        : 'border-border hover:border-[#59C749]/40'
                                }`}
                            >
                                {/* Card Header */}
                                <div className="flex items-center justify-between mb-6">
                                    <div
                                        className={`text-[10px] font-mono font-bold tracking-wider transition-colors duration-300 ${
                                            isActive
                                                ? 'text-[#59C749]'
                                                : 'text-muted-foreground'
                                        }`}
                                    >
                                        PHASE 0{index + 1}
                                    </div>
                                    <div
                                        className={`size-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                                            isActive
                                                ? 'bg-[#59C749] text-black shadow-lg shadow-[#59C749]/20 scale-105'
                                                : 'bg-black/5 text-muted-foreground group-hover:text-[#59C749] group-hover:bg-[#59C749]/10 scale-100'
                                        }`}
                                    >
                                        {renderIcon(step.icon, isActive)}
                                    </div>
                                </div>

                                {/* Card Body */}
                                <div className="flex-1 flex flex-col justify-start">
                                    <h3
                                        className={`font-mono font-bold text-xs uppercase tracking-widest mb-1.5 transition-colors duration-300 ${
                                            isActive
                                                ? 'text-[#59C749]'
                                                : 'text-foreground/70'
                                        }`}
                                    >
                                        {step.step}
                                    </h3>
                                    <h4 className="font-bold text-sm text-foreground leading-tight mb-3">
                                        {step.heading}
                                    </h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed font-normal">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Animated Footer Widget for Each Phase */}
                                <div className="mt-6 pt-4 border-t border-border h-16 relative overflow-hidden flex items-center justify-center shrink-0">
                                    {index === 0 && (
                                        /* Phase 1: Spinning Orbit & Responsive Width Bars */
                                        <div className="w-full h-full flex items-center justify-around px-4 opacity-80 group-hover:opacity-100 transition-opacity">
                                            <div
                                                className={`size-8 rounded-full border border-dashed border-foreground/30 flex items-center justify-center relative ${
                                                    isActive ? 'animate-spin' : ''
                                                }`}
                                                style={{ animationDuration: '20s' }}
                                            >
                                                <div className="size-4 rounded-full border border-[#59C749]/40 flex items-center justify-center">
                                                    <span className="size-1.5 bg-[#59C749] rounded-full" />
                                                </div>
                                                <div className="absolute -top-1 left-1/2 size-1.5 bg-muted-foreground rounded-full transform -translate-x-1/2" />
                                            </div>
                                            <div className="flex flex-col gap-1.5">
                                                <div
                                                    className={`h-1.5 rounded transition-all duration-500 ${
                                                        isActive
                                                            ? 'w-12 bg-[#59C749]'
                                                            : 'w-8 bg-border'
                                                    }`}
                                                />
                                                <div
                                                    className={`h-1.5 rounded transition-all duration-500 ${
                                                        isActive
                                                            ? 'w-8 bg-[#3ea630]'
                                                            : 'w-12 bg-muted'
                                                    }`}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {index === 1 && (
                                        /* Phase 2: Live Code Typing "<div class='ui'> <h1>Idea</h1> </div>" */
                                        <div className="w-full h-full flex flex-col justify-center items-start px-4 font-mono text-[9px] opacity-80 group-hover:opacity-100 transition-opacity">
                                            <div className="flex items-center gap-1 text-[#2d7d20] font-semibold">
                                                <span>&lt;div</span>
                                                <span className="text-muted-foreground font-normal">class=</span>
                                                <span className="text-[#3ea630] font-normal">&quot;ui&quot;</span>
                                                <span>&gt;</span>
                                            </div>
                                            <div className="pl-3 flex items-center gap-1 text-muted-foreground font-semibold">
                                                <span>&lt;h1&gt;</span>
                                                <span
                                                    className={`inline-block overflow-hidden h-2.5 text-foreground font-bold transition-all duration-500 ${
                                                        isActive
                                                            ? 'w-10 border-r border-[#59C749]'
                                                            : 'w-0'
                                                    }`}
                                                >
                                                    Idea
                                                </span>
                                                <span>&lt;/h1&gt;</span>
                                            </div>
                                            <div className="text-[#2d7d20] font-semibold">&lt;/div&gt;</div>
                                        </div>
                                    )}

                                    {index === 2 && (
                                        /* Phase 3: Circular SVG Gauge Meter 40 -> 100 */
                                        <div className="w-full h-full flex items-center justify-center gap-4 px-4 opacity-80 group-hover:opacity-100 transition-opacity">
                                            <div className="relative size-10 flex items-center justify-center">
                                                <svg
                                                    viewBox="0 0 36 36"
                                                    className="w-full h-full transform -rotate-90"
                                                >
                                                    <path
                                                        className="text-border"
                                                        strokeWidth="3"
                                                        stroke="currentColor"
                                                        fill="none"
                                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                    />
                                                    <path
                                                        className="text-[#59C749] transition-all duration-1000 ease-out"
                                                        strokeDasharray={
                                                            isActive ? '95, 100' : '40, 100'
                                                        }
                                                        strokeWidth="3.5"
                                                        strokeLinecap="round"
                                                        stroke="currentColor"
                                                        fill="none"
                                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                    />
                                                </svg>
                                                <span className="absolute text-[8px] font-mono font-bold text-foreground">
                                                    {isActive ? '100' : '40'}
                                                </span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[7px] font-mono font-bold tracking-widest text-muted-foreground uppercase">
                                                    LATENCY
                                                </span>
                                                <span className="text-[10px] font-mono font-bold text-[#59C749]">
                                                    OPTIMAL
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    {index === 3 && (
                                        /* Phase 4: Hosting Endpoint Ping + Live Online */
                                        <div className="w-full h-full flex items-center justify-center gap-3 px-4 opacity-80 group-hover:opacity-100 transition-opacity">
                                            <div className="relative size-4 flex items-center justify-center">
                                                <span className="absolute size-full rounded-full bg-[#59C749]/30 animate-ping" />
                                                <span className="size-2 rounded-full bg-[#59C749] z-10" />
                                            </div>
                                            <div className="flex flex-col text-left">
                                                <span className="text-[7px] font-mono font-bold tracking-widest text-muted-foreground uppercase">
                                                    HOSTING ENDPOINT
                                                </span>
                                                <span
                                                    className={`text-[10px] font-mono font-bold transition-colors duration-300 ${
                                                        isActive
                                                            ? 'text-[#59C749]'
                                                            : 'text-muted-foreground'
                                                    }`}
                                                >
                                                    {isActive ? 'LIVE ONLINE' : 'STANDBY'}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Methodology;