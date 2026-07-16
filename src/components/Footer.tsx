import { CodeXml } from "lucide-react"
import { useScrollReveal } from "@/hooks/useScrollReveal"

const Footer = () => {
    const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.3 });

    return (
        <footer
            ref={ref}
            className={`border-t py-6 px-6 scroll-reveal reveal-up ${isVisible ? 'scroll-reveal-visible' : ''}`}
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
        >
            <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <span
                        className="text-xs px-1.5 py-0.5 rounded border"
                        style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-purple)' }}
                    >
                        <CodeXml />
                    </span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>
                        © 2026 TeaTea. All rights reserved.
                    </span>
                </div>

                <div className="flex items-center gap-6">
                    {['About', 'Projects', 'Tech Stack', 'Contact'].map((label) => (
                        <a
                            key={label}
                            href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
                            className="text-xs transition-colors duration-300 hover:text-white"
                            style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}
                        >
                            {label}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    )
}

export default Footer