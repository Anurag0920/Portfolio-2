'use client';
import { MY_STACK } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import React, { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Skills = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            // Section Tag entrance scrub
            gsap.fromTo(
                '.skills-tag',
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 85%',
                        end: 'top 65%',
                        scrub: 0.5,
                    },
                },
            );

            // Each category row animates as it enters the viewport
            const rows = containerRef.current?.querySelectorAll('.stack-row');
            rows?.forEach((row) => {
                gsap.fromTo(
                    row.querySelectorAll('.slide-up'),
                    {
                        opacity: 0,
                        y: 35,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        stagger: 0.03,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: row,
                            start: 'top 85%',
                            end: 'top 45%',
                            scrub: 0.5,
                        },
                    },
                );
            });

            // Exit scrub animation when leaving Section 02
            gsap.to(containerRef.current, {
                y: -80,
                opacity: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 45%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });
        },
        { scope: containerRef },
    );

    return (
        <section className="py-20 md:py-28" id="my-stack" ref={containerRef}>
            <div className="container">
                {/* Section Tag */}
                <div className="skills-tag flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#59C749] mb-12 sm:mb-16">
                    <span className="size-1.5 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749]" />
                    02 / TECH STACK &amp; METHODOLOGY
                </div>

                <div className="space-y-16 sm:space-y-20">
                    {Object.entries(MY_STACK).map(([key, value]) => (
                        <div
                            className="stack-row grid lg:grid-cols-12 gap-y-6 lg:gap-8 items-start"
                            key={key}
                        >
                            <div className="lg:col-span-5 shrink-0">
                                <p className="slide-up text-2xl sm:text-3xl lg:text-[28px] xl:text-[34px] 2xl:text-[38px] font-anton leading-none text-muted-foreground uppercase whitespace-nowrap">
                                    {key.replace(/_/g, ' ')}
                                </p>
                            </div>

                            <div className="lg:col-span-7 flex flex-wrap gap-x-6 sm:gap-x-8 lg:gap-x-9 xl:gap-x-11 gap-y-6 sm:gap-y-8 items-center">
                                {value.map((item) => (
                                    <React.Fragment key={item.name}>
                                        <div className="slide-up flex gap-3 sm:gap-3.5 items-center leading-none group transition-transform duration-200 hover:translate-x-1">
                                            {item.icon ? (
                                                <div className="size-8 sm:size-9 flex items-center justify-center shrink-0">
                                                    <Image
                                                        src={item.icon}
                                                        alt={item.name}
                                                        width="36"
                                                        height="36"
                                                        className="max-h-8 sm:max-h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
                                                    />
                                                </div>
                                            ) : (
                                                <span className="size-2.5 rounded-full bg-primary inline-block"></span>
                                            )}
                                            <span className="text-base sm:text-lg font-medium text-foreground tracking-normal group-hover:text-primary transition-colors whitespace-nowrap">
                                                {item.name}
                                            </span>
                                        </div>
                                        {(item as { breakAfter?: boolean })
                                            .breakAfter && (
                                            <div className="w-full h-0 basis-full hidden sm:block" />
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
