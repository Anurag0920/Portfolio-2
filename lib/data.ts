import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'bstup70@gmail.com',

    emailSubject: 'Project Collaboration Inquiry',
    emailBody:
        'Hi Anurag, I saw your creative developer portfolio and would love to collaborate on a digital experience project.',

    oldPortfolio: 'https://portfolio9anurag.netlify.app/',
    upworkProfile: 'https://www.linkedin.com/in/anurag-chaudhary-0920dec',
    location: 'Lucknow, Uttar Pradesh, India',
};

export const SOCIAL_LINKS = [
    {
        name: 'GitHub',
        url: 'https://github.com/Anurag0920',
        id: 'github',
    },
    {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/anurag-chaudhary-0920dec',
        id: 'linkedin',
    },
    {
        name: 'Pinterest',
        url: 'https://pin.it/1CCg9FQJa',
        id: 'pinterest',
    },
    {
        name: 'Instagram',
        url: 'https://www.instagram.com/_rahul09_20?rpxt=MWx4aTkwcGo3YnAwZg==',
        id: 'instagram',
    },
];

export const MY_STACK = {
    frontend_development: [
        {
            name: 'HTML5',
            icon: '/logo/html.svg',
        },
        {
            name: 'CSS3',
            icon: '/logo/css.svg',
        },
        {
            name: 'JavaScript',
            icon: '/logo/js.png',
        },
        {
            name: 'TypeScript',
            icon: '/logo/ts.png',
            breakAfter: true,
        },
        {
            name: 'React',
            icon: '/logo/react.png',
        },
        {
            name: 'Next.js',
            icon: '/logo/next.png',
        },
        {
            name: 'Tailwind CSS',
            icon: '/logo/tailwind.png',
        },
        {
            name: 'UI Development',
            icon: '/logo/ui-development.svg',
            breakAfter: true,
        },
        {
            name: 'Responsive Web Design',
            icon: '/logo/responsive.svg',
        },
        {
            name: 'Cross Browser Compatibility',
            icon: '/logo/cross-browser.svg',
        },
    ],
    web_development: [
        {
            name: 'Responsive Design',
            icon: '/logo/responsive.svg',
        },
        {
            name: 'SEO Optimization',
            icon: '/logo/seo.svg',
            breakAfter: true,
        },
        {
            name: 'Performance Optimization',
            icon: '/logo/performance.svg',
        },
        {
            name: 'Motion Design',
            icon: '/logo/framer-motion.png',
        },
    ],
    design: [
        {
            name: 'Figma',
            icon: '/logo/figma.svg',
        },
        {
            name: 'Canva',
            icon: '/logo/canva.svg',
        },
        {
            name: 'Adobe Express',
            icon: '/logo/adobe.svg',
        },
    ],
    developer_tools: [
        {
            name: 'VS Code',
            icon: '/logo/vscode.svg',
        },
        {
            name: 'Git',
            icon: '/logo/git.png',
        },
        {
            name: 'GitHub',
            icon: '/logo/github.svg',
        },
        {
            name: 'Chrome DevTools',
            icon: '/logo/chrome.svg',
        },
    ],
    ai_tools: [
        {
            name: 'ChatGPT',
            icon: '/logo/chatgpt.svg',
        },
        {
            name: 'Gemini',
            icon: '/logo/gemini.svg',
        },
        {
            name: 'Google AI Studio',
            icon: '/logo/gemini.svg',
        },
    ],
    deployment: [
        {
            name: 'Vercel',
            icon: '/logo/vercel.svg',
        },
        {
            name: 'Netlify',
            icon: '/logo/netlify.svg',
        },
        {
            name: 'Render',
            icon: '/logo/render.svg',
        },
        {
            name: 'GitHub Pages',
            icon: '/logo/github.svg',
        },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Maison Dorée — Artisan Café',
        slug: 'maison-doree',
        liveUrl: 'https://masondoree.netlify.app',
        sourceCode: 'https://github.com/Anurag0920/Maison-Dor-e',
        year: 2026,
        description: `
      An immersive, editorial web application celebrating slow-fermented French viennoiserie, fine pâtisserie, and single-estate specialty coffee. It features a dynamic seasonal atmosphere engine, 3D interactive hero states, and an automated dawn-to-dusk baking timetable scheduler. <br/> <br/>
      
      Key Features:<br/>
      <ul>
        <li>🥐 Dynamic Atmosphere Engine: Real-time ambiance transitions reflecting daylight and bakery pacing</li>
        <li>☕ Interactive 3D Hero: Engaging Three.js hero states highlighting artisanal coffee and pastries</li>
        <li>🥖 Automated Baking Timetable: Live dawn-to-dusk schedule keeping patrons updated with warm batch releases</li>
        <li>📱 Editorial Responsive Experience: High visual fidelity, custom motion, and fluid typography across all viewports</li>
      </ul><br/>
      
      Technical Highlights:
      <ul>
        <li>Engineered with React 19, TypeScript, and modern Tailwind CSS</li>
        <li>Integrated Three.js and custom Motion animations for high-performance visual states</li>
        <li>Configured accessible, semantic component structures and responsive layouts</li>
      </ul>
      `,
        role: `
      Frontend Developer & UI/UX Designer <br/>
      Designed and developed the entire web application:
      <ul>
        <li>🎨 UI/UX & Visual Design: Crafted editorial layouts, palette mapping, and high-fidelity typography</li>
        <li>⚡ Frontend Architecture: Built with React 19, TypeScript, and Tailwind CSS</li>
        <li>✨ 3D & Motion: Implemented interactive Three.js canvas states and fluid Framer Motion transitions</li>
        <li>🚀 Performance & Deployment: Optimized asset delivery and deployed to Netlify with zero hydration errors</li>
      </ul>
      `,
        techStack: [
            'React 19',
            'TypeScript',
            'Tailwind CSS v4',
            'Three.js',
            'Motion',
            'React Router',
        ],
        thumbnail: '/projects/thumbnail/maison-doree.jpg',
        longThumbnail: '/projects/long/maison-doree.jpg',
        images: [
            '/projects/images/maison-doree-1.jpg',
            '/projects/images/maison-doree-2.jpg',
            '/projects/images/maison-doree-3.jpg',
        ],
    },
    {
        title: 'RagVerse',
        slug: 'ragverse',
        liveUrl: 'https://ragverse.netlify.app/',
        sourceCode: 'https://github.com/Anurag0920/RagVerse.git',
        year: 2026,
        description: `
      A privacy-first, 100% client-side web application and creative utility suite engineered with React 19, TypeScript, Vite, and Tailwind CSS. All core operations—video clipping, canvas photo editing, PDF document compilation, file conversions, and utilities—run entirely in the browser with zero server uploads. <br/> <br/>
      
      Key Features:<br/>
      <ul>
        <li>🎬 Video Studio & Trimmer: Interactive timeline scrubbing, precision start/end trimming, aspect ratio framing (16:9, 9:16, 1:1), real-time CSS/Canvas filters, snapshot capture, and local WebM rendering</li>
        <li>🖼️ Photo Studio & Graphic Editor: Canvas-accelerated graphic manipulation, crop, rotation, flip, fine color sliders (brightness, contrast, saturation, hue, blur), visual presets, custom typography/watermarks, and export to PNG, JPEG, or WebP</li>
        <li>📄 PDF Power Tools: Merge, split page ranges, rotate orientations, stamp watermarks, and bundle images into formatted PDF documents powered by pdf-lib</li>
        <li>📝 Document Converter: Bi-directional Markdown ↔ HTML translation, Word (.docx) text and structure extraction via mammoth, and direct text-to-PDF compilation with live side-by-side preview</li>
        <li>🧰 Quick Utilities: Customizable QR code generator, JSON validator/formatter, Base64 encoder/decoder, and cryptographic Web Crypto hash/checksum generator</li>
        <li>🔒 Client-Side Privacy: Complete data security where files and personal content never leave the user's local machine</li>
      </ul><br/>
      
      Technical Highlights:
      <ul>
        <li>Architected with React 19, TypeScript, and modern Tailwind CSS for a responsive, accessible interface</li>
        <li>Implemented dynamic code-splitting and lazy-loading with React.lazy and Suspense for fast initial bundle delivery</li>
        <li>Engineered client-side in-memory document parsing and media manipulation using Canvas API and pdf-lib</li>
      </ul>
      `,
        role: `
      Frontend Developer & UI/UX Designer <br/>
      Designed and developed the entire application:
      <ul>
        <li>🎨 UI/UX & Layout Design: Crafted a clean, modern aesthetic with dedicated tool workspaces and responsive navigation</li>
        <li>⚡ Frontend Architecture: Built the complete single-page application using React 19, TypeScript, and Vite</li>
        <li>🛠️ Client-Side Media Pipelines: Implemented canvas-based photo filters, video timeline trimming, and PDF manipulation</li>
        <li>🚀 Performance & Deployment: Optimized bundle chunks, configured automated Vite builds, and deployed to Netlify</li>
      </ul>
      `,
        techStack: [
            'React 19',
            'TypeScript',
            'Tailwind CSS',
            'Vite',
            'pdf-lib',
            'Canvas API',
            'Lucide React',
            'Netlify',
        ],
        thumbnail: '/projects/thumbnail/ragverse.png',
        longThumbnail: '/projects/long/ragverse.png',
        images: [
            '/projects/images/ragverse-1.png',
            '/projects/images/ragverse-2.png',
            '/projects/images/ragverse-3.png',
        ],
    },
    {
        title: 'FairTyper',
        slug: 'fairtyper',
        sourceCode: 'https://github.com/Anurag0920/FairTyper.git',
        year: 2026,
        description: `
      An offline-capable bilingual (English and Hindi Devanagari) typing speed studio built with Vanilla JavaScript ES modules, CSS3, IndexedDB, LocalStorage, and the Web Audio API. Styled with a permanent Forest &amp; Ivory dark Neumorphic visual system, all typing metrics, acoustic synthesis, custom passage curation, and analytics run locally in the browser with zero backend servers or external runtime dependencies. <br/> <br/>
      
      Key Features:<br/>
      <ul>
        <li>🌐 Bilingual Typing Engine: English and Hindi Devanagari input with Unicode grapheme segmentation (<code>Intl.Segmenter</code>) handling matras, virama conjuncts, and IME composition</li>
        <li>⏱️ Multi-Mode Practice &amp; Custom Studio: Time, Words, Quote, Code, Zen, and Weak Keys drills alongside an IndexedDB Custom Text Studio supporting UTF-8 <code>.txt</code> import/export</li>
        <li>📊 Honest Analytics &amp; Rhythm Diagnostics: Net/Raw WPM, Hindi APM &amp; GPM, Canvas 2D WPM timeline chart, inter-key latency metrics, daily goal streaks, and 38 local achievements</li>
        <li>🔊 Tactile &amp; Musical Audio: Procedural mechanical switch acoustics and seamless background music tracks synthesized via the Web Audio API</li>
        <li>⌨️ Power Tools &amp; Offline PWA: Keyboard-first Command Palette (<code>Ctrl+K</code>), interactive Virtual Keyboard, and Service Worker (<code>sw.js</code>) offline shell caching</li>
      </ul><br/>
      
      Technical Highlights:
      <ul>
        <li>Architected with zero-dependency Vanilla JavaScript ES modules and modular CSS3 custom properties with no build step required</li>
        <li>Engineered client-side persistence using IndexedDB (<code>fairtyper_db</code> v2) and LocalStorage with HTML escaping and prototype-pollution sanitization</li>
        <li>Verified across 17 automated Node.js test suites (576 assertions) covering calculations, Hindi Unicode input, analytics, and security headers</li>
      </ul>
      `,
        role: `
      Frontend Developer &amp; UI/UX Designer <br/>
      Designed and developed the entire application:
      <ul>
        <li>🎨 Visual System &amp; UI/UX: Crafted the Forest &amp; Ivory dark Neumorphic palette, recessed typing surface, and accessible ARIA modal workflows</li>
        <li>⚡ Bilingual Engine &amp; Metrics: Built Unicode grapheme tracking, pause-aware timing, and separate English WPM &amp; Hindi APM/GPM analytics</li>
        <li>🔊 Audio &amp; Interactive Tools: Implemented Web Audio mechanical switch synthesis, Canvas 2D charts, Virtual Keyboard, and Command Palette</li>
        <li>📦 Offline PWA &amp; Testing: Configured Service Worker caching, Netlify security headers, and automated Node.js verification suites</li>
      </ul>
      `,
        techStack: [
            'Vanilla JS',
            'CSS3',
            'Web Audio API',
            'IndexedDB',
            'Canvas 2D',
            'Service Worker',
            'HTML5',
            'Node.js',
        ],
        thumbnail: '/projects/thumbnail/fairtyper.png',
        longThumbnail: '/projects/long/fairtyper.png',
        images: [
            '/projects/images/fairtyper-1.png',
            '/projects/images/fairtyper-2.png',
            '/projects/images/fairtyper-3.png',
        ],
    },
    {
        title: 'Bango Shop',
        slug: 'bango-shop',
        techStack: [
            'React',
            'Redux',
            'React i18n',
            'Tailwind CSS',
            'Framer Motion',
            'debouncing',
            'Api Integration',
        ],
        thumbnail: '/projects/thumbnail/epikcart.jpg',
        longThumbnail: '/projects/long/epikcart.jpg',
        images: [
            '/projects/images/epikcart-1.png',
            '/projects/images/epikcart-2.png',
            '/projects/images/epikcart-3.png',
            '/projects/images/epikcart-4.png',
            '/projects/images/epikcart-5.png',
        ],
        liveUrl: 'https://bangoshop.com/',
        year: 2023,
        description: `Bango Shop is a feature-rich, scalable e-commerce platform tailored for large businesses. It features dynamic product filtering, multi-language support with RTL, advanced inventory management, order tracking, and refund systems, offering a comprehensive solution for multi-vendor operations.`,
        role: `As the frontend developer in a team of five, I: <br/>
        - Built the frontend from scratch using React, Redux, RTK Query, and Tailwind CSS.<br/>
        - Developed dynamic filtering logic for the product search page with admin-configurable parameters.<br/>
        - Integrated multi-language support with React i18n, including RTL handling.<br/>
        - Delivered a responsive, user-friendly interface in collaboration with the UI/UX designer.`,
    },
    {
        title: 'Resume Roaster',
        slug: 'resume-roaster',
        techStack: [
            'GPT-4',
            'Next.js',
            'Postgressql',
            'Prisma',
            'Tailwind CSS',
        ],
        thumbnail: '/projects/thumbnail/resume-roaster.jpg',
        longThumbnail: '/projects/long/resume-roaster.jpg',
        images: [
            '/projects/images/resume-roaster-1.png',
            '/projects/images/resume-roaster-2.png',
            '/projects/images/resume-roaster-3.png',
        ],
        liveUrl: 'https://resume-roaster.vercel.app/',
        year: 2023,
        description:
            'Resume Roaster is a web application designed to provide tailored resume feedback and professional writing services. Built with Next.js, PostgreSQL, Prisma, and Tailwind CSS, it integrates GPT-4 for AI-powered recommendations. The platform also includes peer-to-peer reviews with a points-based system, fostering a collaborative and engaging experience. Targeting freshers, experienced professionals, and programmers, it helps optimize resumes for job-specific success.',
        role: `As the sole developer and business owner, I:<br/>
        - Designed and developed the platform end-to-end using Next.js, PostgreSQL, Prisma, and Tailwind CSS.<br/>
        - Integrated GPT-4 for AI-driven feedback and insights.<br/>
        - Implemented complex SQL queries, including one to identify the top two resumes based on user points.`,
    },
    {
        title: 'Real Estate',
        slug: 'property-pro',
        techStack: [
            'React.js',
            'Redux',
            'Tailwind CSS',
            'React i18n',
            'Framer Motion',
        ],
        thumbnail: '/projects/thumbnail/property-pro.jpg',
        longThumbnail: '/projects/long/property-pro.jpg',
        images: [
            '/projects/images/property-pro-1.png',
            '/projects/images/property-pro-2.png',
            '/projects/images/property-pro-3.png',
        ],
        liveUrl: 'https://demo.propertypro.siphertech.com/',
        year: 2023,
        description:
            'PropertyPro is a real estate management platform offering users a seamless experience to explore, manage, and view property listings. The application emphasizes accessibility and responsive design, ensuring a smooth interface across devices.',
        role: `As the frontend developer, I:<br/>
        - Built the frontend using React, Redux, RTK Query, Framer Motion, and Tailwind CSS.<br/>
        - Integrated dynamic state management for efficient handling of property data.<br/>
        - Implemented multi-language support with React i18n to cater to diverse audiences.<br/>
        - Enhanced user interaction with animations and transitions using Framer Motion.`,
    },
    {
        title: 'Consulting Finance',
        slug: 'crenotive',
        techStack: ['HTML', 'CSS & SCSS', 'Javascript', 'Bootstrap'],
        thumbnail: '/projects/thumbnail/consulting-finance.jpg',
        longThumbnail: '/projects/long/consulting-finance.jpg',
        images: [
            '/projects/images/consulting-finance-1.png',
            '/projects/images/consulting-finance-2.png',
            '/projects/images/consulting-finance-3.png',
        ],
        sourceCode: 'https://github.com/Anurag0920',
        liveUrl: 'https://crenotive.netlify.app/',
        year: 2023,
        description:
            'I developed Crenotive, a portfolio website using Html, SASS, and jQuery to showcase services and expertise. The design focuses on responsive user experience and effective presentation of professional achievements.',
        role: ``,
    },
    {
        title: 'devLinks',
        slug: 'devLinks',
        techStack: ['Next.js', 'Formik', 'Drag & Drop', 'Tailwind CSS'],
        thumbnail: '/projects/thumbnail/devLinks.jpg',
        longThumbnail: '/projects/long/devLinks.jpg',
        images: [
            '/projects/images/devLinks-1.png',
            '/projects/images/devLinks-2.png',
            '/projects/images/devLinks-3.png',
        ],
        sourceCode: 'https://github.com/Anurag0920',
        liveUrl: 'https://devlinks-demo.vercel.app/auth/signin',
        year: 2023,
        description: `One of the most challenging projects in Frontend Mentor.<br/><br/>

            I developed a LinkSharing App as part of the Frontend Mentor challenge, utilizing React, Redux, and Tailwind CSS to create a responsive and feature-rich platform. The app allows users to share, save, and explore links, with a focus on intuitive design and smooth navigation. Advanced state management ensures efficient data handling for user interactions.`,
        role: ``,
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Frontend Developer Intern',
        company: 'VAPT Solutions',
        badge: 'VAPT Solutions',
        location: 'Remote · Gurugram, India',
        workMode: 'Remote',
        city: 'Gurugram, India',
        duration: '',
        bullets: [
            'Developed responsive frontend modules using HTML, CSS and JavaScript, ensuring a consistent user experience.',
            'Ensured cross-device and cross-browser compatibility across mobile, tablet and desktop viewports.',
            'Collaborated on modern UI development and frontend feature implementation.',
            'Optimized client-side assets and refined frontend layouts to improve overall website performance.',
        ],
    },
    {
        title: 'Freelance Frontend Developer & Web Designer',
        company: 'Self-Employed',
        badge: 'Self-Employed',
        location: 'Remote · Self-Employed',
        workMode: 'Remote',
        employmentType: 'Self-Employed',
        duration: '2024 – Present',
        bullets: [
            'Delivered 5+ independent web design and frontend development projects for diverse clients, businesses and individual brands.',
            'Designed visually engaging, modern website interfaces with a strong focus on UI/UX, visual consistency and responsive design.',
            'Developed responsive, pixel-perfect frontend experiences using modern web technologies.',
            'Translated design concepts and UI/UX layouts into functional, polished and production-ready frontend interfaces.',
            'Implemented smooth animations, interactive components, scroll effects and refined user interactions.',
            'Created customized digital experiences tailored to individual client requirements, brand identity and business objectives.',
        ],
    },
];

export const MY_EDUCATION = [
    {
        institution: 'Galgotias University',
        degree: 'B.TECH IN COMPUTER SCIENCE AND ENGINEERING',
        duration: '2022 – 2026',
        gpa: '8.5 CGPA',
        scoreLabel: 'GRADUATION SCORE',
    },
];
