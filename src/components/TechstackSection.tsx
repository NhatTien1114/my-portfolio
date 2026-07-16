import { useScrollReveal, useStaggerReveal } from '@/hooks/useScrollReveal';

const TechstackSection = () => {
    const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
    const gridRef = useStaggerReveal<HTMLDivElement>({ staggerDelay: 60 });

    const techStack = [
        'JavaScript', 'TypeScript', 'Java', 'Python',
        'React', 'Next.js', 'Node.js', 'Flutter',
        'MySQL', 'MongoDB', 'SQL Server', 'Firebase',
        'Git', 'Postman', 'Docker', 'Figma',
    ]

    return (
        <section id="tech-stack" className="relative" style={{ background: 'var(--bg-secondary)' }}>
            <div
                className={`section-container scroll-reveal reveal-up ${isVisible ? 'scroll-reveal-visible' : ''}`}
                ref={ref}
            >
                <h2
                    className="text-3xl md:text-5xl font-bold text-center mb-16"
                    style={{ fontFamily: 'var(--heading)' }}
                >
                    Languages &{' '}
                    <span style={{ color: 'var(--text-muted)' }}>Technologies</span>
                </h2>

                <div
                    className="mt-5 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 max-w-5xl mx-auto"
                    ref={gridRef}
                >
                    {techStack.map((tech) => (
                        <div
                            key={tech}
                            className="glass-card flex flex-col items-center justify-center py-5 px-2 gap-3 cursor-default scroll-reveal-child"
                            data-reveal-child
                        >
                            {/* Icon placeholder circle */}
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid var(--border-subtle)',
                                    color: 'var(--text-muted)',
                                    fontFamily: 'var(--mono)',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                }}
                            >
                                {tech.slice(0, 2)}
                            </div>
                            <span
                                className="text-xs text-center"
                                style={{ color: 'var(--text-secondary)', fontFamily: 'var(--mono)' }}
                            >
                                {tech}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TechstackSection