'use client';
import { GENERAL_INFO } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import React, { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CollaborationGateway = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                    end: 'bottom 80%',
                    scrub: 0.5,
                },
            });

            tl.fromTo(
                '.collab-item',
                {
                    y: 50,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.12,
                    ease: 'none',
                },
            );
        },
        { scope: containerRef },
    );

    return (
        <section className="py-20 md:py-28" id="contact">
            <div className="container relative" ref={containerRef}>
                {/* Section Tag */}
                <div className="collab-item flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#59C749] mb-4">
                    <span className="size-1.5 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749]" />
                    06 / COLLABORATION GATEWAY
                </div>

                {/* Main Headline */}
                <h2 className="collab-item text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-foreground max-w-4xl mb-10">
                    Let&apos;s build <br />
                    something worth{' '}
                    <span className="text-[#59C749] font-normal">
                        scrolling
                    </span>{' '}
                    for.
                </h2>

                {/* Start a Project Button with Cyber Skew Wipe Animation */}
                <div className="collab-item mb-16">
                    <a
                        href={`mailto:${GENERAL_INFO.email}?subject=${encodeURIComponent(GENERAL_INFO.emailSubject)}`}
                        className="skew-btn"
                    >
                        <span>
                            START A PROJECT
                            <ArrowRight size={16} />
                        </span>
                    </a>
                </div>

                {/* Footer Info Row: Direct Pipeline & Physical Location & Current Status */}
                <div className="collab-item pt-10 border-t border-border grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {/* Direct Pipeline */}
                    <div>
                        <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground mb-2">
                            DIRECT PIPELINE
                        </p>
                        <a
                            href={`mailto:${GENERAL_INFO.email}`}
                            className="inline-flex items-center gap-2 text-sm sm:text-base text-foreground transition-colors font-medium group"
                        >
                            <Mail size={15} className="text-[#59C749] group-hover:scale-110 transition-transform shrink-0" />
                            <span className="gemini-hover-text">{GENERAL_INFO.email}</span>
                        </a>
                    </div>

                    {/* Physical Location */}
                    <div>
                        <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground mb-2">
                            PHYSICAL LOCATION
                        </p>
                        <div className="inline-flex items-center gap-2 text-sm sm:text-base text-foreground font-medium">
                            <MapPin size={15} className="text-[#59C749] shrink-0" />
                            <span>{GENERAL_INFO.location || 'Lucknow, Uttar Pradesh, India'}</span>
                        </div>
                    </div>

                    {/* Current Status */}
                    <div>
                        <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground mb-2">
                            CURRENT STATUS
                        </p>
                        <div className="inline-flex items-center gap-2 text-sm sm:text-base text-foreground font-medium">
                            <span className="size-2 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749] animate-pulse shrink-0" />
                            <span>Available for Opportunities</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CollaborationGateway;
