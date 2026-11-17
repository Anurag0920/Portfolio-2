'use client';
import { MY_EDUCATION, MY_EXPERIENCE } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Experiences = () => {
    const containerRef = useRef<HTMLDivElement>(null);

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
                '.experience-item',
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

    const internExperience = MY_EXPERIENCE[0];
    const freelanceExperience = MY_EXPERIENCE[1];
    const education = MY_EDUCATION[0];

    return (
        <section className="py-20 md:py-28" id="my-experience">
            <div className="container" ref={containerRef}>
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Left Column: 04 / CAREER CHRONOLOGY */}
                    <div className="lg:col-span-7">
                        {/* Section Tag */}
                        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#59C749] mb-4 experience-item">
                            <span className="size-1.5 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749]" />
                            04 / CAREER CHRONOLOGY
                        </div>

                        {/* Headline */}
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-foreground mb-12 md:mb-16 experience-item">
                            Professional{' '}
                            <span className="text-[#59C749] font-normal">
                                work history
                            </span>{' '}
                            and independent development.
                        </h2>

                        {/* Timeline */}
                        <div className="relative space-y-12">
                            {/* Continuous vertical timeline line */}
                            <div className="absolute left-[6px] top-3 bottom-6 w-[1px] bg-border" />

                            {/* Role 1: Frontend Developer Intern */}
                            <div className="experience-item relative pl-8 sm:pl-10 space-y-3">
                                {/* Mantis Timeline Dot */}
                                <span className="absolute left-[1.5px] top-2 size-2.5 rounded-full bg-[#59C749] ring-4 ring-[#59C749]/20" />

                                {/* Location */}
                                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                    <MapPin size={13} className="text-muted-foreground shrink-0" />
                                    <span>{internExperience?.location || 'Remote · Gurugram, India'}</span>
                                </div>

                                {/* Title & Badge */}
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                                        {internExperience?.title || 'Frontend Developer Intern'}
                                    </h3>
                                    {internExperience?.badge && (
                                        <span className="bg-[#59C749]/15 text-[#2d7d20] border border-[#59C749]/30 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium">
                                            {internExperience.badge}
                                        </span>
                                    )}
                                </div>

                                {/* Responsibilities */}
                                <ul className="space-y-3 pt-1 text-sm text-muted-foreground/90 leading-relaxed font-sans">
                                    {internExperience?.bullets?.map((bullet, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">
                                                {'>'}
                                            </span>
                                            <span>{bullet}</span>
                                        </li>
                                    )) || (
                                        <>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Developed responsive frontend modules using HTML, CSS and JavaScript, ensuring a consistent user experience.</span>
                                            </li>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Ensured cross-device and cross-browser compatibility across mobile, tablet and desktop viewports.</span>
                                            </li>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Collaborated on modern UI development and frontend feature implementation.</span>
                                            </li>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Optimized client-side assets and refined frontend layouts to improve overall website performance.</span>
                                            </li>
                                        </>
                                    )}
                                </ul>
                            </div>

                            {/* Interactive Milestone Indicator Node */}
                            <div className="experience-item relative pl-8 sm:pl-10 -my-4">
                                <div className="absolute -left-[5.5px] top-0 size-6 rounded-full border border-border bg-card flex items-center justify-center">
                                    <span className="size-1.5 rounded-full bg-[#59C749]" />
                                </div>
                            </div>

                            {/* Role 2: Freelance Frontend Developer & Web Designer */}
                            <div className="experience-item relative pl-8 sm:pl-10 space-y-3">
                                {/* Mantis Timeline Dot */}
                                <span className="absolute left-[1.5px] top-2 size-2.5 rounded-full bg-[#59C749] ring-4 ring-[#59C749]/20" />

                                {/* Meta: Date & Location */}
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                    <span className="flex items-center gap-1.5">
                                        <Calendar size={13} className="text-muted-foreground shrink-0" />
                                        <span>{freelanceExperience?.duration || '2024 – Present'}</span>
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <MapPin size={13} className="text-muted-foreground shrink-0" />
                                        <span>{freelanceExperience?.location || 'Remote · Self-Employed'}</span>
                                    </span>
                                </div>

                                {/* Title & Badge */}
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                                        {freelanceExperience?.title || 'Freelance Frontend Developer & Web Designer'}
                                    </h3>
                                    {freelanceExperience?.badge && (
                                        <span className="bg-[#59C749]/15 text-[#2d7d20] border border-[#59C749]/30 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium">
                                            {freelanceExperience.badge}
                                        </span>
                                    )}
                                </div>

                                {/* Responsibilities */}
                                <ul className="space-y-3 pt-1 text-sm text-muted-foreground/90 leading-relaxed font-sans">
                                    {freelanceExperience?.bullets?.map((bullet, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">
                                                {'>'}
                                            </span>
                                            <span>{bullet}</span>
                                        </li>
                                    )) || (
                                        <>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Delivered 5+ independent web design and frontend development projects for diverse clients, businesses and individual brands.</span>
                                            </li>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Designed visually engaging, modern website interfaces with a strong focus on UI/UX, visual consistency and responsive design.</span>
                                            </li>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Developed responsive, pixel-perfect frontend experiences using modern web technologies.</span>
                                            </li>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Translated design concepts and UI/UX layouts into functional, polished and production-ready frontend interfaces.</span>
                                            </li>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Implemented smooth animations, interactive components, scroll effects and refined user interactions.</span>
                                            </li>
                                            <li className="flex items-start gap-2.5">
                                                <span className="text-[#59C749] font-mono select-none font-bold text-base leading-tight">{'>'}</span>
                                                <span>Created customized digital experiences tailored to individual client requirements, brand identity and business objectives.</span>
                                            </li>
                                        </>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: ACADEMIC FOUNDATION */}
                    <div className="lg:col-span-5">
                        {/* Section Tag */}
                        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#59C749] mb-4 experience-item">
                            <span className="size-1.5 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749]" />
                            ACADEMIC FOUNDATION
                        </div>

                        {/* Headline */}
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-foreground mb-12 md:mb-16 experience-item">
                            Academic degree{' '}
                            <span className="text-[#59C749] font-normal">
                                and foundational
                            </span>{' '}
                            coursework.
                        </h2>

                        {/* Academic Card */}
                        <div className="experience-item border border-border bg-card p-7 sm:p-8 rounded-3xl shadow-sm relative overflow-hidden space-y-6">
                            {/* Card Top Row: Graduation Cap Icon & Duration */}
                            <div className="flex items-center justify-between">
                                <div className="size-11 sm:size-12 rounded-xl bg-[#59C749]/10 border border-[#59C749]/20 text-[#59C749] flex items-center justify-center">
                                    <GraduationCap size={22} />
                                </div>
                                <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                                    <Calendar size={13} />
                                    <span>{education?.duration || '2022 – 2026'}</span>
                                </div>
                            </div>

                            {/* Institution & Degree */}
                            <div>
                                <h3 className="text-2xl font-bold text-foreground tracking-tight mb-1.5">
                                    {education?.institution || 'Galgotias University'}
                                </h3>
                                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground/80">
                                    {education?.degree || 'B.TECH IN COMPUTER SCIENCE AND ENGINEERING'}
                                </p>
                            </div>

                            {/* Graduation Score Badge Box */}
                            <div className="border border-[#59C749]/30 bg-[#59C749]/10 rounded-2xl p-4 flex items-center gap-4">
                                <div className="size-10 rounded-xl bg-[#59C749] text-black flex items-center justify-center shadow-md shadow-[#59C749]/25 shrink-0">
                                    <Award size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground leading-none mb-1">
                                        {education?.scoreLabel || 'GRADUATION SCORE'}
                                    </p>
                                    <p className="text-lg font-bold text-foreground font-mono leading-none">
                                        {education?.gpa || '8.5 CGPA'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experiences;