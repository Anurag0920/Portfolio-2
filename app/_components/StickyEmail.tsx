import { GENERAL_INFO } from '@/lib/data';
import React from 'react';

const StickyEmail = () => {
    return (
        <div className="max-xl:hidden fixed bottom-32 left-0 block z-20">
            <a
                href={`mailto:${GENERAL_INFO.email}`}
                className="gemini-hover-text px-3 text-muted-foreground tracking-[1.5px] text-xs font-mono inline-block rotate-180 select-none cursor-pointer"
                style={{
                    textOrientation: 'mixed',
                    writingMode: 'vertical-rl',
                }}
            >
                {GENERAL_INFO.email}
            </a>
        </div>
    );
};

export default StickyEmail;
