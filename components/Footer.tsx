const Footer = () => {
    return (
        <footer className="text-center py-8 border-t border-border">
            <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
                <p>© {new Date().getFullYear()} Anurag Chaudhary. All rights reserved.</p>
                <div>
                    <a
                        href="https://github.com/Anurag0920"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="leading-none hover:underline hover:text-primary transition-colors"
                    >
                        Design &amp; built by Anurag Chaudhary
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
