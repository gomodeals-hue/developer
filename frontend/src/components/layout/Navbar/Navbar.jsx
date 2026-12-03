import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NavMain from './NavMain';

const Navbar = () => {
    const [scrolledPastHero, setScrolledPastHero] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            if (isHome) {
                const heroEl = document.getElementById('hero-section');
                if (heroEl) {
                    const rect = heroEl.getBoundingClientRect();
                    setScrolledPastHero(rect.bottom <= 110);
                } else {
                    setScrolledPastHero(window.scrollY > 450);
                }
            } else {
                setScrolledPastHero(true);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-colors duration-200 bg-white ${
                scrolledPastHero
                    ? 'shadow-[0_2px_12px_rgba(0,0,0,0.04)] border-b border-[#EEEEEE]'
                    : 'border-b border-[#EEEEEE]'
            } text-[#252525]`}
        >
            <NavMain isTransparent={false} isHome={isHome} />
        </header>
    );
};

export default Navbar;