'use client';
import ArrowAnimation from '@/components/ArrowAnimation';
import Button from '@/components/Button';
import { GENERAL_INFO } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Banner = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);

    // move the content a little up on scroll
    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 70%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.fromTo(
                '.slide-up-and-fade',
                { y: 0 },
                { y: -150, opacity: 0, stagger: 0.02 },
            );
        },
        { scope: containerRef },
    );

    return (
        <section className="relative overflow-hidden" id="banner">
            <ArrowAnimation />
            <div
                className="container min-h-[100svh] md:h-[100svh] min-h-[530px] max-md:py-16 flex justify-between items-center max-md:flex-col relative"
                ref={containerRef}
            >
                {/* Left Side: Headline & Bio & Actions */}
                <div className="relative z-10 max-md:grow max-md:flex flex-col justify-center items-start max-w-[544px]">
                    <h1 className="banner-title slide-up-and-fade leading-[.95] text-6xl sm:text-[80px] font-anton">
                        <span className="text-primary">FRONTEND</span>
                        <br /> <span>DEVELOPER</span>
                    </h1>
                    <p className="banner-description slide-up-and-fade mt-6 text-lg text-muted-foreground">
                        Hi! I&apos;m{' '}
                        <span className="font-medium text-foreground">
                            Anurag
                        </span>
                        . A Frontend Developer &amp; Web Designer specializing in
                        responsive web interfaces, modern UI development, and
                        interactive digital experiences.
                    </p>
                    <Button
                        as="link"
                        target="_blank"
                        rel="noopener noreferrer"
                        href={`mailto:${GENERAL_INFO.email}?subject=${encodeURIComponent(GENERAL_INFO.emailSubject)}`}
                        variant="primary"
                        className="mt-9 banner-button slide-up-and-fade"
                    >
                        Let&apos;s Talk
                    </Button>

                    <div className="flex items-center gap-2.5 mt-4 slide-up-and-fade">
                        <span className="size-2 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749] animate-pulse"></span>
                        <span className="text-xs sm:text-sm font-mono text-muted-foreground tracking-wide">
                            Available for full-time opportunities
                        </span>
                    </div>
                </div>

                {/* Mobile Portrait View */}
                <div className="flex md:hidden w-full justify-center items-end my-5 z-0 slide-up-and-fade pointer-events-none">
                    <div
                        className="relative max-w-[280px] xs:max-w-[320px] w-full"
                        style={{
                            WebkitMaskImage:
                                'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 8%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 100%)',
                            maskImage:
                                'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 8%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 100%)',
                        }}
                    >
                        <Image
                            src="/anurag.png"
                            alt="Anurag Chaudhary - Frontend Developer"
                            width={983}
                            height={1024}
                            priority
                            className="w-full h-auto max-h-[35svh] object-contain object-bottom select-none"
                            style={{
                                WebkitMaskImage:
                                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 68%, rgba(0,0,0,0.5) 84%, rgba(0,0,0,0) 98%)',
                                maskImage:
                                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 68%, rgba(0,0,0,0.5) 84%, rgba(0,0,0,0) 98%)',
                            }}
                        />
                    </div>
                </div>

                {/* Desktop & Tablet Portrait: Large, Right-Side Placement Pointing Towards Headline */}
                <div className="hidden md:flex md:absolute bottom-0 right-[4%] lg:right-[7%] xl:right-[10%] items-end justify-center pointer-events-none z-0 slide-up-and-fade">
                    <div
                        className="relative"
                        style={{
                            WebkitMaskImage:
                                'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 8%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 100%)',
                            maskImage:
                                'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 8%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 100%)',
                        }}
                    >
                        <Image
                            src="/anurag.png"
                            alt="Anurag Chaudhary - Frontend Developer"
                            width={983}
                            height={1024}
                            priority
                            className="w-auto h-[68svh] md:h-[76svh] lg:h-[84svh] xl:h-[88svh] max-h-[840px] object-contain object-bottom select-none"
                            style={{
                                WebkitMaskImage:
                                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 68%, rgba(0,0,0,0.5) 84%, rgba(0,0,0,0) 98%)',
                                maskImage:
                                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 68%, rgba(0,0,0,0.5) 84%, rgba(0,0,0,0) 98%)',
                            }}
                        />
                    </div>
                </div>

                {/* Right Side: Key Statistics */}
                <div className="md:absolute bottom-[8%] right-[3%] lg:right-[4%] flex md:flex-col gap-4 md:gap-8 text-center md:text-right z-10 max-md:w-full max-md:justify-center">
                    <div className="slide-up-and-fade">
                        <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                            2+
                        </h5>
                        <p className="text-muted-foreground text-sm sm:text-base">
                            Years of Experience
                        </p>
                    </div>
                    <div className="slide-up-and-fade">
                        <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                            5+
                        </h5>
                        <p className="text-muted-foreground text-sm sm:text-base">
                            Independent Projects
                        </p>
                    </div>
                    <div className="slide-up-and-fade">
                        <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                            8.5
                        </h5>
                        <p className="text-muted-foreground text-sm sm:text-base">
                            Academic CGPA
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;