'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { MoveUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { SOCIAL_LINKS } from '@/lib/data';

const MENU_LINKS = [
    {
        name: 'Home',
        url: '/',
    },
    {
        name: 'Creative Foundation',
        url: '/#about-me',
    },
    {
        name: 'Tech Stack',
        url: '/#my-stack',
    },
    {
        name: 'Portfolio Showcase',
        url: '/#selected-projects',
    },
    {
        name: 'Career Chronology',
        url: '/#my-experience',
    },
    {
        name: 'Methodology',
        url: '/#methodology',
    },
    {
        name: 'Collaboration Gateway',
        url: '/#contact',
    },
];

const renderSocialIcon = (id: string) => {
    switch (id) {
        case 'github':
            return (
                <svg className="size-5 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
            );
        case 'linkedin':
            return (
                <svg className="size-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
            );
        case 'pinterest':
            return (
                <svg className="size-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
            );
        case 'instagram':
            return (
                <svg className="size-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
            );
        default:
            return null;
    }
};

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();

    return (
        <>
            <div className="sticky top-0 z-[80]">
                <button
                    className={cn(
                        'group size-12 absolute top-5 right-5 md:right-10 z-[80]',
                    )}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
                >
                    <span
                        className={cn(
                            'inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 -translate-y-[5px] ',
                            {
                                'rotate-45 -translate-y-1/2': isMenuOpen,
                                'md:group-hover:rotate-12': !isMenuOpen,
                            },
                        )}
                    ></span>
                    <span
                        className={cn(
                            'inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 translate-y-[5px] ',
                            {
                                '-rotate-45 -translate-y-1/2': isMenuOpen,
                                'md:group-hover:-rotate-12': !isMenuOpen,
                            },
                        )}
                    ></span>
                </button>
            </div>

            <div
                className={cn(
                    'overlay fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-all duration-200',
                    {
                        'opacity-0 invisible pointer-events-none': !isMenuOpen,
                    },
                )}
                onClick={() => setIsMenuOpen(false)}
            ></div>

            <div
                className={cn(
                    'fixed top-0 right-0 h-[100dvh] w-[540px] max-w-full transform translate-x-full transition-transform duration-700 z-[70] overflow-y-auto shadow-2xl bg-[#FFFDF1] border-l border-border',
                    'flex flex-col justify-center py-12 px-6 sm:px-10',
                    { 'translate-x-0': isMenuOpen },
                )}
            >
                <div
                    className={cn(
                        'fixed inset-0 scale-150 translate-x-1/2 rounded-[50%] bg-[#F7F5E6] duration-700 delay-150 z-[-1]',
                        {
                            'translate-x-0': isMenuOpen,
                        },
                    )}
                ></div>

                <div className="grow flex items-center w-full max-w-[440px] mx-auto">
                    <div className="flex gap-8 sm:gap-12 justify-between items-start w-full">
                        {/* Left: SOCIAL */}
                        <div className="shrink-0">
                            <p className="text-xs font-mono font-bold tracking-widest text-muted-foreground uppercase mb-6">
                                SOCIAL
                            </p>
                            <div className="grid grid-cols-2 gap-3.5 w-fit">
                                {SOCIAL_LINKS.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={link.name}
                                        title={link.name}
                                        className={cn(
                                            'size-11 rounded-full bg-black/5 border border-black/10 flex items-center justify-center text-foreground transition-all duration-300 hover:scale-110 hover:bg-black/10 hover:shadow-md',
                                            link.id === 'github' &&
                                                'hover:text-black hover:border-black/40',
                                            link.id === 'linkedin' &&
                                                'hover:text-[#0077b5] hover:border-[#0077b5]/50',
                                            link.id === 'pinterest' &&
                                                'hover:text-[#e60023] hover:border-[#e60023]/50',
                                            link.id === 'instagram' &&
                                                'hover:text-[#e1306c] hover:border-[#e1306c]/50',
                                        )}
                                    >
                                        {renderSocialIcon(link.id)}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Right: MENU */}
                        <div className="shrink-0 grow">
                            <p className="text-xs font-mono font-bold tracking-widest text-muted-foreground uppercase mb-6">
                                MENU
                            </p>
                            <ul className="space-y-3.5">
                                {MENU_LINKS.map((link) => (
                                    <li key={link.name}>
                                        <button
                                            onClick={() => {
                                                setIsMenuOpen(false);
                                                if (link.url === '/') {
                                                    window.scrollTo({
                                                        top: 0,
                                                        behavior: 'smooth',
                                                    });
                                                } else if (
                                                    link.url.startsWith('/#')
                                                ) {
                                                    const id = link.url.replace(
                                                        '/#',
                                                        '',
                                                    );
                                                    const el =
                                                        document.getElementById(
                                                            id,
                                                        );
                                                    if (el) {
                                                        el.scrollIntoView({
                                                            behavior: 'smooth',
                                                        });
                                                    } else {
                                                        router.push(link.url);
                                                    }
                                                } else {
                                                    router.push(link.url);
                                                }
                                            }}
                                            className="group text-base sm:text-lg flex items-center gap-3 text-foreground font-medium hover:text-[#59C749] transition-colors py-0.5 whitespace-nowrap text-left"
                                        >
                                            <span className="size-2.5 rounded-full bg-[#59C749] shadow-[0_0_8px_#59C749] flex items-center justify-center group-hover:scale-150 transition-transform shrink-0">
                                                <MoveUpRight
                                                    size={6}
                                                    className="scale-0 group-hover:scale-100 transition-all text-black stroke-[3]"
                                                />
                                            </span>
                                            <span className="whitespace-nowrap font-medium tracking-normal text-foreground group-hover:text-[#59C749] transition-colors">
                                                {link.name}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
