import { useEffect, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react';

const ScrollToTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setVisible(window.scrollY > 400);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="scroll-to-top-btn"
            style={{
                opacity: visible ? 1 : 0,
                pointerEvents: visible ? 'auto' : 'none',
                transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.8)',
            }}
        >
            <ArrowUp size={20} weight="bold" />
        </button>
    );
};

export default ScrollToTop;
