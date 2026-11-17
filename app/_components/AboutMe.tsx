'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';
import { Code2, Cpu, Layers, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutMe = () => {
    const container = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            // Entrance Scrub
            const tlIn = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-in',
                    trigger: container.current,
                    start: 'top 85%',
                    end: 'top 30%',
                    scrub: 0.6,
                },
            });

            tlIn.fromTo(
                '.slide-up-and-fade',
                {
                    y: 50,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.04,
                    ease: 'none',
                },
            );

            // Exit Scrub (drifts up as user transitions to Section 02)
            const tlOut = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-out',
                    trigger: container.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 0.8,
                },
            });

            tlOut.to('.slide-up-and-fade', {
                y: -70,
                opacity: 0,
                stagger: 0.02,
                ease: 'none',
            });
        },
        { scope: container },
    );

    return (
        <section className="py-20 md:py-28" id="about-me">
            <div className="container" ref={container}>
                {/* Section Tag */}
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#59C749] mb-4 slide-up-and-fade">
                    <span className="size-2 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749]" />
                    01 / CREATIVE FOUNDATION
                </div>

                {/* Headline: 3-line editorial layout */}
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 slide-up-and-fade leading-[1.1] max-w-4xl text-foreground">
                    Bridging the gap between <br />
                    <span className="text-[#59C749]">design aesthetics</span> and <br />
                    structured engineering.
                </h2>

                {/* Role Pills */}
                <div className="flex flex-wrap gap-2.5 mb-10 slide-up-and-fade">
                    <span className="text-xs px-4 py-2 rounded-full border border-border/80 bg-background-light/50 text-muted-foreground uppercase tracking-wider font-mono">
                        Frontend Developer | Web Designer
                    </span>
                    <span className="text-xs px-4 py-2 rounded-full border border-border/80 bg-background-light/50 text-muted-foreground uppercase tracking-wider font-mono">
                        Responsive Design
                    </span>
                    <span className="text-xs px-4 py-2 rounded-full border border-border/80 bg-background-light/50 text-muted-foreground uppercase tracking-wider font-mono">
                        Motion Design
                    </span>
                </div>

                {/* Bio Statement with Circular Accent Node */}
                <div className="flex items-center justify-between gap-8 mb-14 slide-up-and-fade">
                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl font-normal">
                        A designer who codes and a developer who understands
                        visual experiences. I specialize in building responsive,
                        semantic, and highly performant web interfaces. With a
                        strong foundation in modern UI development, performance
                        optimization, and custom motion design, I bridge the
                        gap between creative design concepts and clean,
                        production-ready code. Focused on crafting accessible,
                        engaging, and user-centered digital products.
                    </p>

                    <div className="hidden md:flex size-12 rounded-full border border-[#59C749]/40 items-center justify-center shrink-0">
                        <span className="size-2 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749]" />
                    </div>
                </div>

                {/* 4 Architectural Pillars: 2x2 Grid with Square Icons */}
                <div className="grid sm:grid-cols-2 gap-x-12 sm:gap-x-16 gap-y-8 sm:gap-y-10">
                    {/* UI Development */}
                    <div className="slide-up-and-fade flex items-start gap-4 group">
                        <div className="size-10 rounded-xl bg-[#59C749]/10 border border-[#59C749]/25 text-[#59C749] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#59C749]/20 transition-colors">
                            <Code2 size={20} />
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-sm sm:text-base tracking-wider uppercase text-foreground">
                                UI DEVELOPMENT
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Writing clean, semantic, structured HTML5, CSS3 and JavaScript modules for responsive scaling.
                            </p>
                        </div>
                    </div>

                    {/* Performance Tuning */}
                    <div className="slide-up-and-fade flex items-start gap-4 group">
                        <div className="size-10 rounded-xl bg-[#59C749]/10 border border-[#59C749]/25 text-[#59C749] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#59C749]/20 transition-colors">
                            <Cpu size={20} />
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-sm sm:text-base tracking-wider uppercase text-foreground">
                                PERFORMANCE TUNING
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Minimizing network workloads, optimizing critical rendering paths, and asset payloads.
                            </p>
                        </div>
                    </div>

                    {/* Interactive Motion */}
                    <div className="slide-up-and-fade flex items-start gap-4 group">
                        <div className="size-10 rounded-xl bg-[#59C749]/10 border border-[#59C749]/25 text-[#59C749] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#59C749]/20 transition-colors">
                            <Layers size={20} />
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-sm sm:text-base tracking-wider uppercase text-foreground">
                                INTERACTIVE MOTION
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Adding micro-interactions and smooth scroll triggers to structure cohesive digital narratives.
                            </p>
                        </div>
                    </div>

                    {/* SEO & Compatibility */}
                    <div className="slide-up-and-fade flex items-start gap-4 group">
                        <div className="size-10 rounded-xl bg-[#59C749]/10 border border-[#59C749]/25 text-[#59C749] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#59C749]/20 transition-colors">
                            <ShieldCheck size={20} />
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-sm sm:text-base tracking-wider uppercase text-foreground">
                                SEO &amp; COMPATIBILITY
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Rigorous testing across browsers and device sizes to guarantee semantic, fully accessible indexation.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
