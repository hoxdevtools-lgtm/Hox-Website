import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, SECTION_IDS } from '../data/site.js';
import { useScrollSpy } from '../hooks/useScrollSpy.js';
import { assetUrl } from '../utils/assets.js';
import { cx } from '../utils/classNames.js';

const SCROLLED_AFTER_PX = 50;
const SPY_OFFSET_PX = 50; // how far below the header counts as "current section"

export default function Header() {
    const headerRef = useRef(null);
    const navRef = useRef(null);
    const hamburgerRef = useRef(null);
    const progressRef = useRef(null);

    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const [activeId, setActiveId] = useScrollSpy(
        SECTION_IDS,
        () => (headerRef.current?.offsetHeight ?? 0) + SPY_OFFSET_PX,
    );

    // Header shadow + progress bar, both driven off one rAF-throttled listener.
    // The bar is written straight to the DOM so scrolling never re-renders.
    useEffect(() => {
        let ticking = false;

        const measure = () => {
            ticking = false;
            const { scrollY } = window;

            setScrolled(scrollY > SCROLLED_AFTER_PX);

            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? scrollY / docHeight : 0;
            if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${Math.min(progress, 1)})`;
            }
        };

        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(measure);
        };

        measure();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    // Close the mobile menu when the tap lands anywhere else.
    useEffect(() => {
        const onDocumentClick = (event) => {
            if (navRef.current?.contains(event.target)) return;
            if (hamburgerRef.current?.contains(event.target)) return;
            setMenuOpen(false);
        };

        document.addEventListener('click', onDocumentClick);
        return () => document.removeEventListener('click', onDocumentClick);
    }, []);

    const handleNavClick = (event, id) => {
        event.preventDefault();

        const target = document.getElementById(id);
        if (!target) return;

        const headerHeight = headerRef.current?.offsetHeight ?? 0;
        window.scrollTo({ top: target.offsetTop - headerHeight, behavior: 'smooth' });

        setMenuOpen(false);
        setActiveId(id);
    };

    return (
        <header className={cx('header', scrolled && 'scrolled')} ref={headerRef}>
            <div className="nav-container">
                <a href="#home" className="logo" aria-label="Hox Infotech — home">
                    <img
                        className="logo-mark"
                        src={assetUrl('assets/images/hox-infotech-logo.png')}
                        alt="Hox Infotech logo"
                        width="360"
                        height="360"
                    />
                    <span className="logo-text">
                        <span className="highlight">H</span>ox Infotech
                    </span>
                </a>

                <nav className={cx('navbar', menuOpen && 'active')} id="navbar" ref={navRef}>
                    {NAV_LINKS.map(({ id, label }) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className={cx('nav-link', activeId === id && 'active')}
                            aria-current={activeId === id ? 'true' : undefined}
                            onClick={(event) => handleNavClick(event, id)}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                <div className="nav-right">
                    <button
                        type="button"
                        className={cx('hamburger', menuOpen && 'active')}
                        id="hamburger"
                        ref={hamburgerRef}
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                        aria-controls="navbar"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </div>

            <div className="scroll-progress" ref={progressRef} style={{ transform: 'scaleX(0)' }} />
        </header>
    );
}
